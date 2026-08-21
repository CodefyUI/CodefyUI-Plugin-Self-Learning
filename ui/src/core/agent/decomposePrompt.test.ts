import { describe, expect, it } from 'vitest';
import {
  buildDecomposeSystemPrompt,
  buildDecomposeUserMessage,
  buildRepairMessage,
  DECOMPOSE_TOOL,
  type DecomposeContext,
} from './decomposePrompt';
import type { CheckIssue } from '../lesson/checks';

const CTX: DecomposeContext = {
  problem: 'Teach my class how to train a small CNN on MNIST.',
  locale: 'zh-TW',
  audience: 'first-year undergraduates',
  nodes: [
    { ref: 'start', nodeType: 'Start', params: {} },
    { ref: 'dataset', nodeType: 'Dataset', params: { name: 'MNIST', split: 'train' } },
    { ref: 'dataloader', nodeType: 'DataLoader', params: { batch_size: 64 } },
  ],
  edges: [
    { source: 'start', sourceHandle: 'trigger', target: 'dataset', targetHandle: '__trigger' },
    { source: 'dataset', sourceHandle: 'dataset', target: 'dataloader', targetHandle: 'dataset' },
  ],
};

describe('the decompose system prompt', () => {
  it('states the four rules the mechanical checks will enforce', () => {
    // Every one of these is a check in core/lesson/checks.ts. A rule the model
    // is never told about is a rule it can only satisfy by luck, and each
    // lucky miss costs a repair round trip.
    const prompt = buildDecomposeSystemPrompt(CTX);

    expect(prompt).toMatch(/must not invent/i);
    expect(prompt).toMatch(/exactly once/i);
    expect(prompt).toMatch(/contiguous/i);
    expect(prompt).toMatch(/never (mention|describe|name) a node .*later step/i);
  });

  it('names the language the lesson is written in, and the first-use rule', () => {
    // The locale is not decoration: a lesson written in the wrong language is
    // unusable, and a glossary that re-glosses the same term in every step
    // reads as a machine talking rather than a teacher.
    const zh = buildDecomposeSystemPrompt(CTX);
    expect(zh).toMatch(/zh-TW/);
    expect(zh).toMatch(/Traditional Chinese/i);
    expect(zh).toMatch(/first use only/i);
    expect(zh).toMatch(/parenthes/i);

    const en = buildDecomposeSystemPrompt({ ...CTX, locale: 'en' });
    expect(en).toMatch(/English/);
    expect(en).not.toMatch(/Traditional Chinese/i);
  });

  it('tells the model the two things it is NOT being asked for', () => {
    // The order comes from core/lesson/order.ts and the operations from
    // core/lesson/derive.ts. A model that believes it owns either will spend
    // its answer on them and quietly contradict what the graph already says.
    const prompt = buildDecomposeSystemPrompt(CTX);

    expect(prompt).toMatch(/do not (choose|decide|invent) the order/i);
    expect(prompt).toMatch(/do not write (graph )?operations/i);
  });
});

describe('the decompose user message', () => {
  it("carries the teacher's own words, unedited", () => {
    // The teacher typed the problem; restating it for them before the model
    // has seen the graph is how a lesson ends up answering a question nobody
    // asked. The model restates it itself, into the lesson's locale, as a
    // field of its answer.
    expect(buildDecomposeUserMessage(CTX)).toContain(CTX.problem);
  });

  it('lists every node once, as ref plus type, in the order given', () => {
    const message = buildDecomposeUserMessage(CTX);

    const refLines = message.split('\n').filter((line) => /^\s*\d+\.\s/.test(line));
    expect(refLines).toHaveLength(3);
    expect(refLines[0]).toContain('start');
    expect(refLines[0]).toContain('Start');
    expect(refLines[1]).toContain('dataset');
    expect(refLines[2]).toContain('dataloader');
  });

  it('shows the wiring as ref pairs, handles included', () => {
    // Which handle an edge lands on is what the prose has to describe - "the
    // dataset output goes into the dataloader input" - and it is also the only
    // way to tell a trigger edge from a data edge by eye.
    const message = buildDecomposeUserMessage(CTX);

    expect(message).toContain('start.trigger -> dataset.__trigger');
    expect(message).toContain('dataset.dataset -> dataloader.dataset');
  });

  it('passes the audience on when there is one, and says so when there is not', () => {
    expect(buildDecomposeUserMessage(CTX)).toContain('first-year undergraduates');

    const anonymous = buildDecomposeUserMessage({ ...CTX, audience: undefined });
    expect(anonymous).not.toContain('first-year undergraduates');
    expect(anonymous).toMatch(/audience/i);
  });

  it('truncates a parameter that is really a document', () => {
    // A SequentialModel carries its whole inner network as one JSON string,
    // 1.5 KB of it in the MNIST fixture. Sent whole it crowds out the part of
    // the prompt that matters and invites the model to narrate internals the
    // student cannot see on the canvas; the node's presence and its shape is
    // what the lesson is about.
    const long = 'x'.repeat(4000);
    const message = buildDecomposeUserMessage({
      ...CTX,
      nodes: [{ ref: 'model', nodeType: 'SequentialModel', params: { layers: long } }],
    });

    expect(message).not.toContain(long);
    expect(message).toContain('truncated');
    expect(message.length).toBeLessThan(3000);
  });
});

