import { describe, expect, it, vi } from 'vitest';
import { buildGraph } from './buildPhase';
import type { LlmPort } from '../host/hostLlm';
import type {
  GraphPort,
  RunOutcome,
  RunPort,
  ValidatePort,
  ValidationResult,
} from '../host/ports';
import type {
  ApplyResult,
  GraphOp,
  NodeDefinition,
  SerializedGraph,
} from '../sdk/types';
import type { ChatBody, ChatTurn, WireToolCall } from '../core/llm/wire';

// -- the catalog the fakes agree on ----------------------------------------

function nodeDef(
  name: string,
  category: string,
  inputs: [string, string, boolean][] = [],
  outputs: [string, string][] = [],
  params: string[] = [],
): NodeDefinition {
  return {
    node_name: name,
    category,
    description: `${name} does something.`,
    inputs: inputs.map(([n, t, optional]) => (
      { name: n, data_type: t, description: '', optional }
    )),
    outputs: outputs.map(([n, t]) => ({ name: n, data_type: t, description: '', optional: false })),
    params: params.map((p) => ({
      name: p, param_type: 'int' as const, default: 1, description: '',
      options: [], min_value: null, max_value: null,
    })),
  };
}

const DEFINITIONS: NodeDefinition[] = [
  nodeDef('Start', 'Control', [], [['trigger', 'TRIGGER']]),
  nodeDef('MNISTDataset', 'Data', [['__trigger', 'TRIGGER', true]], [['dataset', 'DATASET']], ['batch_size']),
  nodeDef('Conv2d', 'CNN', [['tensor', 'TENSOR', false]], [['tensor', 'TENSOR']], ['in_channels']),
  nodeDef('Print', 'IO', [['value', 'ANY', false]], []),
];

// -- a canvas that behaves the way the host's reducer does ------------------

/**
 * The two behaviours that matter are the ones `replayPhase.test.ts` reproduces
 * for the same reason: a fresh id per added node, and a ref table scoped to
 * one call. A phase that forgot to carry bindings between batches fails here
 * exactly the way it would fail in the editor.
 *
 * On top of those this one refuses an unknown port, because the whole point of
 * the build loop is self-correcting from the reducer's per-op messages, and a
 * canvas that accepted everything would never produce one.
 */
function fakeCanvas(overrides: Partial<GraphPort> = {}) {
  let counter = 0;
  const nodes: SerializedGraph['nodes'] = [];
  const edges: SerializedGraph['edges'] = [];
  const batches: GraphOp[][] = [];
  const byName = new Map(DEFINITIONS.map((d) => [d.node_name, d]));

  const apply = vi.fn((ops: GraphOp[]): ApplyResult => {
    batches.push(ops);
    const refs: Record<string, string> = {};
    const resolve = (r: string) => refs[r] ?? r;

    const results = ops.map((op, index) => {
      if (op.op === 'add_node') {
        const def = byName.get(op.node_type);
        if (!def) {
          return {
            index, ok: false,
            error: `Unknown node type '${op.node_type}' — use exact names from the node catalog`,
          };
        }
        const id = `real-${++counter}`;
        nodes.push({ id, type: op.node_type, position: { x: 0, y: 0 }, data: { params: { ...op.params } } });
        if (op.ref) refs[op.ref] = id;
        return { index, ok: true, node_id: id };
      }
      if (op.op === 'connect') {
        const source = resolve(op.source);
        const target = resolve(op.target);
        const sourceNode = nodes.find((n) => n.id === source);
        const targetNode = nodes.find((n) => n.id === target);
        if (!sourceNode) return { index, ok: false, error: `connect: unknown source node '${op.source}'` };
        if (!targetNode) return { index, ok: false, error: `connect: unknown target node '${op.target}'` };
        const sourceDef = byName.get(sourceNode.type)!;
        if (op.source_handle !== 'trigger' && !sourceDef.outputs.some((o) => o.name === op.source_handle)) {
          const names = sourceDef.outputs.map((o) => o.name).join(', ') || '(none)';
          return {
            index, ok: false,
            error: `connect: '${sourceNode.type}' has no output '${op.source_handle}'; outputs: ${names}`,
          };
        }
        edges.push({
          id: `e-${edges.length}`, source, target,
          sourceHandle: op.source_handle, targetHandle: op.target_handle,
        });
        return { index, ok: true };
      }
      if (op.op === 'remove_node') {
        const id = resolve(op.node_id);
        const at = nodes.findIndex((n) => n.id === id);
        if (at < 0) return { index, ok: false, error: `remove_node: unknown node '${op.node_id}'` };
        nodes.splice(at, 1);
        for (let i = edges.length - 1; i >= 0; i -= 1) {
          if (edges[i]!.source === id || edges[i]!.target === id) edges.splice(i, 1);
        }
        return { index, ok: true };
      }
      if (op.op === 'remove_edge') {
        const source = resolve(op.source);
        const target = resolve(op.target);
        const at = edges.findIndex((e) => e.source === source && e.target === target);
        if (at < 0) return { index, ok: false, error: 'remove_edge: no matching edge' };
        edges.splice(at, 1);
        return { index, ok: true };
      }
      if (op.op === 'set_params') {
        const id = resolve(op.node_id);
        const target = nodes.find((n) => n.id === id);
        if (!target) return { index, ok: false, error: `set_params: unknown node '${op.node_id}'` };
        target.data.params = { ...target.data.params, ...op.params };
        return { index, ok: true };
      }
      return { index, ok: true };
    });

    return { results, refs, node_count: nodes.length, edge_count: edges.length };
  });

  const port: GraphPort = {
    snapshot: () => ({
      nodes: nodes.map((n) => ({ ...n, data: { ...n.data } })),
      edges: [...edges],
    }),
    definitions: () => DEFINITIONS,
    location: () => ({ atTopLevel: true, path: [] }),
    apply,
    ...overrides,
  };
  return { port, apply, batches, nodes, edges };
}

