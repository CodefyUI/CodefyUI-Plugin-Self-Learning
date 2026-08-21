import { describe, expect, it } from 'vitest';
import { buildToolSpecs, describeApplyResult, MAX_OPS_PER_BATCH, parseApplyArgs } from './buildTools';
import type { ToolOptions } from './buildTools';
import type { ToolSpec } from '../llm/wire';
import type {
  ApplyResult,
  GraphOp,
  NodeDefinition,
  SerializedGraph,
} from '../../sdk/types';

function byName(specs: ToolSpec[], name: string): ToolSpec {
  const found = specs.find((spec) => spec.name === name);
  if (!found) throw new Error(`no tool called ${name}; got ${specs.map((s) => s.name).join(', ')}`);
  return found;
}

/** The `op` discriminator's enum, dug out of the ops array schema. */
function opEnum(specs: ToolSpec[]): unknown {
  const schema = byName(specs, 'apply_graph_ops').input_schema as {
    properties: { ops: { items: { properties: { op: { enum: string[] } } } } };
  };
  return schema.properties.ops.items.properties.op.enum;
}

describe('buildToolSpecs', () => {
  it('offers exactly the four tools the build loop answers', () => {
    expect(buildToolSpecs().map((spec) => spec.name)).toEqual([
      'apply_graph_ops', 'validate_graph', 'lookup_nodes', 'finish',
    ]);
  });

  it('offers the five graph operations and withholds the other two', () => {
    // clear_graph and auto_layout exist in the host's vocabulary and are
    // deliberately not on the menu: emptying the canvas and choosing the
    // layout are the plugin's calls, not the model's.
    expect(opEnum(buildToolSpecs())).toEqual([
      'add_node', 'connect', 'set_params', 'remove_node', 'remove_edge',
    ]);
  });

  it('never mentions position, because the plugin owns geometry', () => {
    // Every screenshot in the lesson is framed from coordinates this plugin
    // chose. A model placing its own nodes would scatter them across the
    // canvas and the framing would have nothing to work with.
    expect(JSON.stringify(buildToolSpecs())).not.toContain('position');
  });

  it('caps a batch, so one turn cannot rewrite the whole graph unchecked', () => {
    const schema = byName(buildToolSpecs(), 'apply_graph_ops').input_schema as {
      properties: { ops: { maxItems: number } };
    };

    expect(schema.properties.ops.maxItems).toBe(MAX_OPS_PER_BATCH);
    expect(MAX_OPS_PER_BATCH).toBe(40);
  });

  it('withholds the removal operations when the canvas has started oscillating', () => {
    // A model stuck adding a node and taking it off again cannot be talked out
    // of it reliably, but it cannot do it at all without the two operations
    // that undo work. What is left is monotonic, so the build moves forward.
    const specs = buildToolSpecs({ allowRemoval: false });

    expect(opEnum(specs)).toEqual(['add_node', 'connect', 'set_params']);
    // Still four tools: the escalation narrows what may be done, and taking a
    // whole tool away would look to the model like a different task.
    expect(specs).toHaveLength(4);
  });
});

/** parseApplyArgs, unwrapped, for the cases that are meant to succeed. */
function parsed(args: Record<string, unknown>, options?: ToolOptions) {
  const result = parseApplyArgs(args, options);
  if (!result.ok) throw new Error(`expected a parse, got: ${result.error}`);
  return result.value;
}

/** parseApplyArgs, unwrapped, for the cases that are meant to be refused. */
function refused(args: Record<string, unknown>, options?: ToolOptions): string {
  const result = parseApplyArgs(args, options);
  if (result.ok) throw new Error('expected a refusal, got a parse');
  return result.error;
}

