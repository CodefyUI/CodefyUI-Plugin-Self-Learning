/**
 * A complete `Lesson`, for the renderer tests.
 *
 * The renderers are the last thing a teacher sees, so testing them against
 * `{ title: 'foo' }` would prove nothing about the output that actually ships.
 * This builds the real thing out of the MNIST fixture: the same
 * Traditional-Chinese teaching prose, compiled through `compileLesson` so the
 * steps carry derived operations, plus the fields the later pipeline phases
 * fill in — verification, screenshots, and the punched-out exercise.
 *
 * It lives beside the renderers rather than in `fixtures/` because it is a
 * fixture FOR these tests, and `fixtures/` is the shared corpus the pipeline
 * phases are proven against.
 */
import graphJson from '../../fixtures/mnist-cnn.graph.json';
import partitionJson from '../../fixtures/mnist-cnn.partition.json';
import { compileLesson } from '../lesson/compile';
import {
  LESSON_FORMAT,
  LESSON_VERSION,
  type Exercise,
  type GlossaryTerm,
  type Lesson,
  type LessonPlanDraft,
  type LessonStep,
  type RemovedEdge,
  type RemovedNode,
  type StepVerification,
} from '../lesson/types';
import type { SerializedGraph } from '../../sdk/types';

const GRAPH = graphJson as unknown as SerializedGraph;
const DRAFT = partitionJson as unknown as LessonPlanDraft;

/** The MNIST lesson, verified clean: every step applied, both milestones ran. */
export function fixtureLesson(): Lesson {
  const compiled = compileLesson({ graph: GRAPH, draft: DRAFT });
  if (compiled.steps.length === 0) {
    // Never in a green tree, but a silent empty lesson would make every
    // renderer test pass vacuously, which is the worst way to be wrong.
    throw new Error(`the MNIST fixture stopped compiling: ${compiled.issues[0]?.message}`);
  }

  const steps: LessonStep[] = compiled.steps.map((step) => ({
    ...step,
    verification: verificationFor(step),
    screenshot: {
      asset: `${step.id}.png`,
      width: 1600,
      height: 900,
      alt: `第 ${step.index} 步完成後的畫布：${step.expected.canvas}`,
      highlight: step.introduces,
    },
  }));

  return {
    format: LESSON_FORMAT,
    version: LESSON_VERSION,
    id: 'mnist-cnn',
    locale: 'zh-TW',
    title: DRAFT.title,
    problem: '我想教學生怎麼用 MNIST 訓練一個小的 CNN，一堂課四十分鐘。',
    problemRestated: DRAFT.problemRestated,
    audience: DRAFT.audience,
    estimatedMinutes: DRAFT.estimatedMinutes,
    prerequisites: DRAFT.prerequisites,
    goals: DRAFT.goals,
    glossary: glossaryFromDraft(),
    steps,
    finalGraph: GRAPH,
    exercise: exerciseFromDraft(compiled.refs.byRef, compiled.refs.byNodeId),
    provenance: {
      createdAt: '2026-08-21T09:00:00.000Z',
      pluginVersion: '0.1.0',
      codefyuiApiVersion: 4,
      // Hand-written, and said so: this fixture predates the LLM phases.
      llm: { provider: 'fixture', model: 'hand-written' },
      build: { toolRounds: 0, validateCalls: 6, runCalls: 2, repairs: 0 },
      catalog: { nodeCount: 120, hash: 'sha256:fixture' },
    },
  };
}

/**
 * A minimal English lesson.
 *
 * Only the renderer's OWN strings switch with the locale, so a test for that
 * needs a lesson whose content is English too — otherwise an English heading
 * over Chinese prose is impossible to read as either right or wrong.
 */
