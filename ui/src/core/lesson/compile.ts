import type { SerializedGraph } from '../../sdk/types';
import { checkAll, type CheckContext, type CheckIssue } from './checks';
import { opsForPartition, type PartitionGroup } from './derive';
import { canonicalOrder, type CanonicalOrder } from './order';
import { planRefs, type RefTable } from './refs';
import type {
  LessonPlanDraft,
  LessonStep,
  NodeRef,
  RunOptions,
  StepCheckpoint,
} from './types';

export interface CompileInput {
  /** The graph that was already validated and run. */
  graph: SerializedGraph;
  /** What the decompose phase returned: a grouping and prose, nothing else. */
  draft: LessonPlanDraft;
}

export interface CompileSettings {
  /** How a milestone step is run. The model never chooses this. */
  runOptions: RunOptions;
  runTimeoutMs: number;
}

export interface CompileResult {
  /** Empty when the grouping did not survive the checks. */
  steps: LessonStep[];
  /** Everything wrong with the grouping, at once. */
  issues: CheckIssue[];
  refs: RefTable;
  order: CanonicalOrder;
}

const DEFAULT_SETTINGS: CompileSettings = {
  // CPU and a fixed seed by default: a lesson has to produce the same numbers
  // on the teacher's laptop and in the student's classroom, and a milestone
  // that quietly picked up a GPU would not.
  runOptions: { device: 'cpu', seed: 7, deterministic: true },
  runTimeoutMs: 300_000,
};

/**
 * Turn a grouping plus prose into replayable lesson steps.
 *
 * The order of operations here is the design in miniature: assign refs from
 * the graph, compute the canonical order OURSELVES, check what the model
 * returned against it, and only then derive the operations — from the graph,
 * not from anything the model wrote. A grouping that fails a check produces
 * issues and no steps, because half a lesson is worse than none: the caller
 * feeds the issues back as a repair turn instead.
 */
export function compileLesson(
  input: CompileInput,
  settings: Partial<CompileSettings> = {},
): CompileResult {
  const { runOptions, runTimeoutMs } = { ...DEFAULT_SETTINGS, ...settings };
  const refs = planRefs(input.graph);
  const order = canonicalOrder(input.graph);

  const groups = input.draft.steps.map((s) => ({ refs: s.refs }));
  const ctx: CheckContext = {
    graph: input.graph,
    byRef: refs.byRef,
    byNodeId: refs.byNodeId,
    canonicalOrder: order.order.map((id) => refs.byNodeId[id]!),
    groups,
  };

  const issues = checkAll(
    ctx,
    input.draft.steps.map((s) => ({ body: s.body, refs: s.refs })),
  );
  if (issues.length > 0) return { steps: [], issues, refs, order };

  const partition: PartitionGroup[] = input.draft.steps.map((s) =>
    s.setParams ? { refs: s.refs, setParams: s.setParams } : { refs: s.refs },
  );
  const derived = opsForPartition({ graph: input.graph, byRef: refs.byRef, groups: partition });

  const steps: LessonStep[] = input.draft.steps.map((s, i) => {
    const d = derived[i]!;
    return {
      id: s.id,
      // One-based, so a step number in a report is the number a reader counts.
      index: i + 1,
      title: s.title,
      summary: s.summary,
      body: s.body,
      ops: d.ops,
      introduces: d.introduces,
      reveals: d.reveals,
      checkpoint: expandCheckpoint(s.checkpoint, s.mayFailBecause, runOptions, runTimeoutMs),
      expected: s.expectedMetrics
        ? { canvas: s.expectedCanvas, metrics: s.expectedMetrics }
        : { canvas: s.expectedCanvas },
    };
  });

  return { steps, issues: [], refs, order };
}

/**
 * The draft says only WHICH kind of checkpoint a step is; the settings that
 * make a run reproducible are the plugin's to choose. A model that could pick
 * the device or the time budget could also pick a two-hour milestone.
 */
function expandCheckpoint(
  kind: LessonPlanDraft['steps'][number]['checkpoint'],
  because: string | undefined,
  runOptions: RunOptions,
  timeoutMs: number,
): StepCheckpoint {
  switch (kind) {
    case 'run':
      return { kind: 'run', options: runOptions, timeoutMs };
    case 'may-fail':
      return {
        kind: 'may-fail',
        because: because ?? 'the graph is deliberately incomplete at this point',
      };
    case 'skip':
      return { kind: 'skip' };
    default:
      return { kind: 'validate' };
  }
}

/** Re-export so callers do not have to know which module minted a ref. */
export type { NodeRef };
