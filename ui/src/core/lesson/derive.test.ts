import { describe, expect, it } from 'vitest';
import type { SerializedGraph } from '../../sdk/types';
import type { DeriveInput } from './derive';
import { DeriveError, opsForPartition } from './derive';

/**
 * One hand-built fixture, cloned and tweaked per test.
 *
 * A three-node chain is the smallest graph that can still show the property
 * that matters: an edge whose two endpoints land in different groups has to
 * wait for the later of the two, while an edge inside a group does not.
 */
function chainGraph(): SerializedGraph {
  return {
    nodes: [
      { id: 'n1', type: 'TensorInput', position: { x: 0, y: 0 }, data: { params: { shape: '1,3' } } },
      { id: 'n2', type: 'Linear', position: { x: 220, y: 40 }, data: { params: { out_features: 10 } } },
      { id: 'n3', type: 'Print', position: { x: 440, y: 80 }, data: { params: { label: 'out' } } },
    ],
    edges: [
      { id: 'e1', source: 'n1', target: 'n2', sourceHandle: 'tensor', targetHandle: 'input' },
      { id: 'e2', source: 'n2', target: 'n3', sourceHandle: 'output', targetHandle: 'value' },
    ],
  };
}

const CHAIN_REFS = { input: 'n1', linear: 'n2', print: 'n3' };

/** Every rejection test wants the list, not the first line of the message. */
function problemsFrom(input: DeriveInput): string[] {
  try {
    opsForPartition(input);
  } catch (err) {
    if (err instanceof DeriveError) return err.problems;
    throw err;
  }
  throw new Error('expected opsForPartition to reject this grouping');
}

