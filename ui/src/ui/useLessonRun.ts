import React from 'react';
import { createCapturePort } from '../host/capture';
import { createGraphPort } from '../host/hostGraph';
import { createRunPort } from '../host/hostRun';
import { createValidatePort } from '../host/hostValidate';
import type { CodefyUIPluginAPI } from '../sdk/types';
import {
  produceLesson,
  type Produced,
  type ProduceInput,
  type StepState,
} from './produceLesson';
import type { Translator } from './i18n';

/**
 * The React side of producing a lesson: the progress a viewer sees, and the
 * archive they end up with.
 *
 * All the localised text the pipeline reports is assembled here, so
 * `produceLesson` contributes no user-facing strings of its own and stays
 * testable without a translator.
 */
export function useLessonRun(api: CodefyUIPluginAPI, t: Translator) {
  const [busy, setBusy] = React.useState(false);
  const [states, setStates] = React.useState<Record<string, StepState>>({});
  const [note, setNote] = React.useState<string | null>(null);
  const [shots, setShots] = React.useState<Map<string, string>>(new Map());
  const [archive, setArchive] = React.useState<Produced['archive']>(undefined);

  // Object URLs outlive the render that made them, so a run replacing the last
  // run's thumbnails has to hand the old ones back or the tab leaks a few
  // megabytes of decoded PNG per press.
  React.useEffect(
    () => () => { for (const url of shots.values()) URL.revokeObjectURL(url); },
    [shots],
  );

  async function start(input: ProduceInput): Promise<Produced> {
    setBusy(true);
    setStates({});
    setNote(null);
    setArchive(undefined);
    try {
      const produced = await produceLesson(api, {
        // Built here, where there is an editor to build them from, and handed
        // down - so the module that decides when to back up and when to stop
        // can be tested without one.
        graph: createGraphPort(api),
        validate: createValidatePort(api),
        run: createRunPort(api),
        capture: createCapturePort(),
      }, input, {
        onNote: setNote,
        onStepState: (id, state) =>
          // A step that already failed stays failed: a later progress event
          // for the same step would otherwise paint over the reason it stopped.
          setStates((prev) => ({ ...prev, [id]: prev[id] === 'failed' ? 'failed' : state })),
        onShots: setShots,
        say: {
          blocked: t('replay.blocked'),
          backupFailed: (error) => t('replay.backupFailed', { error }),
          backedUp: (name) => t('replay.backedUp', { name }),
          compileFailed: (first) => t('replay.compileFailed', { first }),
          replayFinished: (ok, total) => t('replay.finished', { ok, total }),
          shotTaking: (n, total) => t('shot.taking', { n, total }),
          shotDone: (n) => t('shot.done', { n }),
          shotFailed: (error) => t('shot.failed', { error }),
          exportBuilding: t('export.building'),
          exportReady: (n) => t('export.ready', { n }),
          exportFailed: (error) => t('export.failed', { error }),
        },
      });
      if (produced.archive) setArchive(produced.archive);
      return produced;
    } finally {
      setBusy(false);
    }
  }

  return { busy, states, note, shots, archive: archive ?? null, start, setNote };
}
