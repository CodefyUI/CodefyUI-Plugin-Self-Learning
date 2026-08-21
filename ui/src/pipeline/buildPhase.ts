import {
  buildToolSpecs,
  describeApplyResult,
  parseApplyArgs,
} from '../core/agent/buildTools';
import {
  compactCatalog,
  lookupDefinitions,
  renderCatalog,
  suggestNodeTypes,
} from '../core/agent/catalog';
import { createOscillationDetector, structuralHash } from '../core/agent/oscillation';
import { lintGraph, type LintFinding } from '../core/lesson/lint';
import { absorbRefs, rewriteOps, type RefBindings } from '../core/lesson/refs';
import type { RunOptions } from '../core/lesson/types';
import type { Provider, WireMessage, WireToolCall } from '../core/llm/wire';
import type { LlmPort } from '../host/hostLlm';
import type { GraphPort, RunPort, ValidatePort } from '../host/ports';
import type { SerializedGraph } from '../sdk/types';

/**
 * The build phase: drive a model until there is a graph on the canvas that
 * both validates cleanly and has actually run.
 *
 * This is the only place in the pipeline where the model is allowed to invent
 * anything, and it is the only place whose output is checked by EXECUTION
 * rather than by reading. Everything after it — the teaching steps, the
 * screenshots, the exercise — is derived from the graph this produces, so a
 * graph that merely looks plausible would poison all of it silently. Hence the
 * two gates on `finish`, and hence the run.
 *
 * The loop is otherwise a conventional tool-calling agent with four unusual
 * pieces of scaffolding, each of which exists because of a specific way this
 * kind of loop fails:
 *
 *   - the catalog is compacted, because the real one does not fit in a prompt;
 *   - node types are checked against it BEFORE the batch is applied, so a
 *     misspelling costs a tool result rather than a round trip;
 *   - the canvas is watched for oscillation, because an add-remove loop is
 *     individually reasonable at every step and never terminates;
 *   - the best graph seen is kept, so giving up does not also mean throwing
 *     away the eight turns of work that got closest.
 */

export interface BuildBudget {
  maxTurns: number;
  /** Summed from every turn's reported usage, input and output together. */
  maxTokens: number;
  maxWallClockMs: number;
  /** Verification runs. Each one can take minutes, so this is small. */
  maxRunCalls: number;
}

export const DEFAULT_BUDGET: BuildBudget = {
  maxTurns: 25,
  // Roughly a whole conversation at a compacted catalog of nine thousand
  // tokens re-sent every turn, plus the tool results. A build that has spent
  // this much is not one turn from success.
  maxTokens: 500_000,
  maxWallClockMs: 5 * 60_000,
  maxRunCalls: 3,
};

/**
 * How many times the same set of validation errors may come back before the
 * build is called stuck.
 *
 * Twice is a model trying a second fix for a problem it misread. Three times
 * is a model that has stopped reading the errors.
 */
const REPEATED_VALIDATION_LIMIT = 3;

/** How many turns the removal operations stay withdrawn once oscillation escalates. */
const REMOVAL_STRIP_TURNS = 3;

/**
 * Room for one turn's answer.
 *
 * The proxy defaults to 4096, which a batch of forty operations with their
 * parameters can genuinely exceed — and a tool call cut off by the cap arrives
 * as unparseable arguments rather than as an error, costing a whole turn.
 */
const MAX_TOKENS_PER_TURN = 8192;

/**
 * How the verification run is submitted. The model never chooses this: a
 * lesson has to produce the same numbers on the teacher's laptop and in the
 * classroom, and a build that quietly picked up a GPU would not.
 */
const VERIFY_RUN_OPTIONS: RunOptions = { device: 'cpu', seed: 7, deterministic: true };

const RUN_TIMEOUT_MS = 180_000;

