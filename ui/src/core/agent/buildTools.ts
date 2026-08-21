import type {
  ApplyResult,
  GraphOp,
  NodeDefinition,
  SerializedGraph,
} from '../../sdk/types';
import type { RefBindings } from '../lesson/refs';
import type { ToolSpec } from '../llm/wire';

/**
 * The tools the build loop offers, and the results it answers them with.
 *
 * Two things about the vocabulary are deliberate and neither is an oversight.
 *
 * `clear_graph` and `auto_layout` are NOT offered. The host's reducer accepts
 * both, but emptying the canvas and choosing the layout are the plugin's
 * decisions: a model that clears the graph on turn nine throws away eight
 * turns of work it can no longer see, and a model that lays the graph out
 * moves nodes the screenshot pass has already framed.
 *
 * `position` is not offered either, for the same reason from the other end.
 * The lesson's screenshots are cropped from coordinates this plugin assigns,
 * so geometry has to stay with the plugin — the reducer staggers new nodes on
 * its own, and the plugin lays the finished graph out properly afterwards.
 */

/**
 * The most operations one batch may carry.
 *
 * A batch is one undo step and one round trip, so bigger batches are cheaper.
 * The ceiling is about self-correction rather than cost: every op after a
 * mistake is applied against a canvas the model was wrong about, and forty is
 * already a whole subgraph's worth of work to review at once.
 */
export const MAX_OPS_PER_BATCH = 40;

/** The five operations a model may ask for, in the order they are listed. */
const OPS_WITH_REMOVAL = [
  'add_node', 'connect', 'set_params', 'remove_node', 'remove_edge',
] as const;

export interface ToolOptions {
  /**
   * Whether `remove_node` and `remove_edge` are on the menu.
   *
   * Taken away for a few turns when the canvas starts oscillating: with no way
   * to undo, the only move left is a forward one, which is exactly what a
   * model stuck in an add-remove loop needs to be forced into.
   */
  allowRemoval?: boolean;
}

export function buildToolSpecs(options: ToolOptions = {}): ToolSpec[] {
  const { allowRemoval = true } = options;
  const ops = allowRemoval
    ? [...OPS_WITH_REMOVAL]
    : OPS_WITH_REMOVAL.filter((op) => !op.startsWith('remove_'));

  return [
    {
      name: 'apply_graph_ops',
      description:
        'Apply a batch of operations to the canvas. Failing operations are skipped and '
        + 'reported one by one; the rest of the batch still applies, so read the errors and '
        + 'fix only what failed. The result tells you what is on the canvas afterwards.',
      input_schema: {
        type: 'object',
        properties: {
          rationale: {
            type: 'string',
            description: 'One sentence: what this batch is building and why.',
          },
          ops: {
            type: 'array',
            maxItems: MAX_OPS_PER_BATCH,
            items: {
              type: 'object',
              properties: {
                op: { type: 'string', enum: ops },
                node_type: {
                  type: 'string',
                  description:
                    'add_node: the node type, spelled exactly as the catalog spells it, '
                    + 'including any pack prefix such as "foundations:Edu-KNN".',
                },
                ref: {
                  type: 'string',
                  description:
                    'add_node: your own name for this node, e.g. "conv1". Use it in later '
                    + 'operations and in later batches instead of a node id.',
                },
                params: {
                  type: 'object',
                  description: 'add_node or set_params: parameter names to values.',
                },
                node_id: { type: 'string', description: 'set_params or remove_node: a ref.' },
                source: { type: 'string', description: 'connect or remove_edge: the source ref.' },
                source_handle: { type: 'string', description: 'The output port name on the source.' },
                target: { type: 'string', description: 'connect or remove_edge: the target ref.' },
                target_handle: { type: 'string', description: 'The input port name on the target.' },
              },
              required: ['op'],
            },
          },
        },
        required: ['rationale', 'ops'],
      },
    },
    {
      name: 'validate_graph',
      description:
        'Ask the server to check the whole graph. Returns every problem at once, not just '
        + 'the first. Call it whenever you think the graph is finished.',
      input_schema: { type: 'object', properties: {} },
    },
    {
      name: 'lookup_nodes',
      description:
        'Read the full definition of node types you are about to use: every parameter with '
        + 'its type, default, range and options, and every port. The catalog lines are '
        + 'shortened and may have dropped parameters.',
      input_schema: {
        type: 'object',
        properties: {
          names: {
            type: 'array',
            items: { type: 'string' },
            description: 'Node types, spelled exactly as the catalog spells them.',
          },
        },
        required: ['names'],
      },
    },
    {
      name: 'finish',
      description:
        'Declare the graph finished. Only accepted once the graph has validated with no '
        + 'errors AND has been run successfully; otherwise you will be told what is still '
        + 'missing and the build continues.',
      input_schema: {
        type: 'object',
        properties: {
          summary: {
            type: 'string',
            description: 'A few sentences: what the graph does, for the teacher who asked.',
          },
        },
        required: ['summary'],
      },
    },
  ];
}

