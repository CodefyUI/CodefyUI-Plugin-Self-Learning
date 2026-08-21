import React from 'react';
import graphJson from '../../fixtures/mnist-cnn.graph.json';
import partitionJson from '../../fixtures/mnist-cnn.partition.json';
import { compileLesson } from '../../core/lesson/compile';
import type { LessonPlanDraft, LessonStep } from '../../core/lesson/types';
import { backupCanvas } from '../../host/backup';
import { BlockOpenError, createGraphPort } from '../../host/hostGraph';
import { createValidatePort } from '../../host/hostValidate';
import { captureSteps } from '../../pipeline/capturePhase';
import { createCapturePort, type StepImage } from '../../host/capture';
import { replayLesson, type ReplayStep } from '../../pipeline/replayPhase';
import type { CodefyUIPluginAPI, SerializedGraph } from '../../sdk/types';
import type { Translator } from '../i18n';

const FIXTURE_GRAPH = graphJson as unknown as SerializedGraph;
const FIXTURE_DRAFT = partitionJson as unknown as LessonPlanDraft;

type StepState = 'pending' | 'applying' | 'checking' | 'ok' | 'failed';

/** Long enough to read a node title, short enough not to feel stuck. */
const WATCH_PACE_MS = 900;

/**
 * The demo that stands in for the finished product until an LLM is wired up.
 *
 * It runs the real engine on a real graph: the same compile, the same derived
 * operations, the same replay, the same checks. Only the decomposition is
 * hand-written rather than generated — which is the point of building it this
 * way round. When the model arrives, the model is the only new variable.
 */
export function ReplayPanel({ api, t }: { api: CodefyUIPluginAPI; t: Translator }) {
  const [busy, setBusy] = React.useState(false);
  const [states, setStates] = React.useState<Record<string, StepState>>({});
  const [note, setNote] = React.useState<string | null>(null);
  const [shots, setShots] = React.useState<Map<string, string>>(new Map());

  const compiled = React.useMemo(
    () => compileLesson({ graph: FIXTURE_GRAPH, draft: FIXTURE_DRAFT }),
    [],
  );

  async function run() {
    setBusy(true);
    setNote(null);
    setStates({});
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

      // Only when there is something to lose. An empty canvas needs no
      // backup, and writing one anyway would litter the graph list.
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
        id: s.id, index: s.index, ops: s.ops, checkpoint: s.checkpoint,
      }));

      const bindings = new Map<string, string>();
      const report = await replayLesson(steps, {
        graph,
        bindings,
        validate: createValidatePort(api),
        // Watchable, not fast. The verification passes run the same walk with
        // no pace at all; here the pause IS the feature.
        paceMs: WATCH_PACE_MS,
        onProgress: (e) => {
          // 'clearing' carries no step, and is the only phase that does not
          // map onto a row.
          if (e.phase === 'clearing' || !e.stepId) return;
          const id = e.stepId;
          const next: StepState =
            e.phase === 'done' ? 'ok' : e.phase === 'checking' ? 'checking' : 'applying';
          setStates((prev) => ({ ...prev, [id]: prev[id] === 'failed' ? 'failed' : next }));
        },
      });

      report.forEach((v, i) => {
        if (v.outcome === 'hard-fail') {
          const id = compiled.steps[i]!.id;
          setStates((prev) => ({ ...prev, [id]: 'failed' }));
        }
      });
      const done = report.filter((v) => v.outcome === 'ok').length;
      setNote(t('replay.finished', { ok: done, total: compiled.steps.length }));

      // Only photograph a lesson that actually built. A picture of a
      // half-applied canvas is worse than no picture: it looks finished.
      if (done === compiled.steps.length) {
        await takeScreenshots(graph.snapshot(), bindings);
      }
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
  ) {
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
      setShots((prev) => {
        // Revoke the previous run's URLs, or every replay leaks a few
        // megabytes of decoded PNG for as long as the tab is open.
        for (const url of prev.values()) URL.revokeObjectURL(url);
        return urls;
      });
      setNote(t('shot.done', { n: urls.size }));
    } catch (err) {
      api.ui.toast(t('shot.failed', { error: err instanceof Error ? err.message : String(err) }), 'error');
    } finally {
      port.release();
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
          : t(`step.${state}` as never)}
      </span>
    </li>
  );
}