describe('opsForPartition', () => {
  it('adds each group in order and defers a crossing edge to the later group', () => {
    const steps = opsForPartition({
      graph: chainGraph(),
      byRef: CHAIN_REFS,
      groups: [{ refs: ['input', 'linear'] }, { refs: ['print'] }],
    });

    expect(steps).toHaveLength(2);
    expect(steps[0]!.ops).toEqual([
      { op: 'add_node', ref: 'input', node_type: 'TensorInput', position: { x: 0, y: 0 }, params: { shape: '1,3' } },
      { op: 'add_node', ref: 'linear', node_type: 'Linear', position: { x: 220, y: 40 }, params: { out_features: 10 } },
      { op: 'connect', source: 'input', source_handle: 'tensor', target: 'linear', target_handle: 'input' },
    ]);
    expect(steps[0]!.introduces).toEqual(['input', 'linear']);
    expect(steps[1]!.ops).toEqual([
      { op: 'add_node', ref: 'print', node_type: 'Print', position: { x: 440, y: 80 }, params: { label: 'out' } },
      { op: 'connect', source: 'linear', source_handle: 'output', target: 'print', target_handle: 'value' },
    ]);
    expect(steps[1]!.introduces).toEqual(['print']);
  });

  it('gives every add_node the node position frozen in the graph', () => {
    const graph = chainGraph();
    graph.nodes[0]!.position = { x: -40.5, y: 12 };
    graph.nodes[2]!.position = { x: 900, y: -300 };

    const steps = opsForPartition({
      graph,
      byRef: CHAIN_REFS,
      groups: [{ refs: ['input'] }, { refs: ['linear', 'print'] }],
    });

    const adds = steps.flatMap((s) => s.ops).filter((o) => o.op === 'add_node');
    expect(adds.map((o) => o.position)).toEqual([
      { x: -40.5, y: 12 },
      { x: 220, y: 40 },
      { x: 900, y: -300 },
    ]);
    // The op has to own its position. A lesson outlives the graph object it was
    // derived from, and an alias would let later edits rewrite frozen history.
    expect(adds[0]!.position).not.toBe(graph.nodes[0]!.position);
  });

  it('emits an edge in its own group when both endpoints are introduced there', () => {
    const graph = chainGraph();
    // Reversed against the node order on purpose: the emitted order has to come
    // from the graph's own edge list, not from a re-derived traversal.
    graph.edges = [graph.edges[1]!, graph.edges[0]!];

    const steps = opsForPartition({
      graph,
      byRef: CHAIN_REFS,
      groups: [{ refs: ['input', 'linear', 'print'] }],
    });

    expect(steps).toHaveLength(1);
    expect(steps[0]!.ops.filter((o) => o.op === 'connect')).toEqual([
      { op: 'connect', source: 'linear', source_handle: 'output', target: 'print', target_handle: 'value' },
      { op: 'connect', source: 'input', source_handle: 'tensor', target: 'linear', target_handle: 'input' },
    ]);
  });

  it('normalizes a trigger edge to the handles the host reducer expects', () => {
    const graph = chainGraph();
    graph.nodes.unshift({ id: 'n0', type: 'Start', position: { x: -220, y: 0 }, data: { params: {} } });
    // A trigger edge is recognized by its source handle. The target handle is
    // the host's own invention and is not guaranteed to survive serialization,
    // so it is re-stated rather than copied.
    graph.edges.unshift({ id: 'e0', source: 'n0', target: 'n1', sourceHandle: 'trigger', targetHandle: '' });

    const steps = opsForPartition({
      graph,
      byRef: { ...CHAIN_REFS, start: 'n0' },
      groups: [{ refs: ['start', 'input', 'linear', 'print'] }],
    });

    expect(steps[0]!.ops).toContainEqual({
      op: 'connect',
      source: 'start',
      source_handle: 'trigger',
      target: 'input',
      target_handle: '__trigger',
    });
  });

  it('holds a deferred parameter back from add_node and reveals it in its group', () => {
    const graph = chainGraph();
    graph.nodes[1]!.data.params = { out_features: 10, bias: true };

    const steps = opsForPartition({
      graph,
      byRef: CHAIN_REFS,
      groups: [
        { refs: ['input', 'linear'] },
        { refs: ['print'], setParams: [{ ref: 'linear', keys: ['out_features'] }] },
      ],
    });

    expect(steps[0]!.ops[1]).toEqual({
      op: 'add_node',
      ref: 'linear',
      node_type: 'Linear',
      position: { x: 220, y: 40 },
      params: { bias: true },
    });
    expect(steps[0]!.reveals).toEqual([]);
    expect(steps[1]!.ops).toEqual([
      { op: 'add_node', ref: 'print', node_type: 'Print', position: { x: 440, y: 80 }, params: { label: 'out' } },
      { op: 'set_params', node_id: 'linear', params: { out_features: 10 } },
      { op: 'connect', source: 'linear', source_handle: 'output', target: 'print', target_handle: 'value' },
    ]);
    expect(steps[1]!.reveals).toEqual(['linear']);
    expect(steps[1]!.introduces).toEqual(['print']);
  });

  it('omits params entirely, rather than sending an empty object', () => {
    const graph = chainGraph();
    graph.nodes[0]!.data.params = {};

    const steps = opsForPartition({
      graph,
      byRef: CHAIN_REFS,
      groups: [
        { refs: ['input', 'linear', 'print'], setParams: [{ ref: 'print', keys: ['label'] }] },
      ],
    });

    // toEqual would accept `params: undefined`, so the key itself is inspected.
    const [addInput, , addPrint] = steps[0]!.ops;
    expect(Object.keys(addInput!)).not.toContain('params');
    expect(Object.keys(addPrint!)).not.toContain('params');
    expect(addInput).toEqual({
      op: 'add_node',
      ref: 'input',
      node_type: 'TensorInput',
      position: { x: 0, y: 0 },
    });
  });

  it('reveals a same-group deferral after the add_node that declared its ref', () => {
    const steps = opsForPartition({
      graph: chainGraph(),
      byRef: CHAIN_REFS,
      groups: [
        { refs: ['input'] },
        { refs: ['linear', 'print'], setParams: [{ ref: 'linear', keys: ['out_features'] }] },
      ],
    });

    expect(steps[1]!.ops).toEqual([
      { op: 'add_node', ref: 'linear', node_type: 'Linear', position: { x: 220, y: 40 } },
      { op: 'add_node', ref: 'print', node_type: 'Print', position: { x: 440, y: 80 }, params: { label: 'out' } },
      { op: 'set_params', node_id: 'linear', params: { out_features: 10 } },
      { op: 'connect', source: 'input', source_handle: 'tensor', target: 'linear', target_handle: 'input' },
      { op: 'connect', source: 'linear', source_handle: 'output', target: 'print', target_handle: 'value' },
    ]);
    expect(steps[1]!.reveals).toEqual(['linear']);
  });

  it('only ever builds forward: no removal, no clear, no auto layout', () => {
    const steps = opsForPartition({
      graph: chainGraph(),
      byRef: CHAIN_REFS,
      groups: [
        { refs: ['input'] },
        { refs: ['linear'], setParams: [{ ref: 'linear', keys: ['out_features'] }] },
        { refs: ['print'] },
      ],
    });

    const kinds = new Set(steps.flatMap((s) => s.ops).map((o) => o.op));
    expect([...kinds].sort()).toEqual(['add_node', 'connect', 'set_params']);
  });
});
describe('opsForPartition rejects a grouping it cannot derive from', () => {
  it('refuses a node that no group introduces, and names it', () => {
    const problems = problemsFrom({
      graph: chainGraph(),
      byRef: CHAIN_REFS,
      groups: [{ refs: ['input', 'linear'] }],
    });

    expect(problems).toEqual([expect.stringContaining("'n3'")]);
  });

  it('refuses a node two groups both introduce, and names it', () => {
    const problems = problemsFrom({
      graph: chainGraph(),
      byRef: CHAIN_REFS,
      groups: [{ refs: ['input', 'linear'] }, { refs: ['linear', 'print'] }],
    });

    expect(problems).toEqual([expect.stringContaining("'n2'")]);
  });

  it('refuses a ref nothing in the graph answers to, and names it', () => {
    const problems = problemsFrom({
      graph: chainGraph(),
      byRef: CHAIN_REFS,
      groups: [{ refs: ['input', 'linear', 'print', 'ghost'] }],
    });

    expect(problems).toEqual([expect.stringContaining("'ghost'")]);
  });

  it('refuses a deferred key the node does not have, and names the key', () => {
    const problems = problemsFrom({
      graph: chainGraph(),
      byRef: CHAIN_REFS,
      groups: [
        {
          refs: ['input', 'linear', 'print'],
          setParams: [{ ref: 'linear', keys: ['momentum'] }],
        },
      ],
    });

    expect(problems).toEqual([expect.stringContaining("'momentum'")]);
    expect(problems[0]).toContain("'linear'");
  });

  it('refuses a parameter deferred to a group that runs before the node exists', () => {
    const problems = problemsFrom({
      graph: chainGraph(),
      byRef: CHAIN_REFS,
      groups: [
        { refs: ['input'], setParams: [{ ref: 'linear', keys: ['out_features'] }] },
        { refs: ['linear', 'print'] },
      ],
    });

    expect(problems).toEqual([expect.stringContaining("'linear'")]);
    expect(problems[0]).toContain("'out_features'");
  });

  it('reports every problem in one throw, not just the first', () => {
    const input: DeriveInput = {
      graph: chainGraph(),
      byRef: { ...CHAIN_REFS, dangling: 'n9' },
      groups: [
        { refs: ['input', 'linear', 'ghost'] },
        { refs: ['linear', 'dangling'], setParams: [{ ref: 'input', keys: ['nope'] }] },
      ],
    };

    expect(() => opsForPartition(input)).toThrow(DeriveError);
    const problems = problemsFrom(input);
    expect(problems).toEqual(
      expect.arrayContaining([
        expect.stringContaining("'ghost'"),
        expect.stringContaining("'n9'"),
        expect.stringContaining("'n2'"),
        expect.stringContaining("'n3'"),
        expect.stringContaining("'nope'"),
      ]),
    );
    expect(problems).toHaveLength(5);

    // The list is what goes back to the model; the message is what a human sees
    // in a log, so it has to carry the same content.
    let message = '';
    try {
      opsForPartition(input);
    } catch (err) {
      message = (err as Error).message;
    }
    for (const problem of problems) expect(message).toContain(problem);
  });

  it('refuses an edge that reaches a node the graph does not have, and names it', () => {
    const graph = chainGraph();
    graph.edges.push({ id: 'e3', source: 'n2', target: 'n9', sourceHandle: 'output', targetHandle: 'value' });

    const problems = problemsFrom({
      graph,
      byRef: CHAIN_REFS,
      groups: [{ refs: ['input', 'linear', 'print'] }],
    });

    expect(problems).toEqual([expect.stringContaining("'n9'")]);
  });

  it('names an unknown ref once, however many places it is used in', () => {
    const problems = problemsFrom({
      graph: chainGraph(),
      byRef: CHAIN_REFS,
      groups: [
        { refs: ['input', 'linear', 'print', 'ghost'], setParams: [{ ref: 'ghost', keys: ['x'] }] },
      ],
    });

    expect(problems).toEqual([expect.stringContaining("'ghost'")]);
  });
});

describe('opsForPartition is a pure derivation', () => {
  it('derives deeply equal steps from equal inputs, and leaves the graph alone', () => {
    const build = (): DeriveInput => ({
      graph: chainGraph(),
      byRef: { ...CHAIN_REFS },
      groups: [
        { refs: ['input', 'linear'] },
        { refs: ['print'], setParams: [{ ref: 'linear', keys: ['out_features'] }] },
      ],
    });

    expect(opsForPartition(build())).toEqual(opsForPartition(build()));

    // The same graph object goes on to drive the replay pass and the exercise,
    // so deriving must read it and never write to it.
    const graph = chainGraph();
    const before = JSON.stringify(graph);
    opsForPartition({ graph, byRef: CHAIN_REFS, groups: [{ refs: ['input', 'linear', 'print'] }] });
    expect(JSON.stringify(graph)).toEqual(before);
  });
});