export interface ApplyArgs {
  /** One sentence for whoever is watching the build. Never load-bearing. */
  rationale: string;
  /** In ref-space. The caller rewrites these before the host sees them. */
  ops: GraphOp[];
}

export type ParseResult<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

/** Which fields each operation cannot do without, checked before the host sees it. */
const REQUIRED_FIELDS: Record<string, readonly string[]> = {
  add_node: ['node_type', 'ref'],
  connect: ['source', 'source_handle', 'target', 'target_handle'],
  set_params: ['node_id', 'params'],
  remove_node: ['node_id'],
  remove_edge: ['source', 'target'],
};

/**
 * Turn the model's tool arguments into operations, or into one sentence saying
 * why not.
 *
 * A JSON Schema is a request rather than a guarantee — providers differ in how
 * hard they enforce one, and none of them enforce the parts that matter here —
 * so everything the schema asks for is checked again on arrival. The refusals
 * are worded to be acted on, because they are handed straight back as the tool
 * result: which operation, which index, which field.
 *
 * The whole batch is refused when any operation is malformed, unlike the
 * host's reducer, which skips the bad one and applies the rest. The difference
 * is what is knowable: the reducer's failures are semantic (no such port, bad
 * parameter) and the model needs the rest of the batch applied to see them,
 * while a missing field means the model's own picture of the batch is wrong
 * and applying part of it makes that worse.
 */
export function parseApplyArgs(
  args: Record<string, unknown>,
  options: ToolOptions = {},
): ParseResult<ApplyArgs> {
  const { allowRemoval = true } = options;
  const allowed = allowRemoval
    ? [...OPS_WITH_REMOVAL]
    : OPS_WITH_REMOVAL.filter((op) => !op.startsWith('remove_'));

  const raw = args.ops;
  if (!Array.isArray(raw)) {
    return refuse("'ops' is missing, or is not an array of operations.");
  }
  if (raw.length === 0) {
    return refuse('The batch is empty. Send the operations you want applied, or call a different tool.');
  }
  if (raw.length > MAX_OPS_PER_BATCH) {
    return refuse(
      `The batch has ${raw.length} operations and at most ${MAX_OPS_PER_BATCH} are accepted. `
      + 'Send it in several smaller batches.',
    );
  }

  const ops: GraphOp[] = [];
  for (const [index, entry] of raw.entries()) {
    if (typeof entry !== 'object' || entry === null) {
      return refuse(`Operation ${index} is not an object.`);
    }
    const op = entry as Record<string, unknown>;
    const name = op.op;

    if (typeof name !== 'string' || !allowed.includes(name as typeof OPS_WITH_REMOVAL[number])) {
      // Naming what IS allowed matters more than naming what was not: a model
      // reaching for `clear_graph` has a goal, and the list is what lets it
      // find another way to reach it on this turn instead of the next one.
      return refuse(
        `Operation ${index} asks for '${String(name)}', which is not available. `
        + `Available operations: ${allowed.join(', ')}.`,
      );
    }

    const missing = (REQUIRED_FIELDS[name] ?? []).filter((field) => op[field] === undefined);
    if (missing.length > 0) {
      return refuse(
        `Operation ${index} ('${name}') is missing ${missing.map((f) => `'${f}'`).join(' and ')}.`,
      );
    }

    ops.push(pickFields(name, op));
  }

  // Deliberately not required. The rationale is for the teacher watching the
  // build scroll past; refusing a correct batch because the sentence
  // explaining it is missing would spend a turn on nothing.
  const rationale = typeof args.rationale === 'string' ? args.rationale : '';
  return { ok: true, value: { rationale, ops } };
}

/**
 * Copy across the fields this operation is defined by, and nothing else.
 *
 * Rebuilt field by field rather than spread, so that anything the model
 * invented is dropped here rather than travelling to the host. `position` is
 * the one that matters: it is not in the schema, models send it anyway out of
 * habit, and one that got through would put a node somewhere the plugin did
 * not choose — which the screenshot framing then has to live with.
 */
