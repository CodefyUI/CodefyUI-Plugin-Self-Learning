import { describe, expect, it } from 'vitest';
import { createOscillationDetector, structuralHash } from './oscillation';
import type { SerializedGraph } from '../../sdk/types';

/**
 * Build a graph from a compact description, minting ids from a prefix.
 *
 * The prefix is the whole point: every test here is about two graphs that are
 * the same shape and share not one node id, which is exactly what the canvas
 * produces when the model removes a node and adds it back.
 */
function graph(
  prefix: string,
  nodes: string[],
  edges: [number, string, number, string][] = [],
): SerializedGraph {
  return {
    nodes: nodes.map((type, i) => ({
      id: `${prefix}-${i}`,
      type,
      position: { x: i * 10, y: 0 },
      data: { params: {} },
    })),
    edges: edges.map(([from, sourceHandle, to, targetHandle], i) => ({
      id: `${prefix}-e${i}`,
      source: `${prefix}-${from}`,
      target: `${prefix}-${to}`,
      sourceHandle,
      targetHandle,
    })),
  };
}

describe('structuralHash', () => {
  it('is the same for a graph rebuilt from scratch under fresh ids', () => {
    // Node ids come from crypto.randomUUID() and change on every add, so a
    // hash that saw them would never repeat and the detector built on it would
    // never fire — which is the entire failure this exists to prevent.
    const first = graph('a', ['Start', 'Conv2d'], [[0, 'trigger', 1, '__trigger']]);
    const second = graph('b', ['Start', 'Conv2d'], [[0, 'trigger', 1, '__trigger']]);

    expect(structuralHash(second)).toBe(structuralHash(first));
  });

  it('separates graphs that really do differ', () => {
    const base = graph('a', ['Start', 'Conv2d'], [[0, 'trigger', 1, '__trigger']]);

    // One more node.
    expect(structuralHash(graph('b', ['Start', 'Conv2d', 'ReLU'])))
      .not.toBe(structuralHash(base));
    // Same nodes, no wire.
    expect(structuralHash(graph('b', ['Start', 'Conv2d'])))
      .not.toBe(structuralHash(base));
    // Same nodes, same wire, different port at the far end.
    expect(structuralHash(graph('b', ['Start', 'Conv2d'], [[0, 'trigger', 1, 'tensor']])))
      .not.toBe(structuralHash(base));
    // Two of a type is not the same as one of it.
    expect(structuralHash(graph('b', ['Start', 'Conv2d', 'Conv2d'])))
      .not.toBe(structuralHash(graph('c', ['Start', 'Conv2d'])));
  });

  it('ignores where the nodes sit and what order the arrays are in', () => {
    // The plugin owns geometry, and a node removed from the middle of the
    // array shifts everything after it. Neither is a change of shape, and
    // treating either as one would make the detector fire on progress.
    const forwards = graph('a', ['Start', 'Conv2d'], [[0, 'trigger', 1, '__trigger']]);
    const backwards: SerializedGraph = {
      nodes: [...forwards.nodes].reverse().map((node) => ({
        ...node,
        position: { x: 999, y: -40 },
      })),
      edges: forwards.edges,
    };

    expect(structuralHash(backwards)).toBe(structuralHash(forwards));
  });
});

describe('createOscillationDetector', () => {
  const EMPTY = graph('a', []);
  const ONE = graph('a', ['Start']);
  const TWO = graph('a', ['Start', 'Conv2d']);

  it('calls a state it has not seen new', () => {
    const detector = createOscillationDetector();

    expect(detector.observe(EMPTY)).toBe('new');
    expect(detector.observe(ONE)).toBe('new');
    expect(detector.observe(TWO)).toBe('new');
    expect(detector.repeats()).toBe(0);
  });

  it('reports a return to an earlier state as a repeat', () => {
    // Add a node, take it off again, put it back: three batches spent, and the
    // canvas is where it started. This is the loop the whole file is for.
    const detector = createOscillationDetector();
    detector.observe(ONE);
    detector.observe(TWO);

    expect(detector.observe(ONE)).toBe('repeat');
    expect(detector.repeats()).toBe(1);
  });

  it('sees through fresh node ids, which is the only way it ever fires', () => {
    const detector = createOscillationDetector();
    detector.observe(graph('first', ['Start', 'Conv2d']));
    detector.observe(graph('second', ['Start']));

    // Same shape as the first observation, not one id in common with it.
    expect(detector.observe(graph('third', ['Start', 'Conv2d']))).toBe('repeat');
  });

  it('counts every repeat, because the response escalates with the count', () => {
    const detector = createOscillationDetector();
    detector.observe(ONE);
    detector.observe(TWO);
    detector.observe(ONE);
    detector.observe(TWO);
    detector.observe(ONE);

    expect(detector.repeats()).toBe(3);
  });

  it('forgets past the window, so a long build is not accused of looping', () => {
    // Coming back to the same shape twenty batches later is a plausible
    // rebuild, not a loop. Only a recent return means the model is stuck.
    const detector = createOscillationDetector(2);
    detector.observe(ONE);
    detector.observe(TWO);
    detector.observe(graph('a', ['Start', 'Conv2d', 'ReLU']));

    expect(detector.observe(ONE)).toBe('new');
  });

  it('treats a batch that changed nothing as a repeat', () => {
    // A no-op batch is the tightest loop available: the model is applying ops
    // that all fail, and nothing about the canvas is moving.
    const detector = createOscillationDetector();
    detector.observe(TWO);

    expect(detector.observe(TWO)).toBe('repeat');
  });
});
