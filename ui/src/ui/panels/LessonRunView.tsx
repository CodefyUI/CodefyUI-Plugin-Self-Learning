import React from 'react';
import type { LessonStep } from '../../core/lesson/types';
import { saveBlob } from '../../host/download';
import type { StepState } from '../produceLesson';
import type { Translator } from '../i18n';

/**
 * The step list and the download button.
 *
 * Shared by the demo and the generator: both produce a lesson the same way, so
 * both report it the same way. A reader watching one is being taught how to
 * read the other.
 */
export function LessonRunView({
  steps, states, shots, note, archive, t,
}: {
  steps: LessonStep[];
  states: Record<string, StepState>;
  shots: Map<string, string>;
  note: string | null;
  archive: { name: string; bytes: Uint8Array; fileCount: number } | null;
  t: Translator;
}) {
  return (
    <>
      <ol className="sl-steps">
        {steps.map((step) => (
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

      {archive && (
        <button className="sl-primary" onClick={() => saveBlob(archive.bytes, archive.name)}>
          {t('export.download')}
        </button>
      )}
    </>
  );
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
          // A picture is the more useful thing to offer once there is one, and
          // the state it replaces is always 'ok' by then anyway.
          ? <a className="sl-shot" href={shot} target="_blank" rel="noreferrer">{t('shot.open')}</a>
          : label}
      </span>
    </li>
  );
}
