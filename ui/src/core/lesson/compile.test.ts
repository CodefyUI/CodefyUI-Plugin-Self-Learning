import { describe, expect, it } from 'vitest';
import { compileLesson } from './compile';
import type { LessonPlanDraft, PlanDraftStep } from './types';
import type { SerializedGraph } from '../../sdk/types';

/** Start -> Dataset -> DataLoader, laid out left to right. */
const GRAPH: SerializedGraph = {
  nodes: [
    { id: 'n1', type: 'Start', position: { x: 0, y: 0 }, data: { params: {} } },
    { id: 'n2', type: 'Dataset', position: { x: 200, y: 0 }, data: { params: { name: 'MNIST' } } },
    { id: 'n3', type: 'DataLoader', position: { x: 400, y: 0 }, data: { params: { batch_size: 64 } } },
  ],
  edges: [
    { id: 'e1', source: 'n1', target: 'n2', sourceHandle: 'trigger', targetHandle: '__trigger' },
    { id: 'e2', source: 'n2', target: 'n3', sourceHandle: 'dataset', targetHandle: 'dataset' },
  ],
};

function step(over: Partial<PlanDraftStep> & { id: string; refs: string[] }): PlanDraftStep {
  return {
    title: over.id, summary: '', body: '', checkpoint: 'validate',
    expectedCanvas: '', terms: [], ...over,
  };
}

function draft(steps: PlanDraftStep[]): LessonPlanDraft {
  return {
    title: 'test', problemRestated: '', audience: '', estimatedMinutes: 10,
    prerequisites: [], goals: [], steps,
    exercise: { removeRefs: [], brief: '', hints: [], rationales: {} },
  };
}

describe('compile', () => {
  it('turns a grouping into steps whose operations build the graph in order', () => {
    const result = compileLesson({
      graph: GRAPH,
      draft: draft([
        step({ id: 'a', refs: ['start', 'dataset'] }),
        step({ id: 'b', refs: ['dataloader'] }),
      ]),
    });

    expect(result.issues).toEqual([]);
    expect(result.steps).toHaveLength(2);
    expect(result.steps[0]!.introduces).toEqual(['start', 'dataset']);
    // The edge into DataLoader belongs to the step that completes it.
    expect(result.steps[1]!.ops.filter((o) => o.op === 'connect')).toHaveLength(1);
  });

  it('numbers steps from one, so an index in a report matches what a reader counts', () => {
    const result = compileLesson({
      graph: GRAPH,
      draft: draft([step({ id: 'a', refs: ['start', 'dataset', 'dataloader'] })]),
    });

    expect(result.steps[0]!.index).toBe(1);
  });

  it('expands a run checkpoint into real run settings', () => {
    // The draft only says "this one should actually run"; the device, the seed
    // and the time budget are the plugin's business, not the model's.
    const result = compileLesson(
      {
        graph: GRAPH,
        draft: draft([step({ id: 'a', refs: ['start', 'dataset', 'dataloader'], checkpoint: 'run' })]),
      },
      { runOptions: { device: 'cpu', seed: 7 }, runTimeoutMs: 90_000 },
    );

    expect(result.steps[0]!.checkpoint).toEqual({
      kind: 'run',
      options: { device: 'cpu', seed: 7 },
      timeoutMs: 90_000,
    });
  });

  it('carries the reason a may-fail step is allowed to fail', () => {
    const result = compileLesson({
      graph: GRAPH,
      draft: draft([
        step({
          id: 'a', refs: ['start', 'dataset', 'dataloader'],
          checkpoint: 'may-fail', mayFailBecause: 'nothing consumes the batches yet',
        }),
      ]),
    });

    expect(result.steps[0]!.checkpoint).toEqual({
      kind: 'may-fail',
      because: 'nothing consumes the batches yet',
    });
  });

  it('reports a grouping that misses a node instead of silently dropping it', () => {
    // Returning issues rather than throwing is what lets the caller feed them
    // straight back to the model as a repair turn.
    const result = compileLesson({
      graph: GRAPH,
      draft: draft([step({ id: 'a', refs: ['start', 'dataset'] })]),
    });

    expect(result.steps).toEqual([]);
    expect(result.issues.map((i) => i.code)).toContain('partition');
    expect(result.issues.some((i) => i.refs.includes('dataloader'))).toBe(true);
  });

  it('reports a step that introduces a node before the node it reads from', () => {
    const result = compileLesson({
      graph: GRAPH,
      draft: draft([
        step({ id: 'a', refs: ['dataloader'] }),
        step({ id: 'b', refs: ['start', 'dataset'] }),
      ]),
    });

    expect(result.issues.map((i) => i.code)).toContain('prefix-closure');
  });

  it('exposes the refs and the canonical order it worked from', () => {
    // The caller needs both: refs to read the answer key, and the order to
    // explain a repair to whoever has to act on it.
    const result = compileLesson({
      graph: GRAPH,
      draft: draft([step({ id: 'a', refs: ['start', 'dataset', 'dataloader'] })]),
    });

    expect(result.refs.byNodeId).toEqual({ n1: 'start', n2: 'dataset', n3: 'dataloader' });
    expect(result.order.order).toEqual(['n1', 'n2', 'n3']);
  });

  it('keeps the prose and the title the model wrote', () => {
    const result = compileLesson({
      graph: GRAPH,
      draft: draft([
        step({
          id: 'a', refs: ['start', 'dataset', 'dataloader'],
          title: '先有資料', summary: '一句話', body: '正文', expectedCanvas: '三格',
        }),
      ]),
    });

    const compiled = result.steps[0]!;
    expect(compiled.title).toBe('先有資料');
    expect(compiled.body).toBe('正文');
    expect(compiled.expected.canvas).toBe('三格');
  });
});