export function englishLesson(): Lesson {
  const zh = fixtureLesson();
  // Built on the MILESTONE step, so an English lesson exercises the metric
  // expectations and the run summary — the two places a Chinese comma is most
  // likely to leak out of the other locale's table.
  const milestone = zh.steps[4]!;
  return {
    ...zh,
    id: 'mnist-cnn-en',
    locale: 'en',
    title: 'Train a small CNN on MNIST',
    problem: 'I want to teach a first CNN in one forty-minute class.',
    problemRestated:
      'Load the MNIST digits, feed them to a small convolutional network in batches, '
      + 'train it with cross entropy loss and Adam, and plot the loss.',
    audience: 'Undergraduates with one semester of Python and no deep learning',
    estimatedMinutes: 35,
    prerequisites: ['Arrays and loops', 'The difference between training and test data'],
    goals: [
      { id: 'goal-pipeline', text: 'Name the parts of a training pipeline, in order', steps: ['step-01-train'] },
    ],
    glossary: [
      {
        zh: 'training loop',
        en: 'training loop',
        gloss: 'The node that reads batches, scores them, and updates the model.',
        firstUsedIn: 'step-01-train',
      },
    ],
    steps: [
      {
        ...milestone,
        id: 'step-01-train',
        index: 1,
        title: 'Wire it up and train',
        summary: 'TrainingLoop joins the data, the model, the loss and the optimizer.',
        body: 'TrainingLoop has four inputs that must all be connected: `dataloader`, '
          + '`model`, `loss_fn` and `optimizer`. Press run.',
        expected: {
          canvas: 'All four TrainingLoop inputs are connected.',
          metrics: [
            {
              name: 'train_loss',
              max: 2.0,
              note: 'Guessing at random over ten classes costs about ln(10), or 2.30.',
            },
          ],
        },
        screenshot: {
          asset: 'step-01-train.png',
          width: 1600,
          height: 900,
          alt: 'The canvas after step 1: TrainingLoop with all four inputs connected.',
          highlight: milestone.introduces,
        },
      },
    ],
    exercise: {
      ...zh.exercise,
      brief: 'The starter graph is missing two nodes. Put them back and wire them up.',
      hints: ['The dataset hands out all sixty thousand images at once. What goes between?'],
      removed: [{ ...zh.exercise.removed[0]!, rationale: 'Students conflate a dataset with a batch.' }],
    },
  };
}

/** Milestones record a run; every other step records only what it applied. */
function verificationFor(step: LessonStep): StepVerification {
  const applied = { ok: step.ops.length, failed: [] };
  if (step.checkpoint.kind !== 'run') {
    return {
      attemptedAt: '2026-08-21T09:01:00.000Z',
      applied,
      validate: { valid: true, errors: [] },
      outcome: 'ok',
    };
  }
  return {
    attemptedAt: '2026-08-21T09:02:00.000Z',
    applied,
    validate: { valid: true, errors: [] },
    run: {
      runId: `run-${step.index}`,
      status: 'succeeded',
      durationMs: 41_300,
      finalMetrics: { train_loss: 0.4127, steps: 50 },
      unmet: [],
    },
    outcome: 'ok',
  };
}

/** Deduped, in first-use order — the order `Lesson.glossary` promises. */
function glossaryFromDraft(): GlossaryTerm[] {
  const out: GlossaryTerm[] = [];
  const taken = new Set<string>();
  for (const step of DRAFT.steps) {
    for (const term of step.terms) {
      if (taken.has(term.zh)) continue;
      taken.add(term.zh);
      out.push({ ...term, firstUsedIn: step.id });
    }
  }
  return out;
}

/**
 * Punch the draft's two gaps out of the proven graph.
 *
 * This is what the hole-punching phase will later do for real; doing it here
 * keeps the answer-key renderer honest about the shape of its input — every
 * removed node carries its parameters, its edges, and the reason it was chosen.
 */
function exerciseFromDraft(
  byRef: Record<string, string>,
  byNodeId: Record<string, string>,
): Exercise {
  const removedIds = new Set(DRAFT.exercise.removeRefs.map((ref) => byRef[ref]!));

  const removed: RemovedNode[] = DRAFT.exercise.removeRefs.map((ref) => {
    const nodeId = byRef[ref]!;
    const node = GRAPH.nodes.find((n) => n.id === nodeId)!;
    const edges: RemovedEdge[] = GRAPH.edges
      .filter((e) => e.source === nodeId || e.target === nodeId)
      .map((e) => ({
        // Refs, not raw ids: a lesson names nodes the same way everywhere, and
        // the real ids are minted fresh every time the graph is rebuilt.
        source: byNodeId[e.source]!,
        sourceHandle: e.sourceHandle,
        target: byNodeId[e.target]!,
        targetHandle: e.targetHandle,
        outgoing: e.source === nodeId,
      }));
    return {
      ref,
      nodeId,
      nodeType: node.type,
      params: node.data.params,
      position: node.position,
      edges,
      rationale: DRAFT.exercise.rationales[ref]!,
    };
  });

  return {
    starterGraph: {
      ...GRAPH,
      nodes: GRAPH.nodes.filter((n) => !removedIds.has(n.id)),
      edges: GRAPH.edges.filter((e) => !removedIds.has(e.source) && !removedIds.has(e.target)),
    },
    answerGraph: GRAPH,
    removed,
    brief: DRAFT.exercise.brief,
    hints: DRAFT.exercise.hints,
    placeholders: 'none',
  };
}
