import { describe, expect, it } from 'vitest';
import { canonicalOrder } from './order';
import type { SerializedGraph } from '../../sdk/types';

function node(id: string, type: string, x: number, y: number) {
  return { id, type, position: { x, y }, data: { params: {} } };
}
function edge(id: string, source: string, target: string, sourceHandle = 'out') {
  return { id, source, target, sourceHandle, targetHandle: 'in' };
}
function graph(
  nodes: SerializedGraph['nodes'],
  edges: SerializedGraph['edges'],
): SerializedGraph {
  return { nodes, edges };
}

describe('canonical order', () => {
  it('follows the layout left to right, because x is the dagre rank', () => {
    const g = graph(
      [node('c', 'C', 400, 0), node('a', 'A', 0, 0), node('b', 'B', 200, 0)],
      [edge('e1', 'a', 'b'), edge('e2', 'b', 'c')],
    );

    expect(canonicalOrder(g).order).toEqual(['a', 'b', 'c']);
  });

  it('breaks a tie on x by y, then by id, so the answer never depends on object order', () => {
    const g = graph(
      [
        node('low', 'A', 100, 300),
        node('zzz', 'A', 100, 100),
        node('aaa', 'A', 100, 100),
      ],
      [],
    );

    expect(canonicalOrder(g).order).toEqual(['aaa', 'zzz', 'low']);
  });

  it('accepts the layout order when every edge already points forwards', () => {
    const g = graph(
      [node('a', 'A', 0, 0), node('b', 'B', 200, 0)],
      [edge('e1', 'a', 'b')],
    );

    expect(canonicalOrder(g).usedFallback).toBe(false);
  });

  it('falls back to a real topological sort when the layout disagrees with the wiring', () => {
    // A hand-dragged node can sit to the LEFT of something it consumes. The
    // layout is a hint, not the truth; the wiring is the truth, because a
    // lesson that introduces a node before the thing it reads from cannot be
    // followed along on the canvas.
    const g = graph(
      [node('consumer', 'C', 0, 0), node('producer', 'P', 400, 0)],
      [edge('e1', 'producer', 'consumer')],
    );

    const result = canonicalOrder(g);

    expect(result.usedFallback).toBe(true);
    expect(result.order).toEqual(['producer', 'consumer']);
  });

  it('keeps the fallback deterministic by always taking the leftmost ready node', () => {
    const g = graph(
      [
        node('root', 'R', 900, 0),
        node('left', 'L', 100, 0),
        node('right', 'R2', 300, 0),
      ],
      [edge('e1', 'root', 'left'), edge('e2', 'root', 'right')],
    );

    const first = canonicalOrder(g).order;
    const again = canonicalOrder(graph([...g.nodes].reverse(), [...g.edges].reverse())).order;

    expect(first).toEqual(['root', 'left', 'right']);
    expect(again).toEqual(first);
  });

  it('orders a trigger edge like any other dependency, so Start comes first', () => {
    const g = graph(
      [node('work', 'W', 0, 0), node('start', 'Start', 500, 0)],
      [edge('e1', 'start', 'work', 'trigger')],
    );

    expect(canonicalOrder(g).order).toEqual(['start', 'work']);
  });

  it('reports a cycle instead of looping or silently dropping nodes', () => {
    // The editor's own validator rejects cycles, so reaching this means an
    // invariant broke upstream. Returning every node anyway keeps the caller
    // able to render SOMETHING and report the real problem.
    const g = graph(
      [node('a', 'A', 0, 0), node('b', 'B', 200, 0)],
      [edge('e1', 'a', 'b'), edge('e2', 'b', 'a')],
    );

    const result = canonicalOrder(g);

    expect(result.cycle).toBeDefined();
    expect(result.order.slice().sort()).toEqual(['a', 'b']);
  });

  it('handles an empty graph', () => {
    expect(canonicalOrder(graph([], [])).order).toEqual([]);
  });
});
