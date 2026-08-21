import { describe, expect, it, vi } from 'vitest';
import { captureSteps, UnboundRefError, type CaptureStepSpec } from './capturePhase';
import type { Hidden, StepImage } from '../host/capture';
import type { SerializedGraph } from '../sdk/types';

/** Three nodes in a chain, as they exist on the canvas after a replay. */
const GRAPH: SerializedGraph = {
  nodes: [
    { id: 'r1', type: 'Start', position: { x: 0, y: 0 }, data: { params: {} } },
    { id: 'r2', type: 'Dataset', position: { x: 200, y: 0 }, data: { params: {} } },
    { id: 'r3', type: 'DataLoader', position: { x: 400, y: 0 }, data: { params: {} } },
  ],
  edges: [
    { id: 'e1', source: 'r1', target: 'r2', sourceHandle: 'trigger', targetHandle: '__trigger' },
    { id: 'e2', source: 'r2', target: 'r3', sourceHandle: 'dataset', targetHandle: 'dataset' },
  ],
};

const BINDINGS = new Map([['start', 'r1'], ['dataset', 'r2'], ['dataloader', 'r3']]);

const STEPS: CaptureStepSpec[] = [
  { id: 'a', introduces: ['start'] },
  { id: 'b', introduces: ['dataset'] },
  { id: 'c', introduces: ['dataloader'] },
];

function fakeCapture(behaviour: Partial<{ capture: () => Promise<StepImage> }> = {}) {
  const masks: Hidden[] = [];
  const prepared: number[] = [];
  let released = 0;
  const port = {
    prepare: vi.fn(async (n: number) => { prepared.push(n); }),
    capture: vi.fn(async (hidden: Hidden) => {
      masks.push({ nodes: [...hidden.nodes], edges: [...hidden.edges] });
      if (behaviour.capture) return behaviour.capture();
      return { bytes: new Uint8Array([1, 2, 3]), width: 100, height: 50 };
    }),
    release: vi.fn(() => { released += 1; }),
  };
  return { port, masks, prepared, released: () => released };
}

describe('capture phase', () => {
  it('fits the whole graph once, before any picture is taken', async () => {
    const cap = fakeCapture();

    await captureSteps(STEPS, { capture: cap.port, graph: GRAPH, bindings: BINDINGS });

    expect(cap.prepared).toEqual([3]);
    expect(cap.port.prepare).toHaveBeenCalledTimes(1);
  });

  it('hides everything a step has not introduced yet', async () => {
    const cap = fakeCapture();

    await captureSteps(STEPS, { capture: cap.port, graph: GRAPH, bindings: BINDINGS });

    expect(cap.masks[0]!.nodes).toEqual(['r2', 'r3']);
    expect(cap.masks[1]!.nodes).toEqual(['r3']);
    expect(cap.masks[2]!.nodes).toEqual([]);
  });

  it('hides an edge for as long as either of its ends is hidden', async () => {
    const cap = fakeCapture();

    await captureSteps(STEPS, { capture: cap.port, graph: GRAPH, bindings: BINDINGS });

    expect(cap.masks[0]!.edges).toEqual(['e1', 'e2']);
    expect(cap.masks[1]!.edges).toEqual(['e2']);
    expect(cap.masks[2]!.edges).toEqual([]);
  });

  it('returns one image per step, keyed by step id', async () => {
    const cap = fakeCapture();

    const images = await captureSteps(STEPS, { capture: cap.port, graph: GRAPH, bindings: BINDINGS });

    expect([...images.keys()]).toEqual(['a', 'b', 'c']);
    expect(images.get('a')!.width).toBe(100);
  });

  it('refuses a ref the replay never bound, instead of quietly leaving it visible', async () => {
    // An unbound ref would be masked in no step, so the node would appear in
    // every picture including the first - a lesson whose step 1 already shows
    // the finished graph, with nothing to say it went wrong.
    const cap = fakeCapture();

    await expect(
      captureSteps([{ id: 'a', introduces: ['ghost'] }], {
        capture: cap.port, graph: GRAPH, bindings: BINDINGS,
      }),
    ).rejects.toBeInstanceOf(UnboundRefError);
    expect(cap.port.capture).not.toHaveBeenCalled();
  });

  it('takes the mask off even when a capture fails', async () => {
    // A stylesheet left behind hides nodes on the user's live canvas, which
    // looks exactly like the plugin having deleted their work.
    const cap = fakeCapture({ capture: async () => { throw new Error('canvas is busy'); } });

    await expect(
      captureSteps(STEPS, { capture: cap.port, graph: GRAPH, bindings: BINDINGS }),
    ).rejects.toThrow('canvas is busy');
    expect(cap.released()).toBe(1);
  });

  it('stops between steps when the caller aborts', async () => {
    const cap = fakeCapture();
    const controller = new AbortController();

    const images = await captureSteps(STEPS, {
      capture: cap.port, graph: GRAPH, bindings: BINDINGS,
      signal: controller.signal,
      onProgress: () => controller.abort(),
    });

    expect(images.size).toBe(1);
  });

  it('reports progress per step', async () => {
    const cap = fakeCapture();
    const seen: string[] = [];

    await captureSteps(STEPS, {
      capture: cap.port, graph: GRAPH, bindings: BINDINGS,
      onProgress: (id) => seen.push(id),
    });

    expect(seen).toEqual(['a', 'b', 'c']);
  });
});