// -- a validator and a runner ----------------------------------------------

const CLEAN: ValidationResult = { valid: true, errors: [] };
const NO_ENTRY: ValidationResult = { valid: false, errors: ['Graph has no entry points.'] };

function fakeValidator(...verdicts: ValidationResult[]) {
  const calls: SerializedGraph[] = [];
  const queue = [...verdicts];
  const port: ValidatePort = {
    validate: async (graph) => {
      calls.push(graph);
      // The last verdict repeats once the script runs dry, so a test only has
      // to script the verdicts it is actually about.
      return queue.length > 1 ? queue.shift()! : (queue[0] ?? CLEAN);
    },
  };
  return { port, calls };
}

function fakeRunner(...outcomes: Partial<RunOutcome>[]) {
  const submitted: SerializedGraph[] = [];
  const queue = [...outcomes];
  const port: RunPort = {
    run: async (graph) => {
      submitted.push(graph);
      const next = queue.length > 1 ? queue.shift()! : (queue[0] ?? {});
      return {
        runId: `run-${submitted.length}`, status: 'succeeded', durationMs: 900,
        finalMetrics: { train_loss: 0.4 }, ...next,
      } as RunOutcome;
    },
    cancel: async () => {},
  };
  return { port, submitted };
}

// -- a scripted model ------------------------------------------------------

interface ScriptedCall {
  name: string;
  args: Record<string, unknown>;
}

interface ScriptedTurn {
  text?: string;
  calls?: ScriptedCall[];
  usage?: Record<string, number>;
  truncated?: boolean;
  unparseableToolArguments?: boolean;
}

/**
 * A model that says exactly what the test tells it to.
 *
 * The last scripted turn repeats once the script runs out, which is what lets
 * a budget test describe one looping behaviour rather than twenty-five copies
 * of it. Every request is recorded, because half of what this phase does is
 * decide what to put in front of the model.
 */
function fakeLlm(...script: ScriptedTurn[]) {
  const bodies: ChatBody[] = [];
  let index = 0;

  const port: LlmPort = {
    chat: async (body): Promise<ChatTurn> => {
      bodies.push(body);
      const turn = script[Math.min(index, script.length - 1)] ?? {};
      index += 1;
      const toolCalls: WireToolCall[] = (turn.calls ?? []).map((call, i) => ({
        id: `call-${bodies.length}-${i}`,
        name: call.name,
        arguments: call.args,
      }));
      return {
        message: { role: 'assistant', content: turn.text ?? '', tool_calls: toolCalls },
        toolCalls,
        stopReason: toolCalls.length > 0 ? 'tool_use' : 'end',
        usage: turn.usage ?? { input_tokens: 100, output_tokens: 50 },
        truncated: turn.truncated ?? false,
        unparseableToolArguments: turn.unparseableToolArguments ?? false,
      };
    },
    listModels: async () => [],
    codexStatus: async () => ({ signedIn: false }),
  };
  return { port, bodies };
}

/** The batch that builds the one graph every happy-path test uses. */
const GOOD_BATCH: ScriptedCall = {
  name: 'apply_graph_ops',
  args: {
    rationale: 'Start the graph and load MNIST.',
    ops: [
      { op: 'add_node', node_type: 'Start', ref: 'start' },
      { op: 'add_node', node_type: 'MNISTDataset', ref: 'data', params: { batch_size: 32 } },
      { op: 'connect', source: 'start', source_handle: 'trigger', target: 'data', target_handle: '__trigger' },
    ],
  },
};

/**
 * Every tool result the model was shown, oldest first.
 *
 * They live in the NEXT request's message list, which is the only place they
 * exist: what the model is told is exactly what the phase pushed.
 */
function toolResults(bodies: ChatBody[]): string[] {
  const seen: string[] = [];
  const last = bodies.at(-1);
  for (const message of last?.messages ?? []) {
    if (message.role === 'tool' && typeof message.content === 'string') seen.push(message.content);
  }
  return seen;
}

