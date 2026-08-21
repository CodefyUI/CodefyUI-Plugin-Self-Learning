import {
  buildDecomposeSystemPrompt,
  buildDecomposeUserMessage,
  buildRepairMessage,
  DECOMPOSE_TOOL,
  type DecomposeContext,
} from '../core/agent/decomposePrompt';
import { parsePlanDraft, type ParseProblem } from '../core/agent/planDraft';
import {
  checkAll,
  repairGrouping,
  type CheckContext,
  type CheckIssue,
} from '../core/lesson/checks';
import { canonicalOrder } from '../core/lesson/order';
import { planRefs } from '../core/lesson/refs';
import type { LessonPlanDraft, NodeRef } from '../core/lesson/types';
import type { ChatBody, WireMessage, WireToolCall } from '../core/llm/wire';
import type { LlmPort } from '../host/hostLlm';
import type { SerializedGraph } from '../sdk/types';

export interface DecomposeDeps {
  llm: LlmPort;
  provider: string;
  model: string;
  apiKey?: string;
  baseUrl?: string;
  /** How many follow-up turns the phase may spend fixing an answer. */
  maxRepairs?: number;
  signal?: AbortSignal;
  onProgress?: (event: { phase: 'asking' | 'checking' | 'repairing'; attempt: number }) => void;
}

export interface DecomposeResult {
  draft: LessonPlanDraft;
  /** Issues that survived every repair attempt. Empty on success. */
  issues: CheckIssue[];
  attempts: number;
}

/**
 * The server defaults `max_tokens` to 4096, which is not enough for this.
 *
 * A twelve-step lesson is twelve bodies of teaching prose plus a glossary, and
 * in Chinese that is comfortably past the default - where it would be cut off
 * mid-step and reported as an ordinary successful answer. The cap is stated
 * rather than left implicit because `truncated` is computed by comparing the
 * tokens produced against a cap the client knows.
 */
const DECOMPOSE_MAX_TOKENS = 8192;

/**
 * Ask a model to turn a graph that already works into a lesson plan.
 *
 * The graph has been validated and run before this is called, so nothing here
 * asks whether it is correct. What is asked is much smaller: which nodes are
 * introduced together, and what the prose around them says.
 *
 * The loop is the design. Ask, parse, check -- and when the check fails,
 * REPAIR THE GROUPING FIRST and only then go back to the model. A violation of
 * the partition, contiguity or prefix rules is an ordering mistake, and
 * ordering is something the topology already answers; asking a model to redo
 * it costs a round trip to be told what the graph already knows, and gives it
 * the opportunity to change the node set while it is in there. What the model
 * is asked for afterwards is the one thing it alone can supply: prose for the
 * steps whose membership changed.
 *
 * Giving up returns the issues rather than throwing. A caller holding a draft
 * and the reasons it is not usable can show a teacher what went wrong; a
 * caller holding an exception can only show that something did.
 */
