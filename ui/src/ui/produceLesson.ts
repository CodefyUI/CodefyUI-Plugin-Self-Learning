import { buildLessonArchive } from '../core/bundle/lessonArchive';
import { compileLesson, type CompileResult } from '../core/lesson/compile';
import type { Lesson, LessonPlanDraft, Locale } from '../core/lesson/types';
import { backupCanvas } from '../host/backup';
import type { CapturePort, StepImage } from '../host/capture';
import { toDataUrl } from '../host/download';
import type { GraphPort, RunPort, ValidatePort } from '../host/ports';
import { assembleLesson } from '../pipeline/assembleLesson';
import { captureSteps } from '../pipeline/capturePhase';
import { replayLesson, type ReplayStep } from '../pipeline/replayPhase';
import type { CodefyUIPluginAPI, SerializedGraph } from '../sdk/types';

/** Long enough to read a node title, short enough not to feel stuck. */
export const WATCH_PACE_MS = 900;

/** Everything in the archive that is not a screenshot. */
const FIXED_ARCHIVE_FILES = 8;

export type StepState = 'pending' | 'applying' | 'checking' | 'running' | 'ok' | 'failed';

export interface ProduceInput {
  /** The teacher's own words. */
  problem: string;
  locale: Locale;
  /** A graph that has already been validated and run. */
  graph: SerializedGraph;
  /** A grouping and prose - hand-written, or from the decompose phase. */
  draft: LessonPlanDraft;
  provenance: { provider: string; model: string; toolRounds: number; repairs: number };
  /**
   * Set when the caller already backed the canvas up and cleared it.
   *
   * The generator has to do that BEFORE the build phase, or the model builds
   * on top of the teacher's work; by the time the lesson is produced the only
   * thing on the canvas is the graph we just generated, and backing that up
   * would leave a second copy of it in the graph list for no reason.
   */
  alreadyPrepared?: boolean;
}

/**
 * The world, handed in rather than reached for.
 *
 * Every other phase in this pipeline takes its ports as arguments, and this
 * one was building its own - which made the module that decides when to back
 * up, when to stop, and what goes in the archive the one module none of those
 * decisions could be tested against.
 */
export interface ProducePorts {
  graph: GraphPort;
  validate: ValidatePort;
  run: RunPort;
  capture: CapturePort;
}

export interface ProduceHandlers {
  onNote(text: string): void;
  onStepState(stepId: string, state: StepState): void;
  onShots(urls: Map<string, string>): void;
  /** Localised strings, so this module contributes no user-facing text. */
  say: {
    blocked: string;
    backupFailed(error: string): string;
    backedUp(name: string): string;
    compileFailed(first: string): string;
    replayFinished(ok: number, total: number): string;
    shotTaking(n: number, total: number): string;
    shotDone(n: number): string;
    shotFailed(error: string): string;
    exportBuilding: string;
    exportReady(n: number): string;
    exportFailed(error: string): string;
  };
}

export interface Produced {
  compiled: CompileResult;
  lesson?: Lesson;
  archive?: { name: string; bytes: Uint8Array; fileCount: number };
  /** Why it stopped short, when it did. */
  stoppedBecause?: string;
}

/**
 * Everything after a working graph exists: compile, replay, verify, photograph,
 * package.
 *
 * Shared by the demo and by the generator, deliberately. The demo is only
 * worth having if it exercises the same path the real thing does — otherwise
 * it proves that the demo works.
 */
