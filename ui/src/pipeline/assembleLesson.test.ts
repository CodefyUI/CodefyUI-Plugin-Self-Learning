import { describe, expect, it } from 'vitest';
import { assembleLesson } from './assembleLesson';
import graphJson from '../fixtures/mnist-cnn.graph.json';
import partitionJson from '../fixtures/mnist-cnn.partition.json';
import { compileLesson } from '../core/lesson/compile';
import type { LessonPlanDraft, StepVerification } from '../core/lesson/types';
import type { SerializedGraph } from '../sdk/types';

const GRAPH = graphJson as unknown as SerializedGraph;
const DRAFT = partitionJson as unknown as LessonPlanDraft;
const AT = new Date('2026-08-21T13:50:32Z');

const compiled = compileLesson({ graph: GRAPH, draft: DRAFT });

const ok = (): StepVerification => ({
  attemptedAt: AT.toISOString(),
  applied: { ok: 3, failed: [] },
  validate: { valid: true, errors: [] },
  outcome: 'ok',
});

function assemble(over: Partial<Parameters<typeof assembleLesson>[0]> = {}) {
  return assembleLesson({
    problem: '用 MNIST 訓練一個小型卷積網路',
    locale: 'zh-TW',
    graph: GRAPH,
    draft: DRAFT,
    compiled,
    report: compiled.steps.map(ok),
    images: new Map(compiled.steps.map((s) => [s.id, { width: 800, height: 400 }])),
    provenance: { provider: 'openai-codex', model: 'gpt-5.6-sol', toolRounds: 4, validateCalls: 6, runCalls: 2, repairs: 0 },
    at: AT,
    ...over,
  });
}

describe('assemble lesson', () => {
  it('gives the lesson an ASCII slug, because it names every file in the archive', () => {
    // The title is Chinese; a filename built from it would be rejected outright
    // by the archive writer and the download would fail with a browser-level
    // error mentioning nothing about lessons.
    const lesson = assemble();

    expect(lesson.id).toMatch(/^[a-z0-9][a-z0-9-]*$/);
  });

  it('keeps what the teacher typed, verbatim, alongside the restated version', () => {
    const lesson = assemble();

    expect(lesson.problem).toBe('用 MNIST 訓練一個小型卷積網路');
    expect(lesson.problemRestated).toBe(DRAFT.problemRestated);
  });

  it('collects every term in first-use order, deduped', () => {
    // Drives the annotation: a term gets its English the first time it appears
    // and plainly after that, so the order has to be the lesson's own order.
    const lesson = assemble();
    const names = lesson.glossary.map((t) => t.zh);

    expect(new Set(names).size).toBe(names.length);
    expect(names[0]).toBe('起點');
    expect(lesson.glossary[0]!.firstUsedIn).toBe('step-01-data');
  });

  it('attaches each step its verification and its picture', () => {
    const lesson = assemble();

    expect(lesson.steps[0]!.verification!.outcome).toBe('ok');
    expect(lesson.steps[0]!.screenshot!.asset).toBe('images/step-01.png');
    expect(lesson.steps[0]!.screenshot!.alt).toContain(lesson.steps[0]!.title);
  });

  it('leaves the screenshot off a step whose picture was never taken', () => {
    const lesson = assemble({ images: new Map() });

    expect(lesson.steps[0]!.screenshot).toBeUndefined();
  });

  it('cuts the exercise the draft asked for, and proves it can be put back', () => {
    const lesson = assemble();

    expect(lesson.exercise.removed.map((r) => r.ref)).toEqual(['dataloader', 'optimizer']);
    expect(lesson.exercise.starterGraph.nodes).toHaveLength(GRAPH.nodes.length - 2);
    expect(lesson.exercise.answerGraph.nodes).toHaveLength(GRAPH.nodes.length);
  });

  it('leaves no dangling edge in the starter graph', () => {
    // An edge pointing at a node that is gone is a corrupt file, not a gap.
    const lesson = assemble();
    const present = new Set(lesson.exercise.starterGraph.nodes.map((n) => n.id));

    for (const edge of lesson.exercise.starterGraph.edges) {
      expect(present.has(edge.source)).toBe(true);
      expect(present.has(edge.target)).toBe(true);
    }
  });

  it('never leaks an answer into the starter graph', () => {
    const lesson = assemble();
    const serialized = JSON.stringify(lesson.exercise.starterGraph);

    // batch_size lives only on the removed DataLoader.
    expect(serialized).not.toContain('batch_size');
  });

  it('records which model produced it, and against which catalog', () => {
    // A lesson only replays faithfully against a compatible node catalog, so
    // the provenance is what lets a future failure be explained rather than
    // just observed.
    const lesson = assemble();

    expect(lesson.provenance.llm.model).toBe('gpt-5.6-sol');
    expect(lesson.provenance.createdAt).toBe(AT.toISOString());
    expect(lesson.provenance.catalog.nodeCount).toBe(GRAPH.nodes.length);
  });

  it('refuses a compilation that did not survive its checks', () => {
    // Half a lesson is worse than none: it looks finished.
    const broken = compileLesson({
      graph: GRAPH,
      draft: { ...DRAFT, steps: DRAFT.steps.slice(0, 2) },
    });

    expect(() => assemble({ compiled: broken })).toThrow(/check/i);
  });
});
