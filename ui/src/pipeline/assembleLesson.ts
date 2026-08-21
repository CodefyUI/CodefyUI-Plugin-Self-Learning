import type { CompileResult } from '../core/lesson/compile';
import { pickHoles, punchHoles } from '../core/lesson/holePunch';
import {
  LESSON_FORMAT,
  LESSON_VERSION,
  type GlossaryTerm,
  type Lesson,
  type LessonPlanDraft,
  type LessonStep,
  type Locale,
  type StepVerification,
} from '../core/lesson/types';
import { PLUGIN_VERSION } from '../pluginMetadata';
import type { SerializedGraph } from '../sdk/types';

/** What a picture of a step turned out to be, once it was taken. */
export interface StepImageSize {
  width: number;
  height: number;
}

export interface AssembleInput {
  /** The teacher's own words. */
  problem: string;
  locale: Locale;
  /** The graph that was validated and run. */
  graph: SerializedGraph;
  draft: LessonPlanDraft;
  compiled: CompileResult;
  /** One entry per compiled step, in order. */
  report: StepVerification[];
  /** Keyed by step id. A step with no entry simply has no picture. */
  images: ReadonlyMap<string, StepImageSize>;
  provenance: {
    provider: string;
    model: string;
    reasoningEffort?: string;
    toolRounds: number;
    validateCalls: number;
    runCalls: number;
    repairs: number;
  };
  at: Date;
}

/**
 * Put the finished lesson together.
 *
 * Everything here is assembly rather than authorship: the steps came from
 * `compileLesson`, which derived them from a proven graph; the verifications
 * came from actually replaying and running it; the exercise is cut by
 * `punchHoles` and checked by putting the answers back. This function's own
 * judgement is limited to naming things and deciding what to do when a piece
 * is missing.
 */
export function assembleLesson(input: AssembleInput): Lesson {
  if (input.compiled.issues.length > 0) {
    // Half a lesson is worse than none, because it looks finished. The caller
    // is meant to feed the issues back as a repair turn instead.
    throw new Error(
      `assembleLesson: the decomposition did not pass its checks (${input.compiled.issues.length}): `
      + input.compiled.issues.map((i) => i.message).join('; '),
    );
  }

  const id = slugFor(input.draft.title, input.at);
  const steps = input.compiled.steps.map((step, index) =>
    withEvidence(step, input.report[index], input.images.get(step.id)),
  );

  return {
    format: LESSON_FORMAT,
    version: LESSON_VERSION,
    id,
    locale: input.locale,
    title: input.draft.title,
    problem: input.problem,
    problemRestated: input.draft.problemRestated,
    audience: input.draft.audience,
    estimatedMinutes: input.draft.estimatedMinutes,
    prerequisites: input.draft.prerequisites,
    goals: input.draft.goals,
    glossary: collectGlossary(input.draft),
    steps,
    finalGraph: input.graph,
    exercise: buildExercise(input),
    provenance: {
      createdAt: input.at.toISOString(),
      pluginVersion: PLUGIN_VERSION,
      codefyuiApiVersion: 4,
      llm: {
        provider: input.provenance.provider,
        model: input.provenance.model,
        ...(input.provenance.reasoningEffort
          ? { reasoningEffort: input.provenance.reasoningEffort }
          : {}),
      },
      build: {
        toolRounds: input.provenance.toolRounds,
        validateCalls: input.provenance.validateCalls,
        runCalls: input.provenance.runCalls,
        repairs: input.provenance.repairs,
      },
      // A lesson only replays faithfully against a compatible catalog, so
      // recording its shape is what lets a future failure be explained rather
      // than merely observed.
      catalog: { nodeCount: input.graph.nodes.length, hash: catalogHash(input.graph) },
    },
  };
}

function withEvidence(
  step: LessonStep,
  verification: StepVerification | undefined,
  image: StepImageSize | undefined,
): LessonStep {
  const next: LessonStep = { ...step };
  if (verification) next.verification = verification;
  if (image) {
    next.screenshot = {
      asset: `images/step-${String(step.index).padStart(2, '0')}.png`,
      width: image.width,
      height: image.height,
      // The alt text is what a reader gets when the picture is missing, so it
      // has to say what the picture was of rather than "step 3".
      alt: `${step.title} — ${step.expected.canvas || step.summary}`,
      highlight: step.introduces,
    };
  }
  return next;
}

/**
 * Every term the draft named, in the order the lesson first uses it.
 *
 * The renderer annotates a term's English on its FIRST appearance only, so
 * this order is not cosmetic: get it wrong and a student meets `卷積` before
 * anything tells them it is convolution.
 */
function collectGlossary(draft: LessonPlanDraft): GlossaryTerm[] {
  const seen = new Set<string>();
  const glossary: GlossaryTerm[] = [];
  for (const step of draft.steps) {
    for (const term of step.terms ?? []) {
      if (seen.has(term.zh)) continue;
      seen.add(term.zh);
      glossary.push({ ...term, firstUsedIn: step.id });
    }
  }
  return glossary;
}

function buildExercise(input: AssembleInput): Lesson['exercise'] {
  const { refs, order } = input.compiled;
  const asked = input.draft.exercise.removeRefs;
  // The draft's choice wins when it made one: a human or a model that named
  // the gaps was reasoning about the lesson, while the heuristic is only a
  // defensible default for when nobody did.
  const holes = asked.length > 0
    ? asked
    : pickHoles(input.graph, refs, order.order);

  const { starterGraph, removed } = punchHoles(
    input.graph, refs, holes, input.draft.exercise.rationales ?? {},
  );

  return {
    starterGraph,
    // Duplicated rather than referenced, so the answer file still stands alone
    // when it is handed out separately from the lesson.
    answerGraph: input.graph,
    removed,
    brief: input.draft.exercise.brief,
    hints: input.draft.exercise.hints,
    placeholders: 'none',
  };
}

/**
 * An ASCII slug, because this names every file in the archive.
 *
 * A Chinese title would be refused outright by the archive writer, and the
 * download would fail with a browser-level error that mentions nothing about
 * lessons. When a title has no ASCII at all, the date carries the identity.
 */
function slugFor(title: string, at: Date): string {
  const ascii = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40)
    .replace(/-+$/, '');
  const stamp = `${at.getUTCFullYear()}${String(at.getUTCMonth() + 1).padStart(2, '0')}${String(at.getUTCDate()).padStart(2, '0')}`;
  return ascii ? `${ascii}-${stamp}` : `lesson-${stamp}`;
}

/**
 * A cheap fingerprint of what the lesson was built against.
 *
 * Not cryptographic and not meant to be: it exists so that "this lesson will
 * not replay" can be answered with "it was built against a different set of
 * node types" instead of a shrug.
 */
function catalogHash(graph: SerializedGraph): string {
  const types = [...new Set(graph.nodes.map((n) => n.type))].sort().join(',');
  let hash = 0;
  for (let i = 0; i < types.length; i += 1) {
    hash = (Math.imul(hash, 31) + types.charCodeAt(i)) | 0;
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}