/** Every plain message the phase interjected, oldest first. */
function interjections(bodies: ChatBody[]): string[] {
  const last = bodies.at(-1);
  return (last?.messages ?? [])
    // The opening message is a user message too, and it is not an interjection.
    .slice(2)
    .filter((message) => message.role === 'user' && typeof message.content === 'string')
    .map((message) => message.content as string);
}

const VALIDATE: ScriptedCall = { name: 'validate_graph', args: {} };
const FINISH: ScriptedCall = { name: 'finish', args: { summary: 'A graph that loads MNIST.' } };

function deps(over: Partial<Parameters<typeof buildGraph>[1]> = {}) {
  const canvas = fakeCanvas();
  const validator = fakeValidator(CLEAN);
  const runner = fakeRunner();
  return {
    canvas,
    validator,
    runner,
    build: {
      llm: fakeLlm().port,
      graph: canvas.port,
      validate: validator.port,
      run: runner.port,
      provider: 'anthropic',
      model: 'claude-sonnet-4-5',
      ...over,
    },
  };
}

describe('buildGraph', () => {
  it('builds, validates, runs and finishes', async () => {
    const canvas = fakeCanvas();
    const validator = fakeValidator(CLEAN);
    const runner = fakeRunner();
    const llm = fakeLlm(
      { calls: [GOOD_BATCH] },
      { calls: [VALIDATE] },
      { calls: [FINISH] },
    );

    const outcome = await buildGraph('Load MNIST and show a batch', {
      ...deps().build,
      llm: llm.port,
      graph: canvas.port,
      validate: validator.port,
      run: runner.port,
    });

    expect(outcome.status).toBe('built');
    expect(outcome.validated).toBe(true);
    expect(outcome.ran).toBe(true);
    expect(outcome.turns).toBe(3);
    expect(outcome.graph.nodes.map((n) => n.type)).toEqual(['Start', 'MNISTDataset']);
    expect(outcome.graph.edges).toHaveLength(1);
    expect(runner.submitted).toHaveLength(1);
  });

  it('refuses to finish before the graph has validated, and says which condition is missing', async () => {
    // Everything downstream is derived from this graph, so "the model says it
    // is done" is not evidence of anything. The gate is the only thing
    // standing between a plausible graph and a lesson built on one.
    const canvas = fakeCanvas();
    const llm = fakeLlm(
      { calls: [FINISH] },
      { calls: [GOOD_BATCH] },
      { calls: [VALIDATE] },
      { calls: [FINISH] },
    );

    const outcome = await buildGraph('Load MNIST', {
      ...deps().build, llm: llm.port, graph: canvas.port,
    });

    expect(outcome.status).toBe('built');
    expect(outcome.turns).toBe(4);
    // The refusal has to name the missing step, or the model has nothing to
    // act on but the word "no".
    expect(toolResults(llm.bodies)[0]).toContain('validate_graph');
  });

  it('refuses to finish when the graph validates but the run failed', async () => {
    // A graph that validates and then dies on the first tensor is exactly the
    // failure reading cannot catch, which is the whole reason for the run.
    const canvas = fakeCanvas();
    const runner = fakeRunner({ status: 'failed', error: 'Conv2d: expected 4D input, got 2D' });
    const llm = fakeLlm(
      { calls: [GOOD_BATCH] },
      { calls: [VALIDATE] },
      { calls: [FINISH] },
    );

    const outcome = await buildGraph('Load MNIST', {
      ...deps().build,
      llm: llm.port, graph: canvas.port, run: runner.port,
      budget: { maxTurns: 4 },
    });

    expect(outcome.status).toBe('gave-up');
    expect(outcome.ran).toBe(false);
    const results = toolResults(llm.bodies);
    // The server's own message reaches the model, because it names the node
    // and the shapes and that is the whole of what makes it fixable.
    expect(results.some((r) => r.includes('expected 4D input'))).toBe(true);
    expect(results.some((r) => r.includes('has not run successfully'))).toBe(true);
  });

  it('waives the run condition when this install cannot run graphs at all', async () => {
    // A phase that could never satisfy its own exit condition would spend the
    // entire budget discovering that. The outcome says `ran: false` rather
    // than pretending otherwise.
    const canvas = fakeCanvas();
    const llm = fakeLlm({ calls: [GOOD_BATCH] }, { calls: [VALIDATE] }, { calls: [FINISH] });
    const { build } = deps();
    const { run: _dropped, ...withoutRunner } = build;

    const outcome = await buildGraph('Load MNIST', {
      ...withoutRunner, llm: llm.port, graph: canvas.port,
    });

    expect(outcome.status).toBe('built');
    expect(outcome.validated).toBe(true);
    expect(outcome.ran).toBe(false);
  });

  it('makes a clean verdict stale the moment the graph changes', async () => {
    // Otherwise: validate clean, add a broken node, finish on the strength of
    // a verdict about a graph that no longer exists.
    const canvas = fakeCanvas();
    const llm = fakeLlm(
      { calls: [GOOD_BATCH] },
      { calls: [VALIDATE] },
      { calls: [{ name: 'apply_graph_ops', args: {
        rationale: 'One more node.',
        ops: [{ op: 'add_node', node_type: 'Print', ref: 'print' }],
      } }] },
      { calls: [FINISH] },
    );

    const outcome = await buildGraph('Load MNIST', {
      ...deps().build, llm: llm.port, graph: canvas.port, budget: { maxTurns: 5 },
    });

    expect(outcome.status).toBe('gave-up');
    expect(toolResults(llm.bodies).at(-1)).toContain('validate_graph');
  });
});