export type BuildEvent =
  | { phase: 'thinking'; turn: number }
  | { phase: 'text'; turn: number; text: string }
  | { phase: 'applying'; turn: number; ops: number; rationale: string }
  | { phase: 'applied'; turn: number; applied: number; failed: number }
  | { phase: 'validating'; turn: number }
  | { phase: 'validated'; turn: number; valid: boolean; errors: string[] }
  | { phase: 'running'; turn: number }
  | { phase: 'ran'; turn: number; status: string; error?: string }
  | { phase: 'looking-up'; turn: number; names: string[] }
  | { phase: 'oscillating'; turn: number; repeats: number }
  | { phase: 'built'; turn: number; summary: string; lint: LintFinding[] }
  | { phase: 'gave-up'; turn: number; reason: string };

export interface BuildDeps {
  llm: LlmPort;
  graph: GraphPort;
  validate: ValidatePort;
  /**
   * Left out when this install cannot run graphs.
   *
   * The run gate on `finish` is waived when it is absent — a phase that could
   * never satisfy its own exit condition would just burn the whole budget —
   * and the outcome then reports `ran: false` rather than claiming otherwise.
   */
  run?: RunPort;
  provider: string;
  model: string;
  apiKey?: string;
  baseUrl?: string;
  budget?: Partial<BuildBudget>;
  signal?: AbortSignal;
  onProgress?: (event: BuildEvent) => void;
  /** Injected so tests can age the wall clock without waiting on it. */
  now?: () => number;
}

export interface BuildOutcome {
  status: 'built' | 'gave-up' | 'aborted';
  /** The best graph seen, even on failure. */
  graph: SerializedGraph;
  validated: boolean;
  ran: boolean;
  turns: number;
  reason?: string;
  /**
   * What `lintGraph` found in the graph being returned.
   *
   * Advisory, and separate from `validated` on purpose: a trigger edge from a
   * node that has no trigger handle passes both validators and still draws a
   * wire from a point that is not on the node, which is a defect in a lesson
   * and not a defect in a graph.
   */
  lint: LintFinding[];
}

/**
 * The candidate graph the outcome falls back to, and how good it was.
 *
 * `errors` is `Infinity` for a graph that has never been validated, which
 * makes the comparison below do the right thing without a special case: any
 * validated graph beats any unvalidated one, and two unvalidated ones are
 * ranked by size.
 */
interface Candidate {
  graph: SerializedGraph;
  errors: number;
  hash: string;
}

