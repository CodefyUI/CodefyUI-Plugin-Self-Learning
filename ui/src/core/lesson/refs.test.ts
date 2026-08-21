import { describe, expect, it } from 'vitest';
import type {
  ApplyResult,
  GraphOp,
  SerializedGraph,
  SerializedGraphNode,
} from '../../sdk/types';
import type { RefBindings } from './refs';
import { absorbRefs, planRefs, rewriteOps } from './refs';

/**
 * A ref ends up in three places at once — the ops, the teaching prose, and the
 * answer key — so it has to survive being read aloud as well as being parsed.
 * That is what this pattern is checking: not merely "no spaces", but "could be
 * a variable name in the Python this lesson is teaching".
 */
const SAFE_IDENTIFIER = /^[a-z][a-z0-9_]*$/;

/** A graph with just enough shape for ref planning: ids and types. */
function graphOf(...nodes: [id: string, type: string][]): SerializedGraph {
  return {
    nodes: nodes.map(([id, type]): SerializedGraphNode => ({
      id,
      type,
      position: { x: 0, y: 0 },
      data: { params: {} },
    })),
    edges: [],
  };
}

describe('planRefs', () => {
  it('derives a ref from the node type that is a safe identifier', () => {
    const table = planRefs(graphOf(['n-1', 'Conv2d']));

    expect(table.byNodeId['n-1']).toBe('conv2d');
    expect(table.byRef['conv2d']).toBe('n-1');
    expect(table.byNodeId['n-1']).toMatch(SAFE_IDENTIFIER);
  });

  it('turns a plugin-namespaced node type into a safe identifier', () => {
    const table = planRefs(graphOf(['n-1', 'foundations:Edu-KNN']));

    expect(table.byNodeId['n-1']).toBe('edu_knn');
    expect(table.byNodeId['n-1']).toMatch(SAFE_IDENTIFIER);
  });

  it('suffixes repeated node types and keeps the two maps exact inverses', () => {
    const table = planRefs(
      graphOf(['a', 'Conv2d'], ['b', 'ReLU'], ['c', 'Conv2d'], ['d', 'Conv2d']),
    );

    expect(table.byNodeId).toEqual({
      a: 'conv2d',
      b: 'relu',
      c: 'conv2d_2',
      d: 'conv2d_3',
    });
    for (const [nodeId, ref] of Object.entries(table.byNodeId)) {
      expect(table.byRef[ref]).toBe(nodeId);
    }
    expect(Object.keys(table.byRef)).toHaveLength(Object.keys(table.byNodeId).length);
  });

  it('still produces an identifier when the node type cannot be one', () => {
    const table = planRefs(graphOf(['a', '3DConv'], ['b', '!!!']));

    expect(table.byNodeId['a']).toMatch(SAFE_IDENTIFIER);
    expect(table.byNodeId['b']).toMatch(SAFE_IDENTIFIER);
  });
});

