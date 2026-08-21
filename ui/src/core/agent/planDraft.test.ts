import { describe, expect, it } from 'vitest';
import { parsePlanDraft, type ParseProblem } from './planDraft';
import { TOOL_ARGS_PARSE_ERROR_KEY } from '../llm/wire';
import type { LessonPlanDraft } from '../lesson/types';
import partitionJson from '../../fixtures/mnist-cnn.partition.json';

/** The narrowing the union needs; a draft is never an array. */
function problems(result: ReturnType<typeof parsePlanDraft>): ParseProblem[] {
  expect(Array.isArray(result)).toBe(true);
  return result as ParseProblem[];
}

/** The other side of the same union, with the problems reported if there are any. */
function draft(result: ReturnType<typeof parsePlanDraft>): LessonPlanDraft {
  if (Array.isArray(result)) {
    throw new Error(`expected a draft, got problems: ${JSON.stringify(result, null, 2)}`);
  }
  return result;
}

describe('parsing a plan draft', () => {
  it('refuses arguments the proxy could not parse, and says why', () => {
    // The server substitutes this key when the accumulated tool-call JSON will
    // not parse, which is exactly what a call cut off by the token cap looks
    // like. Reading fields off it would give undefined everywhere and fail
    // much further downstream, naming neither the tool nor the truncation.
    const found = problems(parsePlanDraft({ [TOOL_ARGS_PARSE_ERROR_KEY]: '{"steps":[{"id":"st' }));

    expect(found).toHaveLength(1);
    expect(found[0]!.message).toMatch(/truncat/i);
    expect(found[0]!.message).toMatch(/fewer steps/i);
  });

  it('refuses anything that is not an object at all', () => {
    for (const value of [null, undefined, 'steps', 42, []]) {
      const found = problems(parsePlanDraft(value));
      expect(found).toHaveLength(1);
      expect(found[0]!.path).toBe('');
    }
  });

  it('names every field it is missing, not just the first', () => {
    // All of these go back to the model as one repair turn. Reporting one at a
    // time would spend a round trip per field, and give the model room to fix
    // one while breaking another.
    const found = problems(parsePlanDraft({}));

    expect(found.map((p) => p.path).sort()).toEqual([
      'audience',
      'estimatedMinutes',
      'exercise',
      'goals',
      'prerequisites',
      'problemRestated',
      'steps',
      'title',
    ]);
  });

  it('coerces nothing: a number where a string belongs is a problem', () => {
    // The tempting alternative is String(value), which turns a model that
    // misread the schema into a lesson titled "35" and skips the repair turn
    // that would have caught it.
    const found = problems(parsePlanDraft({ ...validArgs(), title: 35, estimatedMinutes: '40' }));

    expect(found.map((p) => p.path)).toEqual(['title', 'estimatedMinutes']);
    expect(found[0]!.message).toMatch(/string/);
    expect(found[1]!.message).toMatch(/number/);
  });

  it('points at the step and the field inside it', () => {
    const args = validArgs();
    (args.steps as Record<string, unknown>[])[2]!.refs = 'dataloader';
    (args.steps as Record<string, unknown>[])[1]!.checkpoint = 'maybe';
    delete (args.steps as Record<string, unknown>[])[0]!.terms;

    const found = problems(parsePlanDraft(args));

    expect(found.map((p) => p.path)).toEqual([
      'steps[0].terms',
      'steps[1].checkpoint',
      'steps[2].refs',
    ]);
    expect(found[1]!.message).toMatch(/skip.*validate.*may-fail.*run/);
  });

  it('reaches inside the arrays of objects rather than trusting their shape', () => {
    const args = validArgs();
    (args.goals as Record<string, unknown>[])[0]!.steps = [1, 2];
    ((args.steps as Record<string, unknown>[])[0]!.terms as unknown[])[0] = { zh: 'a', en: 'b' };
    (args.exercise as Record<string, unknown>).rationales = { start: 7 };

    const found = problems(parsePlanDraft(args));

    expect(found.map((p) => p.path)).toEqual([
      'goals[0].steps[0]',
      'goals[0].steps[1]',
      'steps[0].terms[0].gloss',
      'exercise.rationales.start',
    ]);
  });
});