export async function buildGraph(
  problem: string,
  deps: BuildDeps,
): Promise<BuildOutcome> {
  const { llm, graph, validate, run, onProgress, signal } = deps;
  const budget: BuildBudget = { ...DEFAULT_BUDGET, ...deps.budget };
  const now = deps.now ?? (() => Date.now());
  const startedAt = now();

  const definitions = graph.definitions();
  const catalog = compactCatalog(definitions);
  const offerable = new Set(catalog.map((line) => line.nodeType));

  const messages: WireMessage[] = [
    { role: 'system', content: SYSTEM_PROMPT },
    { role: 'user', content: openingMessage(problem, catalog) },
  ];

  const bindings: RefBindings = new Map();
  const oscillation = createOscillationDetector();

  let turn = 0;
  let tokens = 0;
  let runCalls = 0;
  /** The most recent validation was clean AND nothing has changed since. */
  let validatedClean = false;
  /** The shape of the graph that last ran successfully, if one ever did. */
  let ranHash: string | undefined;
  /** The last failing validation, as a sorted key, and how often it has repeated. */
  let lastErrors = '';
  let repeatedErrors = 0;
  /** The turn from which `remove_node` and `remove_edge` are on the menu again. */
  let removalAllowedFrom = 0;
  /**
   * Notes to hand the model after this turn's tool results, and the reason to
   * stop entirely if one has come up.
   *
   * Both live out here rather than in the loop because `applyBatch` and
   * `escalate` write to them, and a tool result has to follow its own call
   * immediately — so an interjection cannot be pushed the moment it is
   * decided, only collected and sent once the turn's results are all in.
   */
  let interjections: string[] = [];
  let abandon: string | undefined;

  const opening = graph.snapshot();
  let best: Candidate = {
    graph: opening,
    errors: Number.POSITIVE_INFINITY,
    hash: structuralHash(opening),
  };

  /** Remember this graph if it is the best one seen so far. */
  const consider = (snapshot: SerializedGraph, errors: number): void => {
    const better =
      errors < best.errors
      || (errors === best.errors && snapshot.nodes.length > best.graph.nodes.length);
    if (better) best = { graph: snapshot, errors, hash: structuralHash(snapshot) };
  };

  /** Whether the graph as it stands right now is one that has already run. */
  const ranCurrent = (snapshot: SerializedGraph): boolean =>
    ranHash !== undefined && ranHash === structuralHash(snapshot);

  const settle = (
    status: 'gave-up' | 'aborted',
    reason: string,
  ): BuildOutcome => {
    if (status === 'gave-up') onProgress?.({ phase: 'gave-up', turn, reason });
    return {
      status,
      graph: best.graph,
      validated: best.errors === 0,
      ran: ranHash !== undefined && ranHash === best.hash,
      turns: turn,
      reason,
      lint: lintGraph(best.graph, definitions),
    };
  };

  for (;;) {
    if (signal?.aborted) return settle('aborted', 'the build was cancelled');
    if (turn >= budget.maxTurns) {
      return settle('gave-up', `spent all ${budget.maxTurns} turns without a finished graph`);
    }
    if (tokens >= budget.maxTokens) {
      return settle('gave-up', `spent all ${budget.maxTokens} tokens without a finished graph`);
    }
    if (now() - startedAt >= budget.maxWallClockMs) {
      return settle(
        'gave-up',
        `spent all ${Math.round(budget.maxWallClockMs / 1000)} seconds without a finished graph`,
      );
    }

    turn += 1;
    const allowRemoval = turn >= removalAllowedFrom;

    onProgress?.({ phase: 'thinking', turn });
    const answer = await llm.chat(
      {
        provider: deps.provider as Provider,
        model: deps.model,
        messages,
        tools: buildToolSpecs({ allowRemoval }),
        max_tokens: MAX_TOKENS_PER_TURN,
        ...(deps.apiKey ? { api_key: deps.apiKey } : {}),
        ...(deps.baseUrl ? { base_url: deps.baseUrl } : {}),
      },
      { onText: (text) => onProgress?.({ phase: 'text', turn, text }) },
      signal,
    );

    tokens += countTokens(answer.usage);

    // A turn that ran out of room stopped mid-thought, and a tool call whose
    // arguments did not survive the trip carries a parse-error sentinel where
    // its arguments should be. Acting on either would apply half a batch or a
    // batch of undefined, so the answer is dropped ENTIRELY — including the
    // assistant message, which cannot be sent back with tool calls we never
    // answered.
    if (answer.truncated || answer.unparseableToolArguments) {
      messages.push({
        role: 'user',
        content:
          'Your last answer was cut off before it finished, so nothing was applied and the '
          + 'canvas is unchanged. Send the same work again in a smaller batch.',
      });
      continue;
    }

    messages.push({
      role: 'assistant',
      content: answer.message.content,
      ...(answer.toolCalls.length > 0 ? { tool_calls: answer.toolCalls } : {}),
    });

    if (answer.toolCalls.length === 0) {
      messages.push({
        role: 'user',
        content:
          'Nothing happened, because that answer called no tool. Use apply_graph_ops, '
          + 'validate_graph, lookup_nodes or finish.',
      });
      continue;
    }

    interjections = [];
    let finished: BuildOutcome | undefined;

    for (const call of answer.toolCalls) {
      let result: unknown;

      switch (call.name) {
        case 'apply_graph_ops': {
          result = applyBatch(call);
          break;
        }

        case 'validate_graph': {
          onProgress?.({ phase: 'validating', turn });
          const snapshot = graph.snapshot();
          const verdict = await validate.validate(snapshot);
          consider(snapshot, verdict.errors.length);
          validatedClean = verdict.valid;
          onProgress?.({
            phase: 'validated', turn, valid: verdict.valid, errors: verdict.errors,
          });

          const key = errorKey(verdict.errors);
          repeatedErrors = !verdict.valid && key === lastErrors ? repeatedErrors + 1 : 1;
          lastErrors = verdict.valid ? '' : key;
          if (!verdict.valid && repeatedErrors >= REPEATED_VALIDATION_LIMIT) {
            abandon =
              `the same validation errors came back ${repeatedErrors} times running: `
              + verdict.errors.join(' | ');
          }

          result = {
            valid: verdict.valid,
            // Verbatim, exactly as the per-op errors are: the server reports
            // every problem at once and each one names the node it is about.
            errors: verdict.errors,
            ...(verdict.valid ? await verifyRun(snapshot) : {}),
          };
          break;
        }

        case 'lookup_nodes': {
          const names = asStrings(call.arguments.names);
          onProgress?.({ phase: 'looking-up', turn, names });
          const found = lookupDefinitions(definitions, names);
          const known = new Set(found.map((definition) => definition.node_name));
          result = {
            definitions: found,
            unknown: names
              .filter((name) => !known.has(name))
              .map((name) => ({ name, did_you_mean: suggestNodeTypes(definitions, name) })),
          };
          break;
        }

        case 'finish': {
          const snapshot = graph.snapshot();
          const missing: string[] = [];
          if (!validatedClean) {
            missing.push(
              'the graph has not validated cleanly since it was last changed — call validate_graph',
            );
          }
          if (run && !ranCurrent(snapshot)) {
            missing.push(
              'this graph has not run successfully yet — it is run for you as soon as '
              + 'validate_graph comes back clean',
            );
          }

          if (missing.length === 0) {
            const summary = typeof call.arguments.summary === 'string' ? call.arguments.summary : '';
            const lint = lintGraph(snapshot, definitions);
            onProgress?.({ phase: 'built', turn, summary, lint });
            finished = {
              status: 'built',
              graph: snapshot,
              validated: true,
              ran: ranCurrent(snapshot),
              turns: turn,
              lint,
            };
            result = { accepted: true };
            break;
          }

          // Nothing left to try: the graph cannot be run again, so no amount
          // of further turns can satisfy the condition it is failing.
          if (run && !ranCurrent(snapshot) && runCalls >= budget.maxRunCalls) {
            abandon =
              `the run budget of ${budget.maxRunCalls} was spent without a successful run `
              + 'of the finished graph';
          }
          result = { accepted: false, missing };
          break;
        }

        default:
          result = {
            ok: false,
            error: `There is no tool called '${call.name}'.`,
          };
      }

      messages.push({
        role: 'tool',
        tool_call_id: call.id,
        content: JSON.stringify(result),
      });

      if (finished || abandon) break;
    }

    if (finished) return finished;
    if (abandon) return settle('gave-up', abandon);
    if (interjections.length > 0) {
      messages.push({ role: 'user', content: interjections.join('\n\n') });
    }
  }

  /**
   * Apply one batch, after checking everything that can be checked without
   * touching the canvas.
   *
   * The order matters. A misspelled node type and an unbound ref are both
   * knowable here, and answering them from here costs a tool result; letting
   * them reach the host costs a tool result AND leaves the rest of the batch
   * applied against a canvas the model was wrong about.
   */
  function applyBatch(call: WireToolCall): unknown {
    const allowRemoval = turn >= removalAllowedFrom;
    const parsed = parseApplyArgs(call.arguments, { allowRemoval });
    if (!parsed.ok) return { ok: false, applied: 0, failed: 0, error: parsed.error };

    const unknown = parsed.value.ops.flatMap((op, index) =>
      op.op === 'add_node' && !offerable.has(op.node_type)
        ? [{ index, node_type: op.node_type }]
        : [],
    );
    if (unknown.length > 0) {
      // Answered from the catalog rather than from the host, so a spelling
      // slip costs one tool result instead of a whole round trip. The host
      // would say the same thing without the suggestions.
      return {
        ok: false,
        applied: 0,
        failed: unknown.length,
        errors: unknown.map((miss) => ({
          index: miss.index,
          error:
            `Unknown node type '${miss.node_type}'. Nothing was applied. `
            + suggestionSentence(suggestNodeTypes(definitions, miss.node_type)),
        })),
      };
    }

    let rewritten;
    try {
      rewritten = rewriteOps(parsed.value.ops, bindings);
    } catch (error) {
      // rewriteOps refuses the whole batch when a ref names nothing, rather
      // than letting half of it land. The message names the ref and the op.
      return {
        ok: false,
        applied: 0,
        failed: 0,
        error: error instanceof Error ? error.message : String(error),
      };
    }

    onProgress?.({
      phase: 'applying', turn, ops: rewritten.length, rationale: parsed.value.rationale,
    });
    const applied = graph.apply(rewritten);
    absorbRefs(rewritten, applied, bindings);

    const snapshot = graph.snapshot();
    const report = describeApplyResult(applied, rewritten, snapshot, { definitions, bindings });
    onProgress?.({ phase: 'applied', turn, applied: report.applied, failed: report.failed });

    if (report.applied > 0) {
      // The graph moved, so any earlier clean verdict describes a graph that
      // no longer exists. Without this a model could validate, add a broken
      // node, and finish on the strength of the old verdict.
      validatedClean = false;
      consider(snapshot, Number.POSITIVE_INFINITY);

      // Only a canvas that actually moved is worth showing the detector. A
      // batch the reducer refused outright leaves the shape byte for byte as
      // it was, which is indistinguishable from a return to an earlier state
      // and means something completely different: the model is struggling
      // with a port name, and it already has the per-op error that says so.
      // Counting those would withdraw its removal operations and then abandon
      // a build whose only problem was being difficult.
      if (oscillation.observe(snapshot) === 'repeat') escalate();
    }

    return report;
  }

  /**
   * Respond to the canvas arriving somewhere it has recently been.
   *
   * Escalating rather than reacting the same way each time is the point. The
   * first repeat is often a model that has not noticed; naming it is enough.
   * The second means talking has not worked, so the operations that make a
   * loop possible are withdrawn and the only moves left are forward ones. The
   * third means it is looping with no way to loop, and there is nothing else
   * to try.
   */
  function escalate(): void {
    const repeats = oscillation.repeats();
    onProgress?.({ phase: 'oscillating', turn, repeats });

    if (repeats === 1) {
      interjections.push(
        'The canvas has just returned to a shape it was in a moment ago: you are adding '
        + 'and removing the same nodes. Stop rebuilding, read the last errors again, and '
        + 'change one thing.',
      );
      return;
    }
    if (repeats === 2) {
      removalAllowedFrom = turn + 1 + REMOVAL_STRIP_TURNS;
      interjections.push(
        'The canvas is going round in circles, so remove_node and remove_edge are '
        + `withdrawn for the next ${REMOVAL_STRIP_TURNS} turns. Build forward from what is `
        + 'on the canvas now.',
      );
      return;
    }
    abandon =
      'the canvas kept returning to the same shape, so the build was going round in circles';
  }

  /**
   * Run the graph, now that the server says it is well formed.
   *
   * The model has no run tool, deliberately. Running is not a choice it should
   * be making — the point of the run is to check the model's work, and a model
   * that could decide whether to be checked would sometimes decide not to be.
   * So the run happens here, on every clean validation, and the outcome is
   * folded into the validation result the model reads.
   */
  async function verifyRun(snapshot: SerializedGraph): Promise<Record<string, unknown>> {
    if (!run) return {};
    if (ranCurrent(snapshot)) {
      return { run: { status: 'succeeded', note: 'this graph has already been run' } };
    }
    if (runCalls >= budget.maxRunCalls) {
      return { run: { status: 'not-run', error: 'the run budget for this build is spent' } };
    }

    onProgress?.({ phase: 'running', turn });
    runCalls += 1;
    const outcome = await run.run(snapshot, VERIFY_RUN_OPTIONS, {
      timeoutMs: RUN_TIMEOUT_MS,
      ...(signal ? { signal } : {}),
    });
    onProgress?.({
      phase: 'ran', turn, status: outcome.status, ...(outcome.error ? { error: outcome.error } : {}),
    });

    if (outcome.status === 'succeeded') ranHash = structuralHash(snapshot);

    return {
      run: {
        status: outcome.status,
        durationMs: outcome.durationMs,
        finalMetrics: outcome.finalMetrics,
        // The server's own message, unchanged. A runtime failure names the
        // node and the tensor shapes, which is the whole of what makes it
        // fixable without another run.
        ...(outcome.error ? { error: outcome.error } : {}),
      },
    };
  }

  // `applyBatch`, `escalate` and `verifyRun` are declared after the loop that
  // calls them, which hoisting allows and which keeps the loop itself readable
  // top to bottom. They live inside `buildGraph` rather than at module scope
  // because each one reads and writes the build's own state — the bindings,
  // the oscillation counters, the run budget — and threading all of that
  // through parameters would say less about the design than it cost.
}

