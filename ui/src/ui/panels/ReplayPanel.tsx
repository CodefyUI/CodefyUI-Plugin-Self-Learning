import React from 'react';
import graphJson from '../../fixtures/mnist-cnn.graph.json';
import partitionJson from '../../fixtures/mnist-cnn.partition.json';
import { compileLesson } from '../../core/lesson/compile';
import type { LessonPlanDraft } from '../../core/lesson/types';
import { BlockOpenError } from '../../host/hostGraph';
import type { CodefyUIPluginAPI, SerializedGraph } from '../../sdk/types';
import { useLessonRun } from '../useLessonRun';
import type { Translator } from '../i18n';
import { LessonRunView } from './LessonRunView';

const FIXTURE_GRAPH = graphJson as unknown as SerializedGraph;
const FIXTURE_DRAFT = partitionJson as unknown as LessonPlanDraft;

/**
 * The demo that stands in for the finished product when no model is configured.
 *
 * It runs the real pipeline on a real graph: the same compile, the same
 * derived operations, the same replay, the same milestone runs, the same
 * screenshots, the same archive. Only the decomposition is hand-written rather
 * than generated - which is why it is worth keeping even now that generation
 * works. A demo that took its own path would only prove that the demo works.
 */
export function ReplayPanel({ api, t }: { api: CodefyUIPluginAPI; t: Translator }) {
  const run = useLessonRun(api, t);

  // Compiled here as well as inside the run, so the step list is readable
  // before anything is pressed. Compiling is pure and cheap.
  const compiled = React.useMemo(
    () => compileLesson({ graph: FIXTURE_GRAPH, draft: FIXTURE_DRAFT }),
    [],
  );

  async function start() {
    try {
      await run.start({
        problem: FIXTURE_DRAFT.problemRestated,
        locale: 'zh-TW',
        graph: FIXTURE_GRAPH,
        draft: FIXTURE_DRAFT,
        provenance: { provider: 'fixture', model: 'hand-written', toolRounds: 0, repairs: 0 },
      });
    } catch (err) {
      if (err instanceof BlockOpenError) api.ui.toast(t('replay.blocked'), 'warning');
      else api.ui.toast(err instanceof Error ? err.message : String(err), 'error');
    }
  }

  return (
    <section className="sl-replay">
      <button className="sl-secondary" onClick={start} disabled={run.busy}>
        {run.busy ? t('replay.running') : t('replay.run')}
      </button>
      <p className="sl-subtitle">{t('replay.subtitle')}</p>

      <LessonRunView
        steps={compiled.steps}
        states={run.states}
        shots={run.shots}
        note={run.note}
        archive={run.archive}
        t={t}
      />
    </section>
  );
}
