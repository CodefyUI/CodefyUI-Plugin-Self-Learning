import React from 'react';
import graphJson from '../../fixtures/mnist-cnn.graph.json';
import partitionJson from '../../fixtures/mnist-cnn.partition.json';
import { buildLessonArchive } from '../../core/bundle/lessonArchive';
import { compileLesson } from '../../core/lesson/compile';
import type { Lesson, LessonPlanDraft, LessonStep } from '../../core/lesson/types';
import { backupCanvas } from '../../host/backup';
import { createCapturePort, type StepImage } from '../../host/capture';
import { saveBlob, toDataUrl } from '../../host/download';
import { BlockOpenError, createGraphPort } from '../../host/hostGraph';
import { createRunPort } from '../../host/hostRun';
import { createValidatePort } from '../../host/hostValidate';
import { assembleLesson } from '../../pipeline/assembleLesson';
import { captureSteps } from '../../pipeline/capturePhase';
import { replayLesson, type ReplayStep } from '../../pipeline/replayPhase';
import type { CodefyUIPluginAPI, SerializedGraph } from '../../sdk/types';
import type { Translator } from '../i18n';

const FIXTURE_GRAPH = graphJson as unknown as SerializedGraph;
const FIXTURE_DRAFT = partitionJson as unknown as LessonPlanDraft;

type StepState = 'pending' | 'applying' | 'checking' | 'running' | 'ok' | 'failed';

/** Long enough to read a node title, short enough not to feel stuck. */
const WATCH_PACE_MS = 900;

/** Everything in the archive that is not a screenshot. */
const FIXED_ARCHIVE_FILES = 8;

interface Ready {
  name: string;
  bytes: Uint8Array;
  fileCount: number;
}

/**
 * The demo that stands in for the finished product until an LLM is wired up.
 *
 * It runs the real pipeline on a real graph: the same compile, the same
 * derived operations, the same replay, the same milestone runs, the same
 * screenshots, the same archive. Only the decomposition is hand-written rather
 * than generated - which is the point of building it in this order. When the
 * model arrives, the model is the only new variable.
 */
