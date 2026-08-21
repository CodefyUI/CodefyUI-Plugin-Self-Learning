/**
 * The seam between orchestration and the world.
 *
 * Every phase of the pipeline is written against these interfaces rather than
 * against `api` directly, which is what lets the whole thing — including the
 * cases that are painful to reproduce by hand, like "step 4 fails validation",
 * "the milestone run times out", and "the model's grouping misses a node" —
 * run in a test with no editor, no network and no canvas.
 *
 * Implementations live next to this file, one per concern, and are deliberately
 * thin: anything with logic worth testing belongs in `core/`, not here.
 */
import type {
  ApplyResult,
  GraphOp,
  NodeDefinition,
  SerializedGraph,
} from '../sdk/types';
import type { RunOptions } from '../core/lesson/types';

/** Where the user is standing, and why we care. */
export interface GraphLocation {
  atTopLevel: boolean;
  /** Block names, outermost first. Empty at the top level. */
  path: string[];
}

export interface GraphPort {
  /**
   * The whole graph, flattened — the same bytes Save would write, regardless
   * of which sub-canvas the user has open.
   */
  snapshot(): SerializedGraph;
  definitions(): NodeDefinition[];
  /**
   * Read live, immediately before every write.
   *
   * `snapshot()` always answers with the whole graph but `apply()` writes to
   * whatever canvas is open, so composing the two while a block is open lands
   * the work inside the block. The user can walk into one mid-generation, so
   * checking once at the start is not enough.
   */
  location(): GraphLocation;
  apply(ops: GraphOp[]): ApplyResult;
}

export interface ValidationResult {
  valid: boolean;
  /** Every problem at once — the server never short-circuits on the first. */
  errors: string[];
}

export interface ValidatePort {
  validate(graph: SerializedGraph): Promise<ValidationResult>;
}

export type RunStatus =
  | 'succeeded'
  | 'failed'
  | 'cancelled'
  | 'interrupted'
  | 'timeout';

export interface RunProgress {
  /** Node the server is currently executing, when it says. */
  nodeId?: string;
  status?: string;
  /** Last value seen for each metric series so far. */
  metrics: Record<string, number>;
}

export interface RunOutcome {
  runId: string;
  status: RunStatus;
  durationMs: number;
  /** Last recorded value of every series, e.g. `{ train_loss: 0.31 }`. */
  finalMetrics: Record<string, number>;
  error?: string;
}

export interface RunPort {
  /**
   * Submit a graph and wait for it to finish.
   *
   * The graph travels inline, so a milestone never has to be saved, named, or
   * put on the canvas first — which is what keeps verification off the user's
   * editor entirely.
   */
  run(
    graph: SerializedGraph,
    options: RunOptions,
    opts: {
      timeoutMs: number;
      signal?: AbortSignal;
      onProgress?: (p: RunProgress) => void;
    },
  ): Promise<RunOutcome>;
  /** Stop a run we submitted. Safe to call on one that already finished. */
  cancel(runId: string): Promise<void>;
}