describe('the four budgets', () => {
  it('stops after the turn budget', async () => {
    // A model that has not finished in twenty-five turns is not one turn away
    // from finishing, and the teacher is watching this happen.
    const canvas = fakeCanvas();
    const llm = fakeLlm({ calls: [VALIDATE] });

    const outcome = await buildGraph('Load MNIST', {
      ...deps().build, llm: llm.port, graph: canvas.port, budget: { maxTurns: 3 },
    });

    expect(outcome.status).toBe('gave-up');
    expect(outcome.turns).toBe(3);
    expect(outcome.reason).toContain('3 turns');
  });

  it('stops after the token budget, counting every turn that was paid for', async () => {
    const canvas = fakeCanvas();
    const llm = fakeLlm({
      calls: [VALIDATE],
      usage: { input_tokens: 40_000, output_tokens: 10_000 },
    });

    const outcome = await buildGraph('Load MNIST', {
      ...deps().build, llm: llm.port, graph: canvas.port,
      budget: { maxTokens: 100_000, maxTurns: 50 },
    });

    expect(outcome.status).toBe('gave-up');
    expect(outcome.turns).toBe(2);
    expect(outcome.reason).toContain('tokens');
  });

  it('stops on the wall clock, however few turns that took', async () => {
    // The turn budget does not bound the wait: one turn against a slow
    // provider with a large context can take a minute on its own.
    const canvas = fakeCanvas();
    const llm = fakeLlm({ calls: [VALIDATE] });
    let clock = 0;

    const outcome = await buildGraph('Load MNIST', {
      ...deps().build,
      llm: llm.port,
      graph: canvas.port,
      budget: { maxWallClockMs: 300_000, maxTurns: 50 },
      now: () => clock,
      onProgress: (event) => { if (event.phase === 'thinking') clock += 120_000; },
    });

    expect(outcome.status).toBe('gave-up');
    expect(outcome.turns).toBe(3);
    expect(outcome.reason).toContain('seconds');
  });

  it('stops when the same validation errors come back three times running', async () => {
    // Twice is a model trying a second fix for something it misread. Three
    // times is a model that has stopped reading the errors, and every further
    // turn is spent producing the same wall of text.
    const canvas = fakeCanvas();
    const validator = fakeValidator(NO_ENTRY);
    const llm = fakeLlm({ calls: [VALIDATE] });

    const outcome = await buildGraph('Load MNIST', {
      ...deps().build,
      llm: llm.port, graph: canvas.port, validate: validator.port,
      budget: { maxTurns: 50 },
    });

    expect(outcome.status).toBe('gave-up');
    expect(outcome.turns).toBe(3);
    expect(outcome.reason).toContain('Graph has no entry points.');
  });

  it('does not count two different failures as a repeat', async () => {
    const canvas = fakeCanvas();
    const validator = fakeValidator(
      NO_ENTRY,
      { valid: false, errors: ['Conv2d is missing an input.'] },
      NO_ENTRY,
      NO_ENTRY,
      NO_ENTRY,
    );
    const llm = fakeLlm({ calls: [VALIDATE] });

    const outcome = await buildGraph('Load MNIST', {
      ...deps().build,
      llm: llm.port, graph: canvas.port, validate: validator.port,
      budget: { maxTurns: 50 },
    });

    // Turns 3, 4 and 5 are the three matching ones.
    expect(outcome.turns).toBe(5);
  });

  it('reads the same errors in a different order as the same errors', async () => {
    // The server makes no promise about order, and a reshuffle is not a model
    // making progress.
    const canvas = fakeCanvas();
    const validator = fakeValidator(
      { valid: false, errors: ['a', 'b'] },
      { valid: false, errors: ['b', 'a'] },
      { valid: false, errors: ['a', 'b'] },
    );
    const llm = fakeLlm({ calls: [VALIDATE] });

    const outcome = await buildGraph('Load MNIST', {
      ...deps().build,
      llm: llm.port, graph: canvas.port, validate: validator.port,
      budget: { maxTurns: 50 },
    });

    expect(outcome.turns).toBe(3);
  });
});

const ADD_START: ScriptedCall = {
  name: 'apply_graph_ops',
  args: { rationale: 'Add a Start node.', ops: [{ op: 'add_node', node_type: 'Start', ref: 'start' }] },
};

