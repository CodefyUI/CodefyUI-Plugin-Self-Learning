import React from 'react';
import graphJson from '../../fixtures/mnist-cnn.graph.json';
import partitionJson from '../../fixtures/mnist-cnn.partition.json';
import { compileLesson } from '../../core/lesson/compile';
import type { LessonPlanDraft, LessonStep } from '../../core/lesson/types';
import { backupCanvas } from '../../host/backup';
import { BlockOpenError, createGraphPort } from '../../host/hostGraph';
import { createValidatePort } from '../../host/hostValidate';
import { replayLesson, type ReplayStep } from '../../pipeline/replayPhase';
import type { CodefyUIPluginAPI, SerializedGraph } from '../../sdk/types';
import type { Translator } from '../i18n';

const FIXTURE_GRAPH = graphJson as unknown as SerializedGraph;
const FIXTURE_DRAFT = partitionJson as unknown as LessonPlanDraft;

type StepState = 'pending' | 'applying' | 'checking' | 'ok' | 'failed';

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

      const report = await replayLesson(steps, {
        graph,
        validate: createValidatePort(api),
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
      setNote(t('replay.finished', {
        ok: report.filter((v) => v.outcome === 'ok').length,
        total: compiled.steps.length,
      }));
    } catch (err) {
      if (err instanceof BlockOpenError) api.ui.toast(t('replay.blocked'), 'warning');
      else api.ui.toast(String(err instanceof Error ? err.message : err), 'error');
    } finally {
      setBusy(false);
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
          <StepRow key={step.id} step={step} state={states[step.id] ?? 'pending'} t={t} />
        ))}
      </ol>

      {note && <p className="sl-note" data-tone="ok">{note}</p>}
    </section>
  );
}

function StepRow({ step, state, t }: { step: LessonStep; state: StepState; t: Translator }) {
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
      <span className="sl-step-state">{t(`step.${state}` as never)}</span>
    </li>
  );
}