describe('parseApplyArgs', () => {
  it('reads a well-formed batch into operations the host understands', () => {
    const value = parsed({
      rationale: 'Start the graph and load MNIST.',
      ops: [
        { op: 'add_node', node_type: 'Start', ref: 'start' },
        { op: 'add_node', node_type: 'MNISTDataset', ref: 'data', params: { batch_size: 32 } },
        {
          op: 'connect',
          source: 'start', source_handle: 'trigger',
          target: 'data', target_handle: '__trigger',
        },
      ],
    });

    expect(value.rationale).toBe('Start the graph and load MNIST.');
    expect(value.ops).toEqual([
      { op: 'add_node', node_type: 'Start', ref: 'start' },
      { op: 'add_node', node_type: 'MNISTDataset', ref: 'data', params: { batch_size: 32 } },
      {
        op: 'connect',
        source: 'start', source_handle: 'trigger',
        target: 'data', target_handle: '__trigger',
      },
    ]);
  });

  it('drops a position the model sent anyway', () => {
    // The schema does not offer it, which is not the same as the model never
    // sending it. Letting one through would put a node somewhere the plugin
    // did not choose and the screenshot framing would miss it.
    const value = parsed({
      rationale: 'x',
      ops: [{ op: 'add_node', node_type: 'Start', ref: 'start', position: { x: 900, y: 40 } }],
    });

    expect(value.ops[0]).toEqual({ op: 'add_node', node_type: 'Start', ref: 'start' });
  });

  it('carries on without a rationale rather than spending a turn on prose', () => {
    // The rationale is for the teacher watching the build. Refusing a correct
    // batch because the sentence explaining it is missing would be absurd.
    expect(parsed({ ops: [{ op: 'add_node', node_type: 'Start', ref: 'start' }] }).rationale)
      .toBe('');
  });

  it('refuses a batch with no operations in it', () => {
    expect(refused({ rationale: 'thinking' })).toContain('ops');
    expect(refused({ rationale: 'thinking', ops: [] })).toContain('empty');
  });

  it('refuses a batch over the cap, and says what the cap is', () => {
    const ops = Array.from({ length: MAX_OPS_PER_BATCH + 1 }, (_, i) => (
      { op: 'add_node', node_type: 'Start', ref: `s${i}` }
    ));

    expect(refused({ rationale: 'x', ops })).toContain(String(MAX_OPS_PER_BATCH));
  });

  it('names the operation it does not recognise, and the ones it does', () => {
    const error = refused({ rationale: 'x', ops: [{ op: 'clear_graph' }] });

    expect(error).toContain('clear_graph');
    expect(error).toContain('add_node');
  });

  it('insists an added node is named, because an unnamed one can never be wired', () => {
    // The host's ref table is rebuilt inside every applyOperations call, so a
    // node added without a ref has no name in this batch and no name in the
    // next one either. Its id is never shown to the model.
    expect(refused({ rationale: 'x', ops: [{ op: 'add_node', node_type: 'Start' }] }))
      .toContain('ref');
  });

  it('names the field a half-written operation is missing, and where it is', () => {
    const error = refused({
      rationale: 'x',
      ops: [
        { op: 'add_node', node_type: 'Start', ref: 'start' },
        { op: 'connect', source: 'start', source_handle: 'trigger', target: 'data' },
      ],
    });

    expect(error).toContain('target_handle');
    expect(error).toContain('1');
  });

  it('refuses a removal that the current escalation has taken away', () => {
    // The schema is a request, not a guarantee: a model that has been sending
    // remove_node for four turns often keeps sending it after the enum
    // changes. Catching it here is what makes the escalation real.
    expect(refused(
      { rationale: 'x', ops: [{ op: 'remove_node', node_id: 'conv1' }] },
      { allowRemoval: false },
    )).toContain('remove_node');
  });
});

function node(id: string, type: string): SerializedGraph['nodes'][number] {
  return { id, type, position: { x: 0, y: 0 }, data: { params: {} } };
}

function edge(
  source: string, sourceHandle: string, target: string, targetHandle: string,
): SerializedGraph['edges'][number] {
  return { id: `${source}->${target}`, source, target, sourceHandle, targetHandle };
}

const CONV2D_DEF: NodeDefinition = {
  node_name: 'Conv2d',
  category: 'CNN',
  description: '',
  inputs: [
    { name: 'tensor', data_type: 'TENSOR', description: '', optional: false },
    { name: 'mask', data_type: 'TENSOR', description: '', optional: true },
  ],
  outputs: [{ name: 'tensor', data_type: 'TENSOR', description: '', optional: false }],
  params: [],
};

const START_DEF: NodeDefinition = {
  node_name: 'Start',
  category: 'Control',
  description: '',
  inputs: [],
  outputs: [{ name: 'trigger', data_type: 'TRIGGER', description: '', optional: false }],
  params: [],
};