function pickFields(name: string, op: Record<string, unknown>): GraphOp {
  switch (name) {
    case 'add_node':
      return {
        op: 'add_node',
        node_type: String(op.node_type),
        ref: String(op.ref),
        ...(isRecord(op.params) ? { params: op.params } : {}),
      };
    case 'connect':
      return {
        op: 'connect',
        source: String(op.source),
        source_handle: String(op.source_handle),
        target: String(op.target),
        target_handle: String(op.target_handle),
      };
    case 'set_params':
      return {
        op: 'set_params',
        node_id: String(op.node_id),
        params: isRecord(op.params) ? op.params : {},
      };
    case 'remove_node':
      return { op: 'remove_node', node_id: String(op.node_id) };
    default:
      return {
        op: 'remove_edge',
        source: String(op.source),
        target: String(op.target),
        // Optional in the host's reducer, where leaving them out means "every
        // edge between these two nodes". Passed through only when given, so
        // that meaning survives.
        ...(op.source_handle === undefined ? {} : { source_handle: String(op.source_handle) }),
        ...(op.target_handle === undefined ? {} : { target_handle: String(op.target_handle) }),
      };
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function refuse(error: string): ParseResult<never> {
  return { ok: false, error };
}

export interface GraphSummary {
  nodes: number;
  edges: number;
  /** The model's own names for the nodes that are still on the canvas. */
  refs: string[];
  /** e.g. `conv1 (Conv2d) input 'tensor'` — one line per empty required port. */
  unconnected_required: string[];
}

export interface ApplyReport {
  ok: boolean;
  applied: number;
  failed: number;
  /** Index into the batch the model sent, and the host's message unchanged. */
  errors: { index: number; error: string }[];
  graph_summary: GraphSummary;
}

/**
 * Everything the caller knows that the three positional arguments do not
 * carry. Both members are optional so the report degrades rather than fails,
 * and the build loop always supplies both.
 */
export interface ApplyReportContext {
  /**
   * Needed to say which inputs are required. Without it the unconnected list
   * is empty, which is honest — the alternative is guessing at which ports a
   * node type insists on.
   */
  definitions?: NodeDefinition[];
  /**
   * ref -> real node id, accumulated across every batch of this build.
   *
   * The host's own ref table lives and dies inside one `applyOperations` call,
   * so it can only name what this batch created. The model names nodes it
   * created eight turns ago, and this is the map that covers them.
   */
  bindings?: RefBindings;
}

/**
 * The tool result for `apply_graph_ops` — which is where self-correction
 * actually happens.
 *
 * The host's reducer skips a failing operation and carries on with the rest of
 * the batch, so a partly-applied batch is the normal case rather than an edge
 * one. That makes two things load-bearing here.
 *
 * The errors are passed through WORD FOR WORD. The reducer's messages are
 * written to be acted on — "'Start' has no output 'out'; outputs: trigger"
 * contains the question and the answer — and paraphrasing them into "the
 * connection failed" costs the model the round trip it would take to find out
 * what this already told it.
 *
 * The summary describes THE CANVAS, not the batch. A model reading back its
 * own intentions has no way to notice that two of its five operations were
 * skipped, and would go on to build on nodes that are not there.
 */
export function describeApplyResult(
  result: ApplyResult,
  ops: GraphOp[],
  graph: SerializedGraph,
  context: ApplyReportContext = {},
): ApplyReport {
  const failures = result.results.filter((entry) => !entry.ok);

  return {
    ok: failures.length === 0,
    applied: result.results.length - failures.length,
    failed: failures.length,
    errors: failures.map((entry) => ({
      index: entry.index,
      // The fallback only fires if the host ever reports a failure with no
      // message — every path in its reducer sets one today — and naming the
      // operation is the least that can be salvaged if one ever does not.
      error: entry.error
        ?? `the canvas refused this ${ops[entry.index]?.op ?? 'operation'} without saying why`,
    })),
    graph_summary: {
      // From the graph rather than from `result.node_count`, which counts the
      // canvas the reducer was working on. They agree today, and the graph is
      // the thing the next batch will be applied to either way.
      nodes: graph.nodes.length,
      edges: graph.edges.length,
      refs: liveRefs(graph, context.bindings),
      unconnected_required: unconnectedRequired(graph, context),
    },
  };
}

/**
 * The refs that still name a node, in the order the model introduced them.
 *
 * Filtered against the graph on purpose. A ref whose node was removed — by the
 * model, or by a `remove_node` that took its edges with it — would otherwise
 * be offered back as usable, and the model would spend a batch wiring to it.
 */
function liveRefs(graph: SerializedGraph, bindings?: RefBindings): string[] {
  if (!bindings) return [];
  const live = new Set(graph.nodes.map((node) => node.id));
  return [...bindings.entries()]
    .filter(([, id]) => live.has(id))
    .map(([ref]) => ref);
}

/**
 * Required input ports with nothing wired into them.
 *
 * This is the one shape that gets all the way past the reducer and still fails
 * later: every operation succeeded, the graph looks built, and the server
 * refuses it — or worse, the run starts and dies partway through. Nothing in
 * the tool result would otherwise mention it, because no individual operation
 * did anything wrong.
 */
function unconnectedRequired(
  graph: SerializedGraph,
  context: ApplyReportContext,
): string[] {
  const { definitions, bindings } = context;
  if (!definitions || definitions.length === 0) return [];

  const byType = new Map(definitions.map((definition) => [definition.node_name, definition]));
  const filled = new Set(graph.edges.map((edge) => `${edge.target}\0${edge.targetHandle}`));
  const nameOf = new Map([...(bindings ?? new Map())].map(([ref, id]) => [id, ref]));

  const findings: string[] = [];
  for (const node of graph.nodes) {
    const definition = byType.get(node.type);
    if (!definition) continue;
    for (const input of definition.inputs) {
      if (input.optional) continue;
      if (filled.has(`${node.id}\0${input.name}`)) continue;
      // The ref when there is one: the model gave the node that name and has
      // no way to recognise the id the canvas minted for it.
      const name = nameOf.get(node.id) ?? node.id;
      findings.push(`${name} (${node.type}) input '${input.name}'`);
    }
  }
  return findings;
}