describe('a draft that survives the parse', () => {
  it('comes back as data, with the fields the type declares', () => {
    const parsed = draft(parsePlanDraft(validArgs()));

    expect(parsed.title).toBe('Train a CNN on MNIST');
    expect(parsed.estimatedMinutes).toBe(35);
    expect(parsed.steps.map((s) => s.refs)).toEqual([
      ['start', 'dataset'],
      ['dataloader'],
      ['trainingloop'],
    ]);
    expect(parsed.exercise.rationales.dataloader).toMatch(/batching/);
  });

  it('drops a key nothing asked for rather than failing over it', () => {
    // The tool schema already forbids extra keys, so a provider that enforces
    // schemas refuses them upstream. Failing here would spend a repair turn on
    // something that cannot affect the lesson - but the key is dropped rather
    // than carried, so what compiles is exactly what was checked.
    const parsed = draft(parsePlanDraft({ ...validArgs(), operations: [{ op: 'clear_graph' }] }));

    expect(parsed).not.toHaveProperty('operations');
  });

  it('keeps the three optional step fields when they are there, and omits them when not', () => {
    const args = validArgs();
    const steps = args.steps as Record<string, unknown>[];
    steps[1]!.checkpoint = 'may-fail';
    steps[1]!.mayFailBecause = 'the loader has nothing to feed yet';
    steps[2]!.expectedMetrics = [{ name: 'train_loss', max: 2, note: 'ln(10) is about 2.3' }];
    steps[2]!.setParams = [{ ref: 'trainingloop', keys: ['max_steps'] }];

    const parsed = draft(parsePlanDraft(args));

    expect(parsed.steps[1]!.mayFailBecause).toBe('the loader has nothing to feed yet');
    expect(parsed.steps[2]!.expectedMetrics).toEqual([
      { name: 'train_loss', max: 2, note: 'ln(10) is about 2.3' },
    ]);
    expect(parsed.steps[2]!.setParams).toEqual([{ ref: 'trainingloop', keys: ['max_steps'] }]);
    // Absent, not empty: an empty array reads as "nothing was deferred here",
    // which is a claim the model never made.
    expect(parsed.steps[0]).not.toHaveProperty('setParams');
    expect(parsed.steps[0]).not.toHaveProperty('mayFailBecause');
    expect(parsed.steps[0]).not.toHaveProperty('expectedMetrics');
  });

  it('accepts the hand-written MNIST draft unchanged', () => {
    // That fixture is the register this phase has to produce, written by a
    // human before any model was wired up. A parser that cannot accept it is
    // rejecting the target rather than guarding it.
    const { _comment, ...fixture } = partitionJson as Record<string, unknown>;
    void _comment;

    expect(draft(parsePlanDraft(fixture))).toEqual(fixture);
  });
});

/** A draft that parses, as plain JSON, so a test can break exactly one thing. */
function validArgs(): Record<string, unknown> {
  return {
    title: 'Train a CNN on MNIST',
    problemRestated: 'Load MNIST, batch it, train a small CNN, and plot the loss.',
    audience: 'first-year undergraduates',
    estimatedMinutes: 35,
    prerequisites: ['arrays and loops'],
    goals: [{ id: 'goal-pipeline', text: 'name the parts of a training run', steps: ['step-01'] }],
    steps: [
      {
        id: 'step-01',
        title: 'Start and data',
        summary: 'Where the graph begins.',
        body: 'Put down Start, then Dataset.',
        refs: ['start', 'dataset'],
        checkpoint: 'validate',
        expectedCanvas: 'Two nodes, one trigger edge.',
        terms: [{ zh: 'entry point', en: 'entry point', gloss: 'where the graph starts.' }],
      },
      {
        id: 'step-02',
        title: 'Batching',
        summary: 'Cut the data into batches.',
        body: 'Add the loader and wire it up.',
        refs: ['dataloader'],
        checkpoint: 'validate',
        expectedCanvas: 'One more node.',
        terms: [],
      },
      {
        id: 'step-03',
        title: 'Train it',
        summary: 'Run the loop.',
        body: 'Wire the four inputs and press run.',
        refs: ['trainingloop'],
        checkpoint: 'run',
        expectedCanvas: 'Four inputs connected.',
        terms: [],
      },
    ],
    exercise: {
      removeRefs: ['dataloader', 'trainingloop'],
      brief: 'Two nodes are missing. Put them back.',
      hints: ['what turns a dataset into batches?', 'what actually trains?'],
      rationales: { dataloader: 'the batching step is the one students skip.' },
    },
  };
}