/** Sum whatever counters the provider reported, ignoring anything non-finite. */
function countTokens(usage: Record<string, number>): number {
  return Object.values(usage).reduce(
    (total, value) => (Number.isFinite(value) ? total + value : total),
    0,
  );
}

/**
 * A validation verdict reduced to something comparable between turns.
 *
 * Sorted, because the server does not promise an order and a reordering would
 * read as a different set of problems. A multiset rather than a set: the same
 * message about two different nodes twice is a different situation from once.
 */
function errorKey(errors: string[]): string {
  // JSON rather than a joined string: a separator character that cannot occur
  // inside a server error message does not exist, and two different verdicts
  // colliding on one key would let a genuine loop run on undetected.
  return JSON.stringify([...errors].sort());
}

function asStrings(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((entry): entry is string => typeof entry === 'string') : [];
}

function suggestionSentence(suggestions: string[]): string {
  return suggestions.length > 0
    ? `Did you mean: ${suggestions.join(', ')}?`
    : 'Use lookup_nodes or the catalog to find the name you want.';
}

const SYSTEM_PROMPT = `You are building a graph on a real CodefyUI canvas, so that the teacher who asked can turn it into a lesson.

A CodefyUI graph is nodes wired together. An edge runs from an output port of one node to an input port of another, and the two port types have to match. Execution begins at a Start node: its "trigger" output connects to the "__trigger" input of the node that should run first.

HOW TO WORK
1. Read the catalog you were given. Before you configure a node, call lookup_nodes for it: the catalog lines are shortened and may have dropped parameters.
2. Build with apply_graph_ops, a few nodes at a time. Give every node you add a "ref" of your own choosing, such as "conv1". Use that ref in every later operation and in every later batch. Node ids are never shown to you and you can never use one.
3. Call validate_graph when you believe the graph is complete. It reports every problem at once, not just the first.
4. When validation comes back clean the graph is run for you, and you are told what happened. A graph that validates but does not run is not finished.
5. Call finish only once validation is clean and the run has succeeded.

RULES
- Spell node types exactly as the catalog spells them, including any pack prefix such as "foundations:Edu-KNN".
- A failing operation is skipped and the rest of the batch still applies. Read the errors, fix only what failed, and do not resend the operations that succeeded.
- Every required input port needs an edge. Each batch result lists the required ports that are still empty.
- You cannot clear the canvas, lay it out, or choose where nodes go. Positions and layout belong to the plugin.
- Prefer adding to the graph over rebuilding it. If you are about to remove a node you added a moment ago, read the last error again instead: removing and re-adding the same node is the one failure this loop cannot recover from.
- The verification run is on the CPU, with a fixed seed, and has a few minutes at most. Choose small datasets, small models and few epochs, so that the graph demonstrably runs.
- Keep the graph as small as the problem allows. It is teaching material, and every node in it has to be worth explaining.`;

function openingMessage(
  problem: string,
  catalog: ReturnType<typeof compactCatalog>,
): string {
  return `The teacher asked for this:

${problem}

Here are the node types available in this install. One line each: name, category in brackets, input ports, output ports, parameter names, and a short description. A parameter list ending in "+3 more" has been shortened; lookup_nodes will show you the rest.

${renderCatalog(catalog)}

Build a graph that does what was asked. Start by working out which nodes you need.`;
}