const REMOVE_START: ScriptedCall = {
  name: 'apply_graph_ops',
  args: { rationale: 'Take it off again.', ops: [{ op: 'remove_node', node_id: 'start' }] },
};

const ADD_PRINT: ScriptedCall = {
  name: 'apply_graph_ops',
  args: { rationale: 'Add a Print node.', ops: [{ op: 'add_node', node_type: 'Print', ref: 'print' }] },
};

const REMOVE_PRINT: ScriptedCall = {
  name: 'apply_graph_ops',
  args: { rationale: 'Take it off again.', ops: [{ op: 'remove_node', node_id: 'print' }] },
};

const LOOKUP: ScriptedCall = { name: 'lookup_nodes', args: { names: ['Conv2d'] } };

/** The op enum offered on one turn's request. */
function opsOffered(body: ChatBody): string[] {
  const schema = body.tools?.find((t) => t.name === 'apply_graph_ops')?.input_schema as {
    properties: { ops: { items: { properties: { op: { enum: string[] } } } } };
  };
  return schema.properties.ops.items.properties.op.enum;
}

describe('oscillation', () => {
  it('names the loop the first time the canvas comes back to a shape it just had', async () => {
    // Add, remove, add: three batches spent and the canvas is where it
    // started. Every batch is individually reasonable, which is why nothing
    // inside the conversation notices.
    const canvas = fakeCanvas();
    const llm = fakeLlm(
      { calls: [ADD_START] },
      { calls: [REMOVE_START] },
      { calls: [ADD_START] },
      { calls: [LOOKUP] },
    );

    await buildGraph('Load MNIST', {
      ...deps().build, llm: llm.port, graph: canvas.port, budget: { maxTurns: 4 },
    });

    expect(interjections(llm.bodies).some((m) => m.includes('adding and removing'))).toBe(true);
  });

  it('takes the removal operations away for three turns on the second repeat', async () => {
    // Talking to a model that is looping does not reliably stop it looping.
    // Taking away the operations that make a loop possible does.
    const canvas = fakeCanvas();
    const llm = fakeLlm(
      { calls: [ADD_START] },
      { calls: [REMOVE_START] },
      { calls: [ADD_START] },
      { calls: [REMOVE_START] },
      { calls: [LOOKUP] },
      { calls: [LOOKUP] },
      { calls: [LOOKUP] },
      { calls: [LOOKUP] },
    );

    await buildGraph('Load MNIST', {
      ...deps().build, llm: llm.port, graph: canvas.port, budget: { maxTurns: 8 },
    });

    // Turns 1 to 4 still had them; the loop was only recognised on turn 4.
    expect(opsOffered(llm.bodies[3]!)).toContain('remove_node');
    // Turns 5, 6 and 7 are the three that are monotonic.
    expect(opsOffered(llm.bodies[4]!)).not.toContain('remove_node');
    expect(opsOffered(llm.bodies[5]!)).not.toContain('remove_edge');
    expect(opsOffered(llm.bodies[6]!)).not.toContain('remove_node');
    // And then they come back, because a build genuinely can need them.
    expect(opsOffered(llm.bodies[7]!)).toContain('remove_node');
  });

  it('refuses a removal sent anyway while they are withdrawn', async () => {
    // Changing the schema is a request. A model four turns into a habit keeps
    // sending the operation it has been sending.
    const canvas = fakeCanvas();
    const llm = fakeLlm(
      { calls: [ADD_START] },
      { calls: [ADD_PRINT] },
      { calls: [REMOVE_PRINT] },
      { calls: [ADD_PRINT] },
      { calls: [REMOVE_PRINT] },
      { calls: [LOOKUP] },
    );

    await buildGraph('Load MNIST', {
      ...deps().build, llm: llm.port, graph: canvas.port, budget: { maxTurns: 6 },
    });

    expect(toolResults(llm.bodies).some((r) => r.includes('remove_node'))).toBe(true);
    // Start and Print both still standing: the refused batch never reached
    // the canvas at all.
    expect(canvas.nodes.map((n) => n.type)).toEqual(['Start', 'Print']);
  });

  it('does not mistake a refused batch for a loop', async () => {
    // A batch the canvas refused outright leaves the shape exactly as it was,
    // which looks identical to a return to an earlier state and is nothing of
    // the kind: the model is struggling with a port name, and it already has
    // the per-op error saying so. Escalating here would take its removal
    // operations away and then abandon a build that was merely difficult.
    const canvas = fakeCanvas();
    const badConnect: ScriptedCall = {
      name: 'apply_graph_ops',
      args: {
        rationale: 'Wire Start to itself, wrongly.',
        ops: [{
          op: 'connect', source: 'start', source_handle: 'wrong',
          target: 'start', target_handle: 'value',
        }],
      },
    };
    const llm = fakeLlm(
      { calls: [ADD_START] },
      { calls: [badConnect] },
      { calls: [badConnect] },
      { calls: [badConnect] },
      { calls: [badConnect] },
    );

    const outcome = await buildGraph('Load MNIST', {
      ...deps().build, llm: llm.port, graph: canvas.port, budget: { maxTurns: 5 },
    });

    expect(outcome.reason).toContain('5 turns');
    expect(interjections(llm.bodies).some((m) => m.includes('adding and removing'))).toBe(false);
    expect(opsOffered(llm.bodies[4]!)).toContain('remove_node');
  });

  it('gives up on the third repeat, because there is nothing left to try', async () => {
    const canvas = fakeCanvas();
    const llm = fakeLlm(
      { calls: [ADD_START] },
      { calls: [REMOVE_START] },
      { calls: [ADD_START] },
      { calls: [REMOVE_START] },
      { calls: [ADD_START] },
    );

    const outcome = await buildGraph('Load MNIST', {
      ...deps().build, llm: llm.port, graph: canvas.port, budget: { maxTurns: 20 },
    });

    expect(outcome.status).toBe('gave-up');
    expect(outcome.turns).toBe(5);
    expect(outcome.reason).toContain('round in circles');
  });
});

