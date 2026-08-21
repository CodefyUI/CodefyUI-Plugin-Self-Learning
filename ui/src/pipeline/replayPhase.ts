import { absorbRefs, rewriteOps, type RefBindings } from '../core/lesson/refs';
import { unmetExpectations } from '../core/lesson/metrics';
import type { GraphPort, RunPort, ValidatePort } from '../host/ports';
import type { GraphOp } from '../sdk/types';
import type { ExpectedOutcome, OpFailure, StepCheckpoint, StepVerification } from '../core/lesson/types';

/** The part of a lesson step this phase needs. */
export interface ReplayStep {
  id: string;
  index: number;
  /** In ref-space. Rewritten to real ids batch by batch. */
  ops: GraphOp[];
  checkpoint: StepCheckpoint;
  /** Milestones only: the numbers the lesson claims this step produces. */
  expected?: ExpectedOutcome;
}

export type ReplayPhaseName = 'clearing' | 'applying' | 'checking' | 'running' | 'done';

export interface ReplayEvent {
  phase: ReplayPhaseName;
  stepId?: string;
  stepIndex?: number;
}

export interface ReplayDeps {
  graph: GraphPort;
  validate: ValidatePort;
  onProgress?: (event: ReplayEvent) => void;
  signal?: AbortSignal;
  /**
   * Supplied only when milestones should really execute.
   *
   * The screenshot pass replays the same lesson to photograph it and has no
   * business spending minutes retraining a model to do that, so it leaves this
   * out and every milestone degrades to a graph check.
   */
  run?: RunPort;
  /**
   * How long to hold on a finished step before starting the next one.
   *
   * A lesson replays in a few hundred milliseconds, which is the wrong speed
   * for the one thing this is for: watching a graph get built. Left unset the
   * replay runs flat out, which is what the verification passes want.
   */
  paceMs?: number;
  /** Injected so tests assert the pauses without waiting for them. */
  pace?: (ms: number) => Promise<void>;
  /**
   * Filled in as nodes are created, so the caller ends up holding the map
   * from lesson refs to the ids the canvas actually minted.
   *
   * Everything downstream needs it — the screenshots mask nodes by id, the
   * exercise cuts nodes by id — and passing it in rather than returning it
   * means a caller retrying a replay keeps whatever the last attempt learned.
   */
  bindings?: RefBindings;
}

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * Rebuild a lesson on the canvas, one step at a time, checking as it goes.
 *
 * This is the engine the whole product rests on: the same walk produces the
 * demo a teacher watches, the graphs each milestone is verified against, and
 * the canvas states the screenshots are taken from.
 *
 * Two properties are deliberate.
 *
 * ONE BATCH PER STEP. The editor keeps 50 undo snapshots and pushes exactly
 * one per mutating `applyOperations` call, so a chatty replay would quietly
 * erase the user's own history. A step is a batch; nothing is split.
 *
 * A REFUSED OPERATION STOPS THE REPLAY. The host skips a failing op and
 * carries on with the rest of the batch, which is right for an agent that can
 * self-correct and wrong here: continuing would leave a canvas that is neither
 * the previous step nor the next one, and the screenshots after it would show
 * a graph no lesson describes.
 */
export async function replayLesson(
  steps: ReplayStep[],
  deps: ReplayDeps,
): Promise<StepVerification[]> {
  const { graph, validate, onProgress, signal, paceMs, pace = sleep, run } = deps;
  const report: StepVerification[] = [];
  const bindings: RefBindings = deps.bindings ?? new Map();

  onProgress?.({ phase: 'clearing' });
  graph.apply([{ op: 'clear_graph' }]);

  for (const step of steps) {
    if (signal?.aborted) break;

    onProgress?.({ phase: 'applying', stepId: step.id, stepIndex: step.index });

    // Throws before anything is applied when a ref is unbound, which is much
    // kinder than half a step landing on the canvas.
    const ops = rewriteOps(step.ops, bindings);
    const result = graph.apply(ops);
    absorbRefs(ops, result, bindings);

    const failed: OpFailure[] = result.results
      .filter((r) => !r.ok)
      .map((r) => ({ index: r.index, op: ops[r.index]!, error: r.error ?? 'refused' }));

    const verification: StepVerification = {
      attemptedAt: new Date().toISOString(),
      applied: { ok: result.results.length - failed.length, failed },
      outcome: 'ok',
    };

    if (failed.length > 0) {
      verification.outcome = 'hard-fail';
      report.push(verification);
      onProgress?.({ phase: 'done', stepId: step.id, stepIndex: step.index });
      break;
    }

    if (step.checkpoint.kind !== 'skip') {
      onProgress?.({ phase: 'checking', stepId: step.id, stepIndex: step.index });
      const verdict = await validate.validate(graph.snapshot());
      verification.validate = verdict;

      // A `may-fail` step is one whose graph is INTENDED to be incomplete, so
      // its errors are the lesson's material rather than a defect. Recording
      // them and continuing is the point; a lesson that hid them would teach
      // students to be surprised by the error message later.
      if (!verdict.valid && step.checkpoint.kind !== 'may-fail') {
        verification.outcome = 'hard-fail';
        report.push(verification);
        onProgress?.({ phase: 'done', stepId: step.id, stepIndex: step.index });
        break;
      }

      // Only now, and only if the graph checks out: submitting a graph the
      // validator already rejected buys a slower version of the same error.
      if (step.checkpoint.kind === 'run' && run) {
        onProgress?.({ phase: 'running', stepId: step.id, stepIndex: step.index });
        const outcome = await run.run(graph.snapshot(), step.checkpoint.options, {
          timeoutMs: step.checkpoint.timeoutMs,
          ...(signal ? { signal } : {}),
        });
        const unmet = unmetExpectations(step.expected?.metrics, outcome.finalMetrics);
        verification.run = {
          runId: outcome.runId,
          status: outcome.status,
          durationMs: outcome.durationMs,
          finalMetrics: outcome.finalMetrics,
          unmet,
        };

        if (outcome.status !== 'succeeded') {
          // A milestone is the lesson promising a student that pressing Run
          // here works. Shipping one that does not is worse than shipping no
          // lesson at all.
          verification.outcome = 'hard-fail';
          report.push(verification);
          onProgress?.({ phase: 'done', stepId: step.id, stepIndex: step.index });
          break;
        }
        // A number out of range is worth telling the teacher and not worth
        // discarding a graph that demonstrably runs.
        if (unmet.length > 0) verification.outcome = 'soft-fail';
      }
    }

    report.push(verification);
    onProgress?.({ phase: 'done', stepId: step.id, stepIndex: step.index });

    // After the step, not before: the pause is there so the viewer can look at
    // what just appeared. Skipped on the last step, where it would only delay
    // the report.
    const isLast = step === steps[steps.length - 1];
    if (paceMs && paceMs > 0 && !isLast && !signal?.aborted) await pace(paceMs);
  }

  return report;
}
