import React from 'react';
import type { LessonPlanDraft, LessonStep } from '../../core/lesson/types';
import { compileLesson } from '../../core/lesson/compile';
import { BlockOpenError, createGraphPort } from '../../host/hostGraph';
import { createLlmPort } from '../../host/hostLlm';
import { createRunPort } from '../../host/hostRun';
import { createValidatePort } from '../../host/hostValidate';
import { prepareCanvas } from '../../host/prepareCanvas';
import { loadSettings } from '../../host/settingsStore';
import { buildGraph } from '../../pipeline/buildPhase';
import { decomposeGraph } from '../../pipeline/decomposePhase';
import type { CodefyUIPluginAPI, SerializedGraph } from '../../sdk/types';
import { useLessonRun } from '../useLessonRun';
import type { Translator } from '../i18n';
import { LessonRunView } from './LessonRunView';

/**
 * The product: a problem in, a lesson out.
 *
 * The two model-driven phases are deliberately separated by a hard gate. The
 * build phase may not finish until the graph both validates clean and has
 * actually run, so by the time the decompose phase sees it the graph is a
 * fact rather than a proposal — and from there nothing the model says can put
 * a node that does not exist into a lesson, because it is never again asked
 * for a graph operation.
 */
export function ComposePanel({ api, t }: { api: CodefyUIPluginAPI; t: Translator }) {
  const run = useLessonRun(api, t);
  const [problem, setProblem] = React.useState('');
  const [phase, setPhase] = React.useState<'idle' | 'building' | 'decomposing'>('idle');
  const [steps, setSteps] = React.useState<LessonStep[]>([]);
  const abort = React.useRef<AbortController | null>(null);

  const busy = phase !== 'idle' || run.busy;

  React.useEffect(() => () => abort.current?.abort(), []);

  async function generate() {
    if (!problem.trim()) {
      api.ui.toast(t('compose.needsProblem'), 'warning');
      return;
    }

    const controller = new AbortController();
    abort.current = controller;
    setSteps([]);

    try {
      // Before the build phase, not after: buildGraph deliberately does not
      // clear the canvas, so a model asked to build on top of the teacher's
      // work would wire its nodes in among theirs and validate the mixture.
      const prepared = await prepareCanvas(api);
      if (!prepared.ok) {
        api.ui.toast(
          prepared.reason === 'block-open'
            ? t('replay.blocked')
            : t('replay.backupFailed', { error: prepared.error ?? '' }),
          prepared.reason === 'block-open' ? 'warning' : 'error',
        );
        return;
      }
      if (prepared.backedUpAs) {
        api.ui.toast(t('replay.backedUp', { name: prepared.backedUpAs }), 'info');
      }

      const settings = loadSettings(api);
      const llm = createLlmPort(api);
      const graphPort = createGraphPort(api);

      setPhase('building');
      const built = await buildGraph(problem, {
        llm,
        graph: graphPort,
        validate: createValidatePort(api),
        run: createRunPort(api),
        provider: settings.provider,
        model: settings.model,
        ...(settings.apiKey ? { apiKey: settings.apiKey } : {}),
        ...(settings.baseUrl ? { baseUrl: settings.baseUrl } : {}),
        signal: controller.signal,
        onProgress: (e) =>
          run.setNote(t('compose.building', { turn: e.turn ?? 0, max: 25 })),
      });

      if (built.status !== 'built') {
        api.ui.toast(t('compose.buildFailed', { reason: built.reason ?? built.status }), 'error');
        return;
      }
      // Advisory, and worth saying out loud: a trigger edge from a node with no
      // trigger handle passes both validators and still draws a wire from a
      // point that is not on the node.
      for (const finding of built.lint) api.ui.toast(finding.message, 'warning');

      setPhase('decomposing');
      run.setNote(t('compose.decomposing'));
      const decomposed = await decomposeGraph(
        built.graph,
        { problem, locale: 'zh-TW' },
        {
          llm,
          provider: settings.provider,
          model: settings.model,
          ...(settings.apiKey ? { apiKey: settings.apiKey } : {}),
          ...(settings.baseUrl ? { baseUrl: settings.baseUrl } : {}),
          signal: controller.signal,
        },
      );

      if (decomposed.issues.length > 0) {
        api.ui.toast(
          t('replay.compileFailed', { first: decomposed.issues[0]!.message }),
          'error',
        );
        return;
      }

      // Shown before the replay starts, so a viewer can read what is about to
      // be built rather than watching unlabelled rows fill in.
      setSteps(previewSteps(built.graph, decomposed.draft));
      setPhase('idle');

      await run.start({
        problem,
        locale: 'zh-TW',
        graph: built.graph,
        draft: decomposed.draft,
        provenance: {
          provider: settings.provider,
          model: settings.model,
          toolRounds: built.turns,
          repairs: decomposed.attempts - 1,
        },
        alreadyPrepared: true,
      });
    } catch (err) {
      if (err instanceof BlockOpenError) api.ui.toast(t('replay.blocked'), 'warning');
      else api.ui.toast(err instanceof Error ? err.message : String(err), 'error');
    } finally {
      setPhase('idle');
      abort.current = null;
    }
  }

  return (
    <section className="sl-compose">
      <label className="sl-field">
        <span>{t('compose.problem')}</span>
        <textarea
          value={problem}
          onChange={(e) => setProblem(e.target.value)}
          placeholder={t('compose.placeholder')}
          rows={3}
          disabled={busy}
        />
      </label>

      <button className="sl-primary" onClick={generate} disabled={busy}>
        {phase === 'building' ? t('replay.running')
          : phase === 'decomposing' ? t('compose.decomposing')
            : t('compose.generate')}
      </button>

      <LessonRunView
        steps={steps}
        states={run.states}
        shots={run.shots}
        note={run.note}
        archive={run.archive}
        t={t}
      />
    </section>
  );
}

/**
 * The step list, before the replay has touched anything.
 *
 * Compiling is pure, so this costs nothing and it is the difference between a
 * viewer reading six titles and watching six blank rows.
 */
function previewSteps(graph: SerializedGraph, draft: LessonPlanDraft): LessonStep[] {
  return compileLesson({ graph, draft }).steps;
}