function addNode(type: string, ref: string): ScriptedCall {
  return {
    name: 'apply_graph_ops',
    args: { rationale: `Add ${type}.`, ops: [{ op: 'add_node', node_type: type, ref }] },
  };
}

function removeNode(ref: string): ScriptedCall {
  return {
    name: 'apply_graph_ops',
    args: { rationale: `Remove ${ref}.`, ops: [{ op: 'remove_node', node_id: ref }] },
  };
}

describe('the best graph seen', () => {
  it('is the one returned when the build gives up, not whatever was left on the canvas', async () => {
    // Giving up is not the same as having nothing. Eight turns in, the closest
    // the model got is worth far more to the teacher than the half-dismantled
    // state its last batch happened to leave behind.
    const canvas = fakeCanvas();
    const validator = fakeValidator(
      { valid: false, errors: ['a', 'b'] },   // two nodes, two errors
      { valid: false, errors: ['a'] },        // three nodes, one error
      { valid: false, errors: ['a'] },        // two nodes, one error - a tie
    );
    const llm = fakeLlm(
      { calls: [ADD_START] },
      { calls: [VALIDATE] },
      { calls: [addNode('Print', 'print')] },
      { calls: [VALIDATE] },
      { calls: [removeNode('print')] },
      { calls: [VALIDATE] },
    );

    const outcome = await buildGraph('Load MNIST', {
      ...deps().build,
      llm: llm.port, graph: canvas.port, validate: validator.port,
      budget: { maxTurns: 6 },
    });

    expect(outcome.status).toBe('gave-up');
    // Fewest errors wins over the first graph; the tie is broken by size, so
    // the two-node graph does not displace the three-node one.
    expect(outcome.graph.nodes.map((n) => n.type)).toEqual(['Start', 'Print']);
    expect(outcome.validated).toBe(false);
    // And it really is a remembered graph, not the canvas: the canvas is down
    // to one node by the time the build stops.
    expect(canvas.nodes).toHaveLength(1);
  });

  it('prefers a bigger graph when nothing has been validated at all', async () => {
    // With no verdicts to compare, the most complete attempt is the only
    // ranking available, and it beats returning the empty canvas we started on.
    const canvas = fakeCanvas();
    const llm = fakeLlm({ calls: [ADD_START] }, { calls: [addNode('Print', 'print')] });

    const outcome = await buildGraph('Load MNIST', {
      ...deps().build, llm: llm.port, graph: canvas.port, budget: { maxTurns: 2 },
    });

    expect(outcome.graph.nodes).toHaveLength(2);
  });
});

describe('checking a batch before the canvas sees it', () => {
  it('answers a misspelled node type from the catalog, without spending a round trip', async () => {
    const canvas = fakeCanvas();
    const llm = fakeLlm(
      { calls: [addNode('Convolution2D', 'conv')] },
      { calls: [LOOKUP] },
    );

    await buildGraph('Build a CNN', {
      ...deps().build, llm: llm.port, graph: canvas.port, budget: { maxTurns: 2 },
    });

    // Nothing was sent to the canvas at all: the whole batch is refused, so
    // the model is not left reasoning about a partly-applied one.
    expect(canvas.apply).not.toHaveBeenCalled();
    const result = toolResults(llm.bodies)[0]!;
    expect(result).toContain('Convolution2D');
    expect(result).toContain('Conv2d');
  });

  it('refuses a ref nothing has bound, before touching the canvas', async () => {
    // The host's ref table is rebuilt per call, so this would reach the
    // reducer as a literal node id, fail there, and leave whatever came before
    // it in the batch applied.
    const canvas = fakeCanvas();
    const llm = fakeLlm({
      calls: [{
        name: 'apply_graph_ops',
        args: {
          rationale: 'Wire it up.',
          ops: [
            { op: 'add_node', node_type: 'Print', ref: 'print' },
            { op: 'connect', source: 'ghost', source_handle: 'dataset', target: 'print', target_handle: 'value' },
          ],
        },
      }],
    });

    await buildGraph('Load MNIST', {
      ...deps().build, llm: llm.port, graph: canvas.port, budget: { maxTurns: 1 },
    });

    expect(canvas.apply).not.toHaveBeenCalled();
    expect(toolResults(llm.bodies)[0]).toContain('ghost');
  });
});

