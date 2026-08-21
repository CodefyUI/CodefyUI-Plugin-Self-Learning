/**
 * The structural traps nothing else in the stack catches.
 *
 * A graph reaching this module has already passed `applyOperations`, the
 * backend validator, and a real run, so almost everything wrong with it is
 * already gone. What remains is the small set of shapes that slip through
 * BOTH validators and still cannot be taught — and each one is here because
 * of a specific hole in a specific host file, cited on the rule that covers
 * it, rather than because it seemed likely.
 *
 * Findings are advisory: they describe a graph, not a decomposition, and the
 * caller decides whether to refuse the lesson or ask the agent to rebuild.
 */
import type { NodeDefinition, SerializedGraph } from '../../sdk/types';

export interface LintFinding {
  code: 'trigger-source' | 'dynamic-ports';
  message: string;
  nodeIds: string[];
}

/**
 * The one node type that renders an output handle with id `trigger`.
 *
 * The serialized `type` of a node is its `node_name` (the editor writes
 * `data.type`), so this is an exact string rather than a family: a plugin node
 * called `myplugin:Start` renders through the plugin bridge and has no trigger
 * handle at all.
 */
const START_NODE_TYPE = 'Start';

/** The handle id every trigger edge leaves from. */
const TRIGGER_HANDLE = 'trigger';

export function lintGraph(graph: SerializedGraph, definitions?: NodeDefinition[]): LintFinding[] {
  return [...lintTriggerSources(graph, definitions), ...lintDynamicPorts(graph)];
}

/**
 * Node types whose PORT COUNT is driven by a parameter, with the parameter
 * named, so a message can say which knob is the problem.
 *
 * The first three are the ones the editor mirrors in `resolveDynamicInputs` /
 * `resolveDynamicOutputs` (`frontend/src/utils/index.ts`), and they are the
 * ones the rule below was written for: the card renders the LIVE port list
 * while `plugins/ops.ts` validates a `connect` against the STATIC definition,
 * so an edge can pass every validator and still be drawn to a handle that is
 * not there.
 *
 * `DataMixDataset` is included even though the editor does not mirror it,
 * because it is the same hazard from the other side: the backend resolves
 * `corpus_1..N` from `sources`, the editor knows nothing about that, and the
 * catalog definition it renders and validates against is frozen at the default
 * count. Either way the node's real ports and its apparent ports disagree, and
 * a lesson that teaches somebody to wire it up would be teaching a shape that
 * does not hold.
 *
 * Exported so the agent prompt can subtract these from the catalog it offers
 * the model: refusing a graph is a worse experience than never producing one.
 */
const DYNAMIC_PORT_NODES: readonly { type: string; params: readonly string[] }[] = [
  { type: 'Split', params: ['chunks'] },
  { type: 'PythonScript', params: ['input_ports', 'output_ports'] },
  { type: 'ComposeTransform', params: ['steps'] },
  { type: 'DataMixDataset', params: ['sources'] },
];

/**
 * Node types whose port COUNT is driven by a parameter. Exported so the agent
 * prompt can exclude them from the catalog it offers the model.
 */
export const DYNAMIC_PORT_NODE_TYPES: readonly string[] = DYNAMIC_PORT_NODES.map(
  (entry) => entry.type,
);

/**
 * Any node whose ports are param-driven, wherever it came from.
 *
 * Matched on the BARE type name, after any plugin namespace: a plugin that
 * ships its own `Split` is resolved by the editor's own `bareName`, so it hits
 * exactly the same divergence and has to be caught the same way.
 *
 * Version 1 excludes these from lessons outright rather than trying to teach
 * around them. Teaching one correctly would mean modelling the live port set
 * in the lesson replay as well as in the editor, which is a second copy of a
 * rule that already exists in two places.
 */
function lintDynamicPorts(graph: SerializedGraph): LintFinding[] {
  const byType = new Map(DYNAMIC_PORT_NODES.map((entry) => [entry.type, entry]));
  const findings: LintFinding[] = [];

  for (const node of graph.nodes) {
    const entry = byType.get(bareTypeName(node.type));
    if (!entry) continue;
    findings.push({
      code: 'dynamic-ports',
      message:
        `Node ${node.id} (${node.type}) takes its port count from `
        + `${entry.params.map((param) => `'${param}'`).join(' and ')}, so its ports are not `
        + 'what the catalog definition says they are. Lessons cannot use it yet.',
      nodeIds: [node.id],
    });
  }

  return findings;
}

/** "foundations:Split" -> "Split"; an unqualified name is returned as is. */
function bareTypeName(type: string): string {
  const at = type.lastIndexOf(':');
  return at >= 0 ? type.slice(at + 1) : type;
}

/**
 * A trigger edge leaving a node that has no trigger handle to leave from.
 *
 * Both validators wave this through, from opposite directions. In the editor,
 * `frontend/src/plugins/ops.ts` sets `isTrigger` from `source_handle ===
 * 'trigger'` and then skips the entire port-and-type block, so a `connect`
 * from any node at all succeeds. On the server,
 * `backend/app/core/graph_engine.py` opens its edge loop with `continue` for
 * trigger edges, because they are control flow rather than data. Between them
 * nothing ever asks whether the source can emit a trigger.
 *
 * Only `StartNode.tsx` renders `<Handle id="trigger">`. Every other card gets
 * its output handles from its port names, so the edge is drawn from a point on
 * the node that does not exist — a wire hanging off the side of a Conv2d. The
 * graph still runs, which is what makes this worth catching here: a lesson
 * would teach the student to draw it.
 *
 * `definitions`, when the caller has them, makes the test exact instead of
 * nominal: a card renders one source handle per output port, named after the
 * port, so a node whose definition declares an output literally called
 * `trigger` does have somewhere for the wire to start. No first-party node
 * does today — `Start` is the only backend node with a TRIGGER port — but the
 * check should be about what the node renders, not about what it is called.
 */
function lintTriggerSources(
  graph: SerializedGraph,
  definitions?: NodeDefinition[],
): LintFinding[] {
  const typeOf = new Map(graph.nodes.map((node) => [node.id, node.type]));
  const emitsTrigger = new Set<string>([START_NODE_TYPE]);
  for (const definition of definitions ?? []) {
    if (definition.outputs.some((output) => output.name === TRIGGER_HANDLE)) {
      emitsTrigger.add(definition.node_name);
    }
  }

  const findings: LintFinding[] = [];
  const seen = new Set<string>();
  for (const edge of graph.edges) {
    if (edge.sourceHandle !== TRIGGER_HANDLE) continue;
    const type = typeOf.get(edge.source);
    if (type === undefined || emitsTrigger.has(type)) continue;
    if (seen.has(edge.source)) continue;
    seen.add(edge.source);

    findings.push({
      code: 'trigger-source',
      message:
        `Node ${edge.source} (${type}) is the source of a trigger edge, but only `
        + `${START_NODE_TYPE} draws a trigger handle, so the wire starts from a `
        + 'point that is not on the node. Neither validator rejects it.',
      nodeIds: [edge.source],
    });
  }

  return findings;
}