export function ReplayPanel({ api, t }: { api: CodefyUIPluginAPI; t: Translator }) {
  const [busy, setBusy] = React.useState(false);
  const [states, setStates] = React.useState<Record<string, StepState>>({});
  const [note, setNote] = React.useState<string | null>(null);
  const [shots, setShots] = React.useState<Map<string, string>>(new Map());
  const [ready, setReady] = React.useState<Ready | null>(null);

  const compiled = React.useMemo(
    () => compileLesson({ graph: FIXTURE_GRAPH, draft: FIXTURE_DRAFT }),
    [],
  );

  // Object URLs outlive the render that made them, so a run replacing the last
  // run's thumbnails has to hand the old ones back or the tab leaks a few
  // megabytes of decoded PNG per press.
  React.useEffect(
    () => () => { for (const url of shots.values()) URL.revokeObjectURL(url); },
    [shots],
  );

  async function run() {
    setBusy(true);
    setNote(null);
    setStates({});
    setReady(null);

    try {
      const graph = createGraphPort(api);

      if (!graph.location().atTopLevel) {
        api.ui.toast(t('replay.blocked'), 'warning');
        return;
      }
      if (compiled.issues.length > 0) {
        api.ui.toast(t('replay.compileFailed', { first: compiled.issues[0]!.message }), 'error');
        return;
      }

      // Only when there is something to lose. An empty canvas needs no backup,
      // and writing one anyway would litter the graph list.
      const current = graph.snapshot();
      if (current.nodes.length > 0 || current.edges.length > 0) {
        const saved = await backupCanvas(api, current, new Date());
        if (!saved.ok) {
          api.ui.toast(t('replay.backupFailed', { error: saved.error }), 'error');
          return;
        }
        api.ui.toast(t('replay.backedUp', { name: saved.name }), 'info');
      }

      const steps: ReplayStep[] = compiled.steps.map((s) => ({
        id: s.id, index: s.index, ops: s.ops, checkpoint: s.checkpoint, expected: s.expected,
      }));

      const bindings = new Map<string, string>();
      const report = await replayLesson(steps, {
        graph,
        validate: createValidatePort(api),
        run: createRunPort(api),
        bindings,
        paceMs: WATCH_PACE_MS,
        onProgress: (e) => {
          if (e.phase === 'clearing' || !e.stepId) return;
          const id = e.stepId;
          const next: StepState =
            e.phase === 'done' ? 'ok'
              : e.phase === 'running' ? 'running'
                : e.phase === 'checking' ? 'checking' : 'applying';
          setStates((prev) => ({ ...prev, [id]: prev[id] === 'failed' ? 'failed' : next }));
        },
      });

      report.forEach((v, i) => {
        if (v.outcome === 'hard-fail') {
          setStates((prev) => ({ ...prev, [compiled.steps[i]!.id]: 'failed' }));
        }
      });

      // A soft failure is a metric that moved, not a lesson that broke, so it
      // still gets photographed and packaged - with the number recorded.
      const built = report.filter((v) => v.outcome !== 'hard-fail').length;
      setNote(t('replay.finished', { ok: built, total: compiled.steps.length }));
      if (built < compiled.steps.length) return;

      // Only photograph a lesson that actually built. A picture of a
      // half-applied canvas is worse than no picture: it looks finished.
      const images = await takeScreenshots(graph.snapshot(), bindings);
      if (images) await packageLesson(graph.snapshot(), report, images);
    } catch (err) {
      if (err instanceof BlockOpenError) api.ui.toast(t('replay.blocked'), 'warning');
      else api.ui.toast(String(err instanceof Error ? err.message : err), 'error');
    } finally {
      setBusy(false);
    }
  }

  async function takeScreenshots(
    finalGraph: SerializedGraph,
    bindings: Map<string, string>,
  ): Promise<Map<string, StepImage> | null> {
    const port = createCapturePort();
    try {
      const images = await captureSteps(
        compiled.steps.map((s) => ({ id: s.id, introduces: s.introduces })),
        {
          capture: port,
          graph: finalGraph,
          bindings,
          onProgress: (_id, i) =>
            setNote(t('shot.taking', { n: i + 1, total: compiled.steps.length })),
        },
      );
      const urls = new Map<string, string>();
      for (const [id, image] of images) urls.set(id, toObjectUrl(image));
      setShots(urls);
      setNote(t('shot.done', { n: urls.size }));
      return images;
    } catch (err) {
      api.ui.toast(
        t('shot.failed', { error: err instanceof Error ? err.message : String(err) }),
        'error',
      );
      return null;
    } finally {
      port.release();
    }
  }

  async function packageLesson(
    finalGraph: SerializedGraph,
    report: Awaited<ReturnType<typeof replayLesson>>,
    images: Map<string, StepImage>,
  ) {
    setNote(t('export.building'));
    try {
      const at = new Date();
      const lesson: Lesson = assembleLesson({
        problem: FIXTURE_DRAFT.problemRestated,
        locale: 'zh-TW',
        graph: finalGraph,
        draft: FIXTURE_DRAFT,
        compiled,
        report,
        images: new Map(
          [...images].map(([id, img]) => [id, { width: img.width, height: img.height }]),
        ),
        provenance: {
          provider: 'fixture', model: 'hand-written',
          toolRounds: 0, validateCalls: compiled.steps.length, runCalls: 2, repairs: 0,
        },
        at,
      });

      // Re-keyed by the asset path the lesson chose, which is what the
      // markdown links and the archive layout both use.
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
      setReady({ name: archive.name, bytes: archive.bytes, fileCount });
      setNote(t('export.ready', { n: fileCount }));
    } catch (err) {
      api.ui.toast(
        t('export.failed', { error: err instanceof Error ? err.message : String(err) }),
        'error',
      );
    }
  }

  return (
    <section className="sl-replay">
      <button className="sl-primary" onClick={run} disabled={busy}>
        {busy ? t('replay.running') : t('replay.run')}
      </button>
      <p className="sl-subtitle">{t('replay.subtitle')}</p>

      <ol className="sl-steps">
        {compiled.steps.map((step) => (
          <StepRow
            key={step.id}
            step={step}
            state={states[step.id] ?? 'pending'}
            shot={shots.get(step.id)}
            t={t}
          />
        ))}
      </ol>

      {note && <p className="sl-note" data-tone="ok">{note}</p>}

      {ready && (
        <button className="sl-primary" onClick={() => saveBlob(ready.bytes, ready.name)}>
          {t('export.download')}
        </button>
      )}
    </section>
  );
}

function toObjectUrl(image: StepImage): string {
  // A copy into a fresh ArrayBuffer: the Uint8Array may be a view onto a
  // larger buffer, and Blob would otherwise take the whole thing.
  return URL.createObjectURL(new Blob([image.bytes.slice().buffer], { type: 'image/png' }));
}

function StepRow(
  { step, state, shot, t }:
  { step: LessonStep; state: StepState; shot?: string; t: Translator },
) {
  const badge =
    step.checkpoint.kind === 'run' ? t('step.milestone')
      : step.checkpoint.kind === 'may-fail' ? t('step.mayFail')
        : null;

  const label = state === 'running' ? t('run.milestone') : t(`step.${state}` as never);

  return (
    <li className="sl-step" data-state={state}>
      <span className="sl-step-index">{step.index}</span>
      <span className="sl-step-title">
        {step.title}
        {badge && <em className="sl-step-badge">{badge}</em>}
      </span>
      <span className="sl-step-state">
        {shot
          ? <a className="sl-shot" href={shot} target="_blank" rel="noreferrer">{t('shot.open')}</a>
          : label}
      </span>
    </li>
  );
}