describe('a cut-off answer', () => {
  it('is not acted on, and the model is told the canvas is unchanged', async () => {
    // A truncated turn reaches the caller as a successful one — the proxy
    // collapses the provider's length-limit reason into a plain "end" — so
    // this is the only place the difference can be noticed.
    const canvas = fakeCanvas();
    const llm = fakeLlm(
      { truncated: true, calls: [GOOD_BATCH] },
      { calls: [GOOD_BATCH] },
      { calls: [VALIDATE] },
      { calls: [FINISH] },
    );

    const outcome = await buildGraph('Load MNIST', {
      ...deps().build, llm: llm.port, graph: canvas.port,
    });

    expect(outcome.status).toBe('built');
    // Applied once, on the turn that was whole - not twice.
    expect(canvas.nodes).toHaveLength(2);
    expect(interjections(llm.bodies).some((m) => m.includes('cut off'))).toBe(true);
  });

  it('is not acted on when only the tool arguments were lost', async () => {
    // The call has a valid id and name and an unremarkable stop reason; the
    // arguments are the server's parse-error sentinel. Reaching for
    // args.node_type would get undefined and fail much further downstream.
    const canvas = fakeCanvas();
    const llm = fakeLlm(
      { unparseableToolArguments: true, calls: [GOOD_BATCH] },
      { calls: [LOOKUP] },
    );

    await buildGraph('Load MNIST', {
      ...deps().build, llm: llm.port, graph: canvas.port, budget: { maxTurns: 2 },
    });

    expect(canvas.apply).not.toHaveBeenCalled();
  });
});

describe('refs across batches', () => {
  it('lets a later batch wire to a node an earlier one created', async () => {
    // This is what refs.ts exists for, and the fake reproduces the host's
    // per-call ref scoping, so a phase that forwarded the raw ref would fail
    // here exactly the way the editor does.
    const canvas = fakeCanvas();
    const llm = fakeLlm(
      { calls: [ADD_START] },
      { calls: [{
        name: 'apply_graph_ops',
        args: {
          rationale: 'Load the data and trigger it from Start.',
          ops: [
            { op: 'add_node', node_type: 'MNISTDataset', ref: 'data' },
            { op: 'connect', source: 'start', source_handle: 'trigger', target: 'data', target_handle: '__trigger' },
          ],
        },
      }] },
      { calls: [VALIDATE] },
      { calls: [FINISH] },
    );

    const outcome = await buildGraph('Load MNIST', {
      ...deps().build, llm: llm.port, graph: canvas.port,
    });

    expect(outcome.status).toBe('built');
    expect(canvas.edges).toHaveLength(1);
    expect(canvas.edges[0]!.source).toBe('real-1');
    expect(canvas.edges[0]!.target).toBe('real-2');
  });
});

describe('what the model is told', () => {
  it('hands back the host per-op error word for word, and applies the rest of the batch', async () => {
    // The reducer skips a failing op and carries on. Its message names the
    // node, the port that does not exist and the ports that do, which is the
    // whole of what lets the model fix it without a lookup.
    const canvas = fakeCanvas();
    const llm = fakeLlm({
      calls: [{
        name: 'apply_graph_ops',
        args: {
          rationale: 'Wire Start into Print.',
          ops: [
            { op: 'add_node', node_type: 'Start', ref: 'start' },
            { op: 'add_node', node_type: 'Print', ref: 'print' },
            { op: 'connect', source: 'start', source_handle: 'wrong', target: 'print', target_handle: 'value' },
          ],
        },
      }],
    });

    await buildGraph('Print something', {
      ...deps().build, llm: llm.port, graph: canvas.port, budget: { maxTurns: 1 },
    });

    const result = JSON.parse(toolResults(llm.bodies)[0]!);
    expect(result.applied).toBe(2);
    expect(result.failed).toBe(1);
    expect(result.errors[0].error).toBe(
      "connect: 'Start' has no output 'wrong'; outputs: trigger",
    );
    // And the summary describes the canvas, not the batch that was sent.
    expect(result.graph_summary.nodes).toBe(2);
    expect(result.graph_summary.edges).toBe(0);
    expect(result.graph_summary.refs).toEqual(['start', 'print']);
    expect(result.graph_summary.unconnected_required).toEqual([
      "print (Print) input 'value'",
    ]);
  });

  it('answers lookup_nodes with the full definition, and suggests a name it does not know', async () => {
    const canvas = fakeCanvas();
    const llm = fakeLlm({
      calls: [{ name: 'lookup_nodes', args: { names: ['Conv2d', 'Convolution2D'] } }],
    });

    await buildGraph('Build a CNN', {
      ...deps().build, llm: llm.port, graph: canvas.port, budget: { maxTurns: 1 },
    });

    const result = JSON.parse(toolResults(llm.bodies)[0]!);
    expect(result.definitions[0].node_name).toBe('Conv2d');
    expect(result.definitions[0].params[0].name).toBe('in_channels');
    expect(result.unknown[0]).toEqual({ name: 'Convolution2D', did_you_mean: ['Conv2d'] });
  });

  it('nudges an answer that called no tool at all', async () => {
    const canvas = fakeCanvas();
    const llm = fakeLlm({ text: 'Let me think about the architecture first.' });

    await buildGraph('Load MNIST', {
      ...deps().build, llm: llm.port, graph: canvas.port, budget: { maxTurns: 2 },
    });

    expect(interjections(llm.bodies).some((m) => m.includes('called no tool'))).toBe(true);
  });

  it('puts the compacted catalog in front of the model, not the full definitions', async () => {
    // The full catalog is roughly the whole context window before the
    // conversation starts, and it is re-sent on every single turn.
    const canvas = fakeCanvas();
    const llm = fakeLlm({ calls: [LOOKUP] });

    await buildGraph('Load MNIST', {
      ...deps().build, llm: llm.port, graph: canvas.port, budget: { maxTurns: 1 },
    });

    const opening = llm.bodies[0]!.messages[1]!.content as string;
    expect(opening).toContain('Load MNIST');
    expect(opening).toContain('Conv2d [CNN] in: tensor:TENSOR');
    // A compacted line, not a serialized definition.
    expect(opening).not.toContain('"param_type"');
  });
});

