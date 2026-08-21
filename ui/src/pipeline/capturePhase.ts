import { edgesToHide, nodesToHide } from '../core/capture/mask';
import type { NodeRef } from '../core/lesson/types';
import type { RefBindings } from '../core/lesson/refs';
import type { CapturePort, StepImage } from '../host/capture';
import type { SerializedGraph } from '../sdk/types';

/** What this phase needs to know about a step: its id and what it added. */
export interface CaptureStepSpec {
  id: string;
  introduces: NodeRef[];
}

export interface CapturePhaseDeps {
  capture: CapturePort;
  /** The finished graph, exactly as it now sits on the canvas. */
  graph: SerializedGraph;
  /** ref -> the id the canvas minted, filled in during the replay. */
  bindings: RefBindings;
  onProgress?: (stepId: string, index: number) => void;
  signal?: AbortSignal;
}

/**
 * A step names a node the replay never created.
 *
 * Worth its own error type because of how it would otherwise fail: an unbound
 * ref is masked in NO step, so its node shows up in every picture, including
 * the first. The lesson would open with a screenshot of the finished graph and
 * nothing anywhere saying it had gone wrong.
 */
export class UnboundRefError extends Error {
  readonly refs: NodeRef[];

  constructor(refs: NodeRef[]) {
    super(
      `The replay never created ${refs.join(', ')}, so ${refs.length === 1 ? 'it' : 'they'} `
      + 'would appear in every screenshot including the first. Refusing to photograph a lesson '
      + 'that would silently show the finished graph on step one.',
    );
    this.name = 'UnboundRefError';
    this.refs = refs;
  }
}

/**
 * Photograph every step of a lesson from one canvas.
 *
 * The complete graph is already there — the replay put it there — so this
 * fits it into view once and then takes each picture by hiding what that step
 * has not introduced yet. Nothing is added, removed or moved between shots, so
 * every image shares one zoom, one frame and one scale, and the only thing
 * that changes between two of them is the thing the step actually did.
 */
export async function captureSteps(
  steps: CaptureStepSpec[],
  deps: CapturePhaseDeps,
): Promise<Map<string, StepImage>> {
  const { capture, graph, bindings, onProgress, signal } = deps;

  // Resolved up front, so a broken lesson is refused before the canvas has
  // been touched rather than after half the pictures have been taken.
  const unbound = steps
    .flatMap((s) => s.introduces)
    .filter((ref) => !bindings.has(ref));
  if (unbound.length > 0) throw new UnboundRefError([...new Set(unbound)]);

  const allNodeIds = graph.nodes.map((n) => n.id);
  const introducedByStep = steps.map((s) => s.introduces.map((ref) => bindings.get(ref)!));

  const images = new Map<string, StepImage>();
  await capture.prepare(allNodeIds.length);
  try {
    for (const [index, step] of steps.entries()) {
      if (signal?.aborted) break;
      const hiddenNodes = nodesToHide(allNodeIds, introducedByStep, index);
      images.set(step.id, await capture.capture({
        nodes: hiddenNodes,
        edges: edgesToHide(graph.edges, hiddenNodes),
      }));
      onProgress?.(step.id, index);
    }
  } finally {
    // A mask left on the live canvas hides the user's nodes, which reads as
    // the plugin having deleted their work rather than as a failed capture.
    capture.release();
  }

  return images;
}