describe('the decompose tool', () => {
  it('describes a step with exactly the fields the draft type has room for', () => {
    // Written out in full rather than probed field by field. The schema is the
    // one place the model's freedom is defined, and a field that quietly
    // appears in it - operations, an order, a node type - is a field the model
    // will fill in and something downstream will have to decide whether to
    // trust.
    const steps = (DECOMPOSE_TOOL.input_schema as Record<string, any>).properties.steps;

    expect(steps).toEqual({
      type: 'array',
      minItems: 3,
      maxItems: 12,
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', pattern: '^[a-z0-9][a-z0-9-]{0,47}$' },
          title: { type: 'string' },
          summary: { type: 'string' },
          body: { type: 'string' },
          refs: { type: 'array', items: { type: 'string' }, minItems: 1 },
          checkpoint: { type: 'string', enum: ['skip', 'validate', 'may-fail', 'run'] },
          mayFailBecause: { type: 'string' },
          expectedCanvas: { type: 'string' },
          terms: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                zh: { type: 'string' },
                en: { type: 'string' },
                gloss: { type: 'string' },
              },
              required: ['zh', 'en', 'gloss'],
              additionalProperties: false,
            },
          },
        },
        required: ['id', 'title', 'summary', 'body', 'refs', 'checkpoint', 'expectedCanvas', 'terms'],
        additionalProperties: false,
      },
    });
  });

  it('requires every top-level field LessonPlanDraft has no default for', () => {
    // LessonPlanDraft declares all eight as non-optional, so a schema that let
    // one be omitted would push the decision onto the parser, and the only
    // answer a parser can invent for a lesson title is a bad one.
    const schema = DECOMPOSE_TOOL.input_schema as Record<string, any>;

    expect(schema.required).toEqual([
      'title',
      'problemRestated',
      'audience',
      'estimatedMinutes',
      'prerequisites',
      'goals',
      'steps',
      'exercise',
    ]);
    expect(schema.additionalProperties).toBe(false);
    expect(Object.keys(schema.properties).sort()).toEqual([...schema.required].sort());
  });

  it('bounds the exercise at the two-to-four nodes the lesson type promises', () => {
    // types.ts says "2-4 nodes, in the order a student should restore them".
    // One gap is not an exercise and five is a rebuild.
    const exercise = (DECOMPOSE_TOOL.input_schema as Record<string, any>).properties.exercise;

    expect(exercise.properties.removeRefs).toEqual({
      type: 'array',
      items: { type: 'string' },
      minItems: 2,
      maxItems: 4,
    });
    expect(exercise.required).toEqual(['removeRefs', 'brief', 'hints', 'rationales']);
  });

  it('is named and described so the model knows it answers with a grouping', () => {
    expect(DECOMPOSE_TOOL.name).toBe('submit_lesson_plan');
    expect(DECOMPOSE_TOOL.description).toMatch(/group/i);
  });
});

const ISSUES: CheckIssue[] = [
  {
    code: 'prefix-closure',
    message: "Step 2 introduces 'optimizer' before 'sequentialmodel', which feeds it in step 3.",
    steps: [2],
    refs: ['sequentialmodel', 'optimizer'],
  },
  {
    code: 'prose-grounding',
    message: "Step 1 names 'DataLoader', which no step up to here puts on the canvas.",
    steps: [1],
    refs: ['dataloader'],
  },
];

describe('the repair message', () => {
  it('names the steps the repair moved and asks for those steps only', () => {
    // This is what makes the loop converge. Re-prompting the whole
    // decomposition invites the model to rewrite the parts that were already
    // right, which fails a different check and buys another round trip.
    const message = buildRepairMessage(ISSUES, [2, 3]);

    expect(message).toMatch(/steps? 2 and 3/i);
    expect(message).toMatch(/only/i);
    expect(message).toMatch(/unchanged|exactly as|verbatim|as you wrote/i);
  });

  it('quotes every issue, because each one names the node to act on', () => {
    const message = buildRepairMessage(ISSUES, [2]);

    for (const issue of ISSUES) expect(message).toContain(issue.message);
  });

  it('counts steps from zero, and says so, because the issues do', () => {
    // checks.ts writes "Step 2 ..." using the 0-based index of the steps
    // array. Prettifying to 1-based here would leave the model holding two
    // numbering schemes for the same step and no way to tell which is which.
    const message = buildRepairMessage(ISSUES, [2]);

    expect(message).toMatch(/count(ed|ing)? from (zero|0)/i);
  });

  it('does not claim anything moved when the repair changed nothing', () => {
    // A grouping can fail on prose alone. Announcing a membership change that
    // did not happen would have the model rewrite steps that were fine.
    const message = buildRepairMessage(ISSUES, []);

    expect(message).not.toMatch(/moved|now holds?/i);
    expect(message).toContain(ISSUES[0]!.message);
    expect(message).toMatch(/fix/i);
  });
});