describe('afterwards', () => {
  it('reports what lintGraph found in the graph it built', async () => {
    // A trigger edge from a node with no trigger handle passes the reducer
    // and passes the server, and still draws a wire from a point that is not
    // on the node. A lesson would teach a student to draw it.
    const canvas = fakeCanvas();
    const llm = fakeLlm(
      { calls: [{
        name: 'apply_graph_ops',
        args: {
          rationale: 'Trigger Print from the dataset.',
          ops: [
            { op: 'add_node', node_type: 'MNISTDataset', ref: 'data' },
            { op: 'add_node', node_type: 'Print', ref: 'print' },
            { op: 'connect', source: 'data', source_handle: 'trigger', target: 'print', target_handle: '__trigger' },
          ],
        },
      }] },
      { calls: [VALIDATE] },
      { calls: [FINISH] },
    );

    const outcome = await buildGraph('Load MNIST', {
      ...deps().build, llm: llm.port, graph: canvas.port,
    });

    expect(outcome.status).toBe('built');
    expect(outcome.lint.map((f) => f.code)).toEqual(['trigger-source']);
  });

  it('gives up rather than looping when the run budget is spent and nothing has run', async () => {
    // No further turn can satisfy the condition it is failing, so spending
    // them would only make the teacher wait longer for the same answer.
    const canvas = fakeCanvas();
    const runner = fakeRunner({ status: 'failed', error: 'out of memory' });
    const llm = fakeLlm(
      { calls: [GOOD_BATCH] },
      { calls: [VALIDATE] },
      { calls: [FINISH] },
    );

    const outcome = await buildGraph('Load MNIST', {
      ...deps().build,
      llm: llm.port, graph: canvas.port, run: runner.port,
      budget: { maxRunCalls: 1, maxTurns: 20 },
    });

    expect(outcome.status).toBe('gave-up');
    expect(outcome.turns).toBe(3);
    expect(outcome.reason).toContain('run budget');
    expect(runner.submitted).toHaveLength(1);
  });

  it('stops between turns when the caller aborts', async () => {
    const canvas = fakeCanvas();
    const controller = new AbortController();
    const llm = fakeLlm({ calls: [ADD_START] });

    const outcome = await buildGraph('Load MNIST', {
      ...deps().build,
      llm: llm.port,
      graph: canvas.port,
      signal: controller.signal,
      budget: { maxTurns: 20 },
      onProgress: (event) => { if (event.phase === 'applied') controller.abort(); },
    });

    expect(outcome.status).toBe('aborted');
    expect(outcome.turns).toBe(1);
    // The work done before the abort still comes back.
    expect(outcome.graph.nodes).toHaveLength(1);
  });

  it('reports its progress in order, so the teacher can see what is happening', async () => {
    const canvas = fakeCanvas();
    const llm = fakeLlm({ calls: [GOOD_BATCH] }, { calls: [VALIDATE] }, { calls: [FINISH] });
    const seen: string[] = [];

    await buildGraph('Load MNIST', {
      ...deps().build,
      llm: llm.port, graph: canvas.port,
      onProgress: (event) => seen.push(`${event.phase}:${event.turn}`),
    });

    expect(seen).toEqual([
      'thinking:1', 'applying:1', 'applied:1',
      'thinking:2', 'validating:2', 'validated:2', 'running:2', 'ran:2',
      'thinking:3', 'built:3',
    ]);
  });
});