describe('describeApplyResult', () => {
  it('counts what applied and what did not', () => {
    const ops: GraphOp[] = [
      { op: 'add_node', node_type: 'Start', ref: 'start' },
      { op: 'add_node', node_type: 'Conv2d', ref: 'conv1' },
      { op: 'connect', source: 'start', source_handle: 'out', target: 'conv1', target_handle: 'tensor' },
    ];
    const result: ApplyResult = {
      results: [
        { index: 0, ok: true, node_id: 'n1' },
        { index: 1, ok: true, node_id: 'n2' },
        { index: 2, ok: false, error: "connect: 'Start' has no output 'out'; outputs: trigger" },
      ],
      refs: { start: 'n1', conv1: 'n2' },
      node_count: 2,
      edge_count: 0,
    };

    const report = describeApplyResult(result, ops, {
      nodes: [node('n1', 'Start'), node('n2', 'Conv2d')],
      edges: [],
    });

    expect(report.ok).toBe(false);
    expect(report.applied).toBe(2);
    expect(report.failed).toBe(1);
  });

  it('passes the host error through word for word', () => {
    // The reducer's messages are written to be acted on — they name the node,
    // the port that does not exist, and the ports that do. Paraphrasing throws
    // away the only thing that lets the model fix the op without a lookup.
    const verbatim = "connect: 'Start' has no output 'out'; outputs: trigger";
    const ops: GraphOp[] = [
      { op: 'connect', source: 'a', source_handle: 'out', target: 'b', target_handle: 'tensor' },
    ];

    const report = describeApplyResult(
      { results: [{ index: 0, ok: false, error: verbatim }], refs: {}, node_count: 0, edge_count: 0 },
      ops,
      { nodes: [], edges: [] },
    );

    expect(report.errors).toEqual([{ index: 0, error: verbatim }]);
  });

  it('reports the graph as it stands, not the batch as it was sent', () => {
    // Failing ops are skipped and the rest apply, so partial application is
    // the norm. A summary that described the intended batch would tell the
    // model its graph is finished when half of it never landed.
    const report = describeApplyResult(
      { results: [{ index: 0, ok: true }], refs: {}, node_count: 99, edge_count: 99 },
      [{ op: 'add_node', node_type: 'Start', ref: 'start' }],
      { nodes: [node('n1', 'Start'), node('n2', 'Conv2d')], edges: [edge('n1', 'trigger', 'n2', '__trigger')] },
    );

    expect(report.graph_summary.nodes).toBe(2);
    expect(report.graph_summary.edges).toBe(1);
  });

  it('names the refs still standing on the canvas', () => {
    // The model addresses nodes by the names it gave them, and it cannot see
    // the canvas. This list is the only thing telling it which of its own
    // names still mean something.
    const bindings = new Map([['start', 'n1'], ['conv1', 'n2'], ['gone', 'n3']]);

    const report = describeApplyResult(
      { results: [{ index: 0, ok: true }], refs: {}, node_count: 2, edge_count: 0 },
      [{ op: 'remove_node', node_id: 'n3' }],
      { nodes: [node('n1', 'Start'), node('n2', 'Conv2d')], edges: [] },
      { bindings },
    );

    // 'gone' was removed, so naming it would invite an op that cannot work.
    expect(report.graph_summary.refs).toEqual(['start', 'conv1']);
  });

  it('names a required input that nothing is wired to', () => {
    // Neither the reducer nor the model notices a port left empty: the batch
    // succeeds, the graph looks built, and the failure arrives minutes later
    // from the server. Saying it here costs nothing.
    const report = describeApplyResult(
      { results: [{ index: 0, ok: true }], refs: {}, node_count: 2, edge_count: 0 },
      [{ op: 'add_node', node_type: 'Conv2d', ref: 'conv1' }],
      { nodes: [node('n1', 'Start'), node('n2', 'Conv2d')], edges: [] },
      { definitions: [START_DEF, CONV2D_DEF], bindings: new Map([['conv1', 'n2']]) },
    );

    expect(report.graph_summary.unconnected_required).toEqual([
      "conv1 (Conv2d) input 'tensor'",
    ]);
  });

  it('says nothing about an optional input, or one that is already wired', () => {
    const report = describeApplyResult(
      { results: [{ index: 0, ok: true }], refs: {}, node_count: 2, edge_count: 1 },
      [{ op: 'connect', source: 'a', source_handle: 'tensor', target: 'b', target_handle: 'tensor' }],
      {
        nodes: [node('n1', 'Conv2d'), node('n2', 'Conv2d')],
        edges: [edge('n1', 'tensor', 'n2', 'tensor')],
      },
      { definitions: [CONV2D_DEF], bindings: new Map([['a', 'n1'], ['b', 'n2']]) },
    );

    // n1's 'tensor' is still empty and is reported; n2's is wired, and the
    // optional 'mask' on both is nobody's problem.
    expect(report.graph_summary.unconnected_required).toEqual([
      "a (Conv2d) input 'tensor'",
    ]);
  });

  it('leaves the unconnected list empty when it has no definitions to check against', () => {
    // Better an honestly empty list than a confident one built on a guess
    // about which inputs a node type requires.
    const report = describeApplyResult(
      { results: [{ index: 0, ok: true }], refs: {}, node_count: 1, edge_count: 0 },
      [{ op: 'add_node', node_type: 'Conv2d', ref: 'conv1' }],
      { nodes: [node('n2', 'Conv2d')], edges: [] },
    );

    expect(report.graph_summary.unconnected_required).toEqual([]);
  });
});