export async function decomposeGraph(
  graph: SerializedGraph,
  ctx: Omit<DecomposeContext, 'nodes' | 'edges'>,
  deps: DecomposeDeps,
): Promise<DecomposeResult> {
  const maxRepairs = deps.maxRepairs ?? 2;
  const refs = planRefs(graph);
  const order = canonicalOrder(graph);
  const orderedRefs = order.order.map((id) => refs.byNodeId[id]!);
  const full: DecomposeContext = {
    ...ctx,
    nodes: describeNodes(graph, refs.byNodeId, orderedRefs),
    edges: describeEdges(graph, refs.byNodeId),
  };

  const messages: WireMessage[] = [
    { role: 'system', content: buildDecomposeSystemPrompt(full) },
    { role: 'user', content: buildDecomposeUserMessage(full) },
  ];

  for (let attempt = 1; ; attempt += 1) {
    // Checked here as well as inside the port. The signal cancels a request
    // that is in flight, but only this stops the NEXT one being opened, and a
    // repair loop that keeps asking after the teacher pressed cancel spends
    // their tokens on an answer nobody will read.
    if (deps.signal?.aborted) throw new DecomposeAbortedError(attempt - 1);

    deps.onProgress?.({ phase: 'asking', attempt });
    const turn = await deps.llm.chat(chatBody(messages, deps), {}, deps.signal);

    // Before anything is read off it. A half answer is not a smaller answer:
    // the plan it carries can pass every check and still be missing its last
    // three steps, because both adapters collapse a length-limit stop into an
    // ordinary "end" and nothing else in the turn says otherwise.
    if (turn.truncated) {
      throw new TruncatedAnswerError(
        'the model ran out of output tokens partway through the plan, so any steps '
        + 'after the cut are simply absent; refusing to build a lesson from half an answer',
      );
    }
    if (turn.unparseableToolArguments) {
      throw new TruncatedAnswerError(
        'the tool call arguments did not survive the trip and the proxy replaced them '
        + 'with a parse-error placeholder, so there is no plan in this turn to read',
      );
    }

    const call = turn.toolCalls.find((c) => c.name === DECOMPOSE_TOOL.name);
    const parsed = call
      ? parsePlanDraft(call.arguments)
      : [{
        path: '',
        message: `the answer did not call ${DECOMPOSE_TOOL.name}, so it contains no plan`,
      }];

    if (Array.isArray(parsed)) {
      if (attempt > maxRepairs) throw new UnusableAnswerError(parsed, attempt);
      messages.push(turn.message);
      answerToolCalls(messages, turn.toolCalls, { accepted: false, problems: parsed });
      messages.push({ role: 'user', content: retryAfterParseProblems(parsed) });
      continue;
    }

    deps.onProgress?.({ phase: 'checking', attempt });
    const checked = checkContext(graph, refs.byRef, refs.byNodeId, orderedRefs, parsed);
    const issues = checkAll(
      checked,
      parsed.steps.map((s) => ({ body: s.body, refs: s.refs })),
    );
    // The invariant a caller can rely on: `issues` is what `checkAll` says
    // about the draft in the same result, so an empty list means this exact
    // draft compiles.
    if (issues.length === 0) return { draft: parsed, issues: [], attempts: attempt };
    if (attempt > maxRepairs) return { draft: parsed, issues, attempts: attempt };

    deps.onProgress?.({ phase: 'repairing', attempt });
    const repair = repairGrouping(checked);
    messages.push(turn.message);
    answerToolCalls(messages, turn.toolCalls, repairReport(repair));
    messages.push({ role: 'user', content: buildRepairMessage(issues, repair.changed) });
  }
}

/**
 * The corrected grouping, as the tool's own result.
 *
 * It goes back as the ANSWER TO THE CALL rather than as more prose, because
 * that is what it is: the model called a tool, and this is what the tool made
 * of its arguments. Keeping the data here and the instruction in the user turn
 * also keeps `buildRepairMessage` free of anything that has to be kept in step
 * with a JSON shape.
 */
function repairReport(repair: ReturnType<typeof repairGrouping>): Record<string, unknown> {
  if (repair.changed.length === 0) {
    // Nothing is reported as corrected when nothing was. A grouping can fail on
    // prose alone, or on a ref that is in no step at all - which no reordering
    // answers - and announcing a correction that did not happen would have the
    // model rewrite steps that were fine.
    return { accepted: false, corrected: false };
  }
  const changed = new Set(repair.changed);
  return {
    accepted: false,
    corrected: true,
    steps: repair.groups.map((group, index) => ({
      index,
      refs: group.refs,
      rewrite: changed.has(index),
    })),
  };
}

/**
 * Every tool call gets a result, including the ones that were ignored.
 *
 * Anthropic rejects a conversation where a `tool_use` is not answered by a
 * `tool_result`, and the failure arrives on the NEXT turn as a provider error
 * about the message history rather than as anything to do with lessons. Only
 * the first plan is read, so the rest are answered honestly and briefly.
 */
function answerToolCalls(
  messages: WireMessage[],
  calls: WireToolCall[],
  payload: Record<string, unknown>,
): void {
  let answered = false;
  for (const call of calls) {
    const isThePlan = !answered && call.name === DECOMPOSE_TOOL.name;
    if (isThePlan) answered = true;
    messages.push({
      role: 'tool',
      tool_call_id: call.id,
      content: isThePlan
        ? JSON.stringify(payload)
        : JSON.stringify({ accepted: false, ignored: 'only the first plan in a turn is read' }),
    });
  }
}

/** The follow-up for an answer that was not a plan at all. */
function retryAfterParseProblems(problems: ParseProblem[]): string {
  return [
    'That answer could not be read as a lesson plan.',
    '',
    ...problems.map((p) => `- ${p.path === '' ? '(the arguments)' : p.path}: ${p.message}`),
    '',
    `Call ${DECOMPOSE_TOOL.name} again with the whole plan, fixing exactly what is`,
    'listed above and changing nothing else.',
  ].join('\n');
}