describe('rewriteOps', () => {
  it('passes through a ref the batch itself introduces', () => {
    const ops: GraphOp[] = [
      { op: 'add_node', node_type: 'Conv2d', ref: 'conv2d' },
      { op: 'add_node', node_type: 'ReLU', ref: 'relu' },
      {
        op: 'connect',
        source: 'conv2d',
        source_handle: 'output',
        target: 'relu',
        target_handle: 'input',
      },
    ];

    // The reducer builds its own ref table as it walks a batch, so a ref that
    // is born in this batch is already resolvable by the time the connect
    // runs. Substituting here would be wrong twice over: we have no id to
    // substitute, and the reducer needs the ref spelled as the add_node spelt
    // it.
    expect(rewriteOps(ops, new Map<string, string>())).toEqual(ops);
  });

  it('substitutes a ref an earlier batch introduced with its real id', () => {
    const bindings: RefBindings = new Map([['conv2d', 'id-conv-9f3']]);
    const ops: GraphOp[] = [
      { op: 'add_node', node_type: 'ReLU', ref: 'relu' },
      {
        op: 'connect',
        source: 'conv2d',
        source_handle: 'output',
        target: 'relu',
        target_handle: 'input',
      },
    ];

    expect(rewriteOps(ops, bindings)[1]).toEqual({
      op: 'connect',
      source: 'id-conv-9f3',
      source_handle: 'output',
      target: 'relu',
      target_handle: 'input',
    });
  });

  it('substitutes in every field that names a node, not only connect', () => {
    const bindings: RefBindings = new Map([
      ['conv2d', 'id-conv'],
      ['relu', 'id-relu'],
    ]);
    const ops: GraphOp[] = [
      { op: 'set_params', node_id: 'conv2d', params: { out_channels: 16 } },
      { op: 'remove_edge', source: 'conv2d', target: 'relu' },
      { op: 'remove_node', node_id: 'relu' },
    ];

    expect(rewriteOps(ops, bindings)).toEqual([
      { op: 'set_params', node_id: 'id-conv', params: { out_channels: 16 } },
      { op: 'remove_edge', source: 'id-conv', target: 'id-relu' },
      { op: 'remove_node', node_id: 'id-relu' },
    ]);
  });

  it('throws for a ref nothing has bound, naming the ref and the op index', () => {
    const ops: GraphOp[] = [
      { op: 'add_node', node_type: 'ReLU', ref: 'relu' },
      {
        op: 'connect',
        source: 'conv2d',
        source_handle: 'output',
        target: 'relu',
        target_handle: 'input',
      },
    ];

    // Sending this batch anyway would add the ReLU and then fail the connect,
    // leaving the student looking at half a step they did not build and would
    // have to undo. The message has to say which ref and which op, because
    // that is the only thing that tells a lesson author what to fix.
    expect(() => rewriteOps(ops, new Map<string, string>())).toThrow(/conv2d/);
    expect(() => rewriteOps(ops, new Map<string, string>())).toThrow(/\b1\b/);
  });

  it('rewrites a trigger connect like any other connect', () => {
    const bindings: RefBindings = new Map([
      ['start', 'id-start'],
      ['train_loop', 'id-train'],
    ]);
    const ops: GraphOp[] = [
      {
        op: 'connect',
        source: 'start',
        source_handle: 'trigger',
        target: 'train_loop',
        target_handle: '__trigger',
      },
    ];

    // A trigger source_handle turns off every port and type check inside the
    // reducer, which makes it look like a special case. The two ends are
    // still ordinary node references and still have to be resolved.
    expect(rewriteOps(ops, bindings)).toEqual([
      {
        op: 'connect',
        source: 'id-start',
        source_handle: 'trigger',
        target: 'id-train',
        target_handle: '__trigger',
      },
    ]);
  });

  it('leaves clear_graph and auto_layout unchanged', () => {
    const ops: GraphOp[] = [{ op: 'clear_graph' }, { op: 'auto_layout' }];

    expect(rewriteOps(ops, new Map<string, string>())).toEqual(ops);
  });

  it('does not mutate the ops it was handed', () => {
    const bindings: RefBindings = new Map([['conv2d', 'id-conv']]);
    const ops: GraphOp[] = [
      { op: 'set_params', node_id: 'conv2d', params: { out_channels: 16 } },
      {
        op: 'connect',
        source: 'conv2d',
        source_handle: 'output',
        target: 'conv2d',
        target_handle: 'input',
      },
    ];
    const before = JSON.parse(JSON.stringify(ops));

    const rewritten = rewriteOps(ops, bindings);

    // A step's ops are the lesson document itself. Rewriting them in place
    // would bake one session's node ids into the file the teacher hands out.
    expect(ops).toEqual(before);
    expect(rewritten[0]).not.toBe(ops[0]);
  });
});