export async function produceLesson(
  api: CodefyUIPluginAPI,
  ports: ProducePorts,
  input: ProduceInput,
  handlers: ProduceHandlers,
): Promise<Produced> {
  const { onNote, onStepState, onShots, say } = handlers;
  const graphPort = ports.graph;

  const compiled = compileLesson({ graph: input.graph, draft: input.draft });
  if (compiled.issues.length > 0) {
    api.ui.toast(say.compileFailed(compiled.issues[0]!.message), 'error');
    return { compiled, stoppedBecause: 'checks' };
  }

  if (!graphPort.location().atTopLevel) {
    api.ui.toast(say.blocked, 'warning');
    return { compiled, stoppedBecause: 'block-open' };
  }

  // Only when there is something to lose. An empty canvas needs no backup, and
  // writing one anyway would litter the graph list.
  const current = graphPort.snapshot();
  if (!input.alreadyPrepared && (current.nodes.length > 0 || current.edges.length > 0)) {
    const saved = await backupCanvas(api, current, new Date());
    if (!saved.ok) {
      api.ui.toast(say.backupFailed(saved.error), 'error');
      return { compiled, stoppedBecause: 'backup' };
    }
    api.ui.toast(say.backedUp(saved.name), 'info');
  }

  const steps: ReplayStep[] = compiled.steps.map((s) => ({
    id: s.id, index: s.index, ops: s.ops, checkpoint: s.checkpoint, expected: s.expected,
  }));

  const bindings = new Map<string, string>();
  const report = await replayLesson(steps, {
    graph: graphPort,
    validate: ports.validate,
    run: ports.run,
    bindings,
    paceMs: WATCH_PACE_MS,
    onProgress: (e) => {
      if (e.phase === 'clearing' || !e.stepId) return;
      onStepState(
        e.stepId,
        e.phase === 'done' ? 'ok'
          : e.phase === 'running' ? 'running'
            : e.phase === 'checking' ? 'checking' : 'applying',
      );
    },
  });

  report.forEach((v, i) => {
    if (v.outcome === 'hard-fail') onStepState(compiled.steps[i]!.id, 'failed');
  });

  // A soft failure is a metric that moved, not a lesson that broke, so it
  // still gets photographed and packaged, with the number recorded.
  const built = report.filter((v) => v.outcome !== 'hard-fail').length;
  onNote(say.replayFinished(built, compiled.steps.length));
  if (built < compiled.steps.length) return { compiled, stoppedBecause: 'replay' };

  // Only photograph a lesson that actually built. A picture of a half-applied
  // canvas is worse than no picture: it looks finished.
  //
  // This one is for the camera, and ONLY for the camera: masking hides nodes
  // by the id the canvas knows them by, and the replay minted every one of
  // those ids a moment ago. The lesson itself is assembled from the graph it
  // was compiled from, below.
  const finalGraph = graphPort.snapshot();
  const images = await photograph(api, ports.capture, compiled, finalGraph, bindings, handlers);
  if (!images) return { compiled, stoppedBecause: 'screenshots' };

  onNote(say.exportBuilding);
  try {
    const at = new Date();
    const lesson = assembleLesson({
      problem: input.problem,
      locale: input.locale,
      // The graph the lesson was COMPILED from, not the one on the canvas.
      // The two are the same graph - the replay just rebuilt it - but only
      // this one shares its node ids with `compiled.refs`, and the exercise is
      // cut by ref: against the canvas's freshly minted ids, every hole
      // resolves to a node that is not there and the packaging throws.
      graph: input.graph,
      draft: input.draft,
      compiled,
      report,
      images: new Map([...images].map(([id, img]) => [id, { width: img.width, height: img.height }])),
      provenance: {
        provider: input.provenance.provider,
        model: input.provenance.model,
        toolRounds: input.provenance.toolRounds,
        validateCalls: compiled.steps.length,
        runCalls: compiled.steps.filter((s) => s.checkpoint.kind === 'run').length,
        repairs: input.provenance.repairs,
      },
      at,
    });

    // Re-keyed by the asset path the lesson chose, which is what the markdown
    // links and the archive layout both use.
    const byAsset = new Map<string, Uint8Array>();
    for (const step of lesson.steps) {
      const image = images.get(step.id);
      if (step.screenshot && image) byAsset.set(step.screenshot.asset, image.bytes);
    }

    const archive = buildLessonArchive(
      lesson,
      byAsset,
      (asset) => {
        const bytes = byAsset.get(asset);
        return bytes ? toDataUrl(bytes) : '';
      },
      at,
    );
    const fileCount = byAsset.size + FIXED_ARCHIVE_FILES;
    onNote(say.exportReady(fileCount));
    return { compiled, lesson, archive: { ...archive, fileCount } };
  } catch (err) {
    api.ui.toast(say.exportFailed(message(err)), 'error');
    return { compiled, stoppedBecause: 'package' };
  }
}

async function photograph(
  api: CodefyUIPluginAPI,
  port: CapturePort,
  compiled: CompileResult,
  finalGraph: SerializedGraph,
  bindings: Map<string, string>,
  { onNote, onShots, say }: ProduceHandlers,
): Promise<Map<string, StepImage> | null> {
  try {
    const images = await captureSteps(
      compiled.steps.map((s) => ({ id: s.id, introduces: s.introduces })),
      {
        capture: port,
        graph: finalGraph,
        bindings,
        onProgress: (_id, i) => onNote(say.shotTaking(i + 1, compiled.steps.length)),
      },
    );
    const urls = new Map<string, string>();
    for (const [id, image] of images) urls.set(id, toObjectUrl(image));
    onShots(urls);
    onNote(say.shotDone(urls.size));
    return images;
  } catch (err) {
    api.ui.toast(say.shotFailed(message(err)), 'error');
    return null;
  } finally {
    // A mask left on the live canvas hides the user's nodes, which reads as
    // the plugin having deleted their work.
    port.release();
  }
}

export function toObjectUrl(image: StepImage): string {
  // A copy into a fresh ArrayBuffer: the Uint8Array may be a view onto a
  // larger buffer, and Blob would otherwise take the whole thing.
  return URL.createObjectURL(new Blob([image.bytes.slice().buffer], { type: 'image/png' }));
}

function message(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}