/**
 * The caller cancelled.
 *
 * `replayLesson` and `captureSteps` stop and return what they have, because
 * half a replay is still a canvas and half a capture is still pictures. Half a
 * decomposition is nothing: `DecomposeResult` has no shape that means "no
 * draft", and inventing one would make every caller check for it on the happy
 * path too. So cancelling is an exception, and it is a distinct class so a
 * caller can tell it apart from a failure and say nothing at all.
 */
export class DecomposeAbortedError extends Error {
  /** Turns that had finished before the cancel. */
  readonly attempts: number;

  constructor(attempts: number) {
    super(
      `the decomposition was aborted after ${attempts} completed `
      + `turn${attempts === 1 ? '' : 's'}`,
    );
    this.name = 'DecomposeAbortedError';
    this.attempts = attempts;
  }
}

/**
 * The turn stopped mid-answer, so there is nothing in it to act on.
 *
 * Thrown rather than repaired. A repair turn is for an answer that is wrong;
 * this one may be entirely right as far as it goes, and the part that would
 * say otherwise is the part that is missing. Retrying it would also charge the
 * user twice for the same cap, so the caller is told plainly and can shorten
 * the ask, raise the cap, or stop.
 */
export class TruncatedAnswerError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'TruncatedAnswerError';
  }
}

/**
 * The model never produced a plan this parser could read.
 *
 * A thrown error rather than a `DecomposeResult`, because there is no draft to
 * put in one: `issues` describes a grouping, and there is no grouping here to
 * describe.
 */
export class UnusableAnswerError extends Error {
  readonly problems: ParseProblem[];
  readonly attempts: number;

  constructor(problems: ParseProblem[], attempts: number) {
    super(
      `after ${attempts} attempt${attempts === 1 ? '' : 's'} the model never returned a `
      + `readable lesson plan; the last answer had ${problems.length} problem`
      + `${problems.length === 1 ? '' : 's'}: `
      + problems.map((p) => `${p.path === '' ? '(the arguments)' : p.path}: ${p.message}`)
        .join('; '),
    );
    this.name = 'UnusableAnswerError';
    this.problems = problems;
    this.attempts = attempts;
  }
}

function chatBody(messages: WireMessage[], deps: DecomposeDeps): ChatBody {
  const body: ChatBody = {
    provider: deps.provider as ChatBody['provider'],
    model: deps.model,
    messages,
    tools: [DECOMPOSE_TOOL],
    max_tokens: DECOMPOSE_MAX_TOKENS,
  };
  // Assigned only when set, so a provider that reads `api_key` as present-but-
  // empty does not see a key the user never gave.
  if (deps.apiKey) body.api_key = deps.apiKey;
  if (deps.baseUrl) body.base_url = deps.baseUrl;
  return body;
}

function checkContext(
  graph: SerializedGraph,
  byRef: Record<NodeRef, string>,
  byNodeId: Record<string, NodeRef>,
  orderedRefs: NodeRef[],
  draft: LessonPlanDraft,
): CheckContext {
  return {
    graph,
    byRef,
    byNodeId,
    canonicalOrder: orderedRefs,
    groups: draft.steps.map((s) => ({ refs: s.refs })),
  };
}

/** The graph's nodes as the model may see them: refs, types and parameters. */
function describeNodes(
  graph: SerializedGraph,
  byNodeId: Record<string, NodeRef>,
  orderedRefs: NodeRef[],
): DecomposeContext['nodes'] {
  const byRefLookup = new Map(graph.nodes.map((node) => [byNodeId[node.id], node]));
  const nodes: DecomposeContext['nodes'] = [];
  for (const ref of orderedRefs) {
    const node = byRefLookup.get(ref);
    if (!node) continue;
    nodes.push({ ref, nodeType: node.type, params: { ...node.data.params } });
  }
  return nodes;
}

/** The wiring in ref space. An edge with an unknown end cannot be described. */
function describeEdges(
  graph: SerializedGraph,
  byNodeId: Record<string, NodeRef>,
): DecomposeContext['edges'] {
  const edges: DecomposeContext['edges'] = [];
  for (const edge of graph.edges) {
    const source = byNodeId[edge.source];
    const target = byNodeId[edge.target];
    if (source === undefined || target === undefined) continue;
    edges.push({
      source,
      sourceHandle: edge.sourceHandle,
      target,
      targetHandle: edge.targetHandle,
    });
  }
  return edges;
}