describe('absorbRefs', () => {
  it('binds every ref a successful batch introduced', () => {
    const ops: GraphOp[] = [
      { op: 'add_node', node_type: 'Conv2d', ref: 'conv2d' },
      { op: 'add_node', node_type: 'ReLU', ref: 'relu' },
      {
        op: 'connect',
        source: 'conv2d',
        source_handle: 'output',
        target: 'relu',
        target_handle: 'input',
      },
    ];
    const result: ApplyResult = {
      results: [
        { index: 0, ok: true, node_id: 'id-conv' },
        { index: 1, ok: true, node_id: 'id-relu' },
        { index: 2, ok: true },
      ],
      refs: { conv2d: 'id-conv', relu: 'id-relu' },
      node_count: 2,
      edge_count: 1,
    };
    const bindings: RefBindings = new Map();

    absorbRefs(ops, result, bindings);

    expect([...bindings]).toEqual([
      ['conv2d', 'id-conv'],
      ['relu', 'id-relu'],
    ]);
  });

  it('falls back to the op result when the host reports no ref table', () => {
    const ops: GraphOp[] = [{ op: 'add_node', node_type: 'Conv2d', ref: 'conv2d' }];
    const result: ApplyResult = {
      // The two are the same answer in today's host. Pairing by index is the
      // half that keeps working if a future one stops echoing the table.
      results: [{ index: 0, ok: true, node_id: 'id-conv' }],
      refs: {},
      node_count: 1,
      edge_count: 0,
    };
    const bindings: RefBindings = new Map();

    absorbRefs(ops, result, bindings);

    expect(bindings.get('conv2d')).toBe('id-conv');
  });

  it('leaves a failed add_node unbound, so a later batch refuses to run', () => {
    const step1: GraphOp[] = [
      { op: 'add_node', node_type: 'Conv2d', ref: 'conv2d' },
      { op: 'add_node', node_type: 'Nonesuch', ref: 'nonesuch' },
    ];
    const result: ApplyResult = {
      results: [
        { index: 0, ok: true, node_id: 'id-conv' },
        { index: 1, ok: false, error: "Unknown node type 'Nonesuch'" },
      ],
      refs: { conv2d: 'id-conv' },
      node_count: 1,
      edge_count: 0,
    };
    const bindings: RefBindings = new Map();

    absorbRefs(step1, result, bindings);

    expect(bindings.has('nonesuch')).toBe(false);
    // The node was never created, so there is nothing this edge could
    // legitimately attach to. Wiring it to whatever else answers to the name
    // would teach the student a graph the lesson never described.
    const step2: GraphOp[] = [
      {
        op: 'connect',
        source: 'conv2d',
        source_handle: 'output',
        target: 'nonesuch',
        target_handle: 'input',
      },
    ];
    expect(() => rewriteOps(step2, bindings)).toThrow(/nonesuch/);
  });

  it('ignores a failed add_node even when its result still names a node', () => {
    const ops: GraphOp[] = [{ op: 'add_node', node_type: 'Conv2d', ref: 'conv2d' }];
    const result: ApplyResult = {
      // Today's reducer never reports a failure and an id together, and the
      // binding must not depend on it staying that way: `ok` is the field
      // that says whether the node reached the canvas, so `ok` decides.
      results: [{ index: 0, ok: false, error: 'refused', node_id: 'id-conv' }],
      refs: { conv2d: 'id-conv' },
      node_count: 0,
      edge_count: 0,
    };
    const bindings: RefBindings = new Map();

    absorbRefs(ops, result, bindings);

    expect(bindings.has('conv2d')).toBe(false);
  });
});

describe('refs are immune to prototype keys', () => {
  it('does not treat an inherited Object property as a taken ref', () => {
    // A plugin author can name a node anything. `Constructor` slugs to
    // `constructor`, which is truthy on every plain object, so an occupancy
    // check written as `ref in byRef` would suffix a ref that nothing had
    // actually claimed.
    const table = planRefs({
      nodes: [
        { id: 'n1', type: 'Constructor', position: { x: 0, y: 0 }, data: { params: {} } },
      ],
      edges: [],
    });

    expect(table.byNodeId.n1).toBe('constructor');
  });

  it('answers undefined for a ref nobody assigned, even a prototype member name', () => {
    // derive.ts decides a ref is unknown by looking it up in byRef. If that
    // lookup can return Object.prototype.toString, an unknown ref sails past
    // the check and fails much later, somewhere far less legible.
    const table = planRefs({ nodes: [], edges: [] });

    expect(table.byRef['toString' as string]).toBeUndefined();
    expect(table.byNodeId['valueOf' as string]).toBeUndefined();
  });
});
