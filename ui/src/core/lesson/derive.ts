/**
 * Turns a grouping of the finished graph into the ops each lesson step applies.
 *
 * The LLM is never asked to write a step's graph operations. It is handed the
 * graph that was already validated and run, and answers with an ordering of the
 * nodes in it: step 1 introduces these three, step 2 those two. Everything a
 * step actually does to the canvas is derived here from the proven graph, which
 * is what makes replaying a lesson reproduce a graph that is known to work
 * rather than one the model believes would.
 *
 * Two consequences shape the emitted ops. Every add_node carries the node's
 * final coordinates, so the canvas grows in place across the screenshots instead
 * of reshuffling under the reader. And nothing is ever removed: a lesson is
 * built forward from an empty canvas, so a grouping that would need a deletion
 * is rejected rather than patched up.
 */
import type { GraphOp, SerializedGraph, SerializedGraphNode } from '../../sdk/types';
import type { NodeRef } from './types';

export interface PartitionGroup {
  /** The nodes this step introduces, in the order they should be added. */
  refs: NodeRef[];
  /** Parameters deliberately deferred to this step rather than set at add time. */
  setParams?: { ref: NodeRef; keys: string[] }[];
}

export interface DeriveInput {
  graph: SerializedGraph;
  /** ref -> node id in `graph`. From refs.ts planRefs().byRef. */
  byRef: Record<NodeRef, string>;
  groups: PartitionGroup[];
}

export interface DerivedStep {
  ops: GraphOp[];
  /** Refs this step adds, in add order. */
  introduces: NodeRef[];
  /** Refs whose params this step reveals via set_params. */
  reveals: NodeRef[];
}

/**
 * The handle pair the host reducer recognizes as a trigger edge. It keys off the
 * source handle alone, skips port and type checking, and writes the target
 * handle itself, so both are stated rather than copied out of the graph.
 */
const TRIGGER_SOURCE_HANDLE = 'trigger';
const TRIGGER_TARGET_HANDLE = '__trigger';

export function opsForPartition(input: DeriveInput): DerivedStep[] {
  const { graph, byRef, groups } = input;
  const nodeById = new Map(graph.nodes.map((n) => [n.id, n]));

  const problems: string[] = [];

  // A bad ref is named once however many places it appears in: the repair turn
  // should read as a list of mistakes, not a list of sightings.
  const alreadyNamed = new Set<NodeRef>();
  const resolve = (ref: NodeRef): SerializedGraphNode | null => {
    const id = byRef[ref];
    const node = id === undefined ? undefined : nodeById.get(id);
    if (node) return node;
    if (!alreadyNamed.has(ref)) {
      alreadyNamed.add(ref);
      problems.push(
        id === undefined
          ? `ref '${ref}' is not one of the graph's refs; they are: ${Object.keys(byRef).join(', ') || '(none)'}`
          : `ref '${ref}' points at node id '${id}', which is not in the proven graph`,
      );
    }
    return null;
  };

  const groupOfNode = new Map<string, number>();
  const refOfNode = new Map<string, NodeRef>();
  const coverage = new Map<string, { ref: NodeRef; group: number }[]>();
  groups.forEach((group, index) => {
    for (const ref of group.refs) {
      const node = resolve(ref);
      if (!node) continue;
      groupOfNode.set(node.id, index);
      refOfNode.set(node.id, ref);
      coverage.set(node.id, [...(coverage.get(node.id) ?? []), { ref, group: index }]);
    }
  });

  for (const node of graph.nodes) {
    const covered = coverage.get(node.id) ?? [];
    if (covered.length === 0) {
      problems.push(
        `node '${node.id}' (${node.type}) is in the proven graph but no group introduces it`,
      );
    } else if (covered.length > 1) {
      // Group numbers are 1-based here and nowhere else: these strings are read
      // by a model that was asked for step 1, step 2, step 3.
      const where = covered.map((c) => `'${c.ref}' in group ${c.group + 1}`).join(', ');
      problems.push(
        `node '${node.id}' (${node.type}) is introduced by more than one group: ${where}`,
      );
    }
  }

  // With every node in exactly one group, the only way an edge can fail to map
  // onto a step is by reaching outside the graph — which would otherwise surface
  // as a crash deep in the emit loop rather than as something a caller can fix.
  for (const edge of graph.edges) {
    for (const end of [edge.source, edge.target]) {
      if (!nodeById.has(end)) {
        problems.push(
          `edge '${edge.id}' reaches node '${end}', which is not in the proven graph`,
        );
      }
    }
  }

  groups.forEach((group, index) => {
    for (const entry of group.setParams ?? []) {
      const node = resolve(entry.ref);
      if (!node) continue;
      // Revealing a parameter before its node is on the canvas is not something
      // ordering can fix at emit time: the node simply is not there yet.
      const introducedAt = groupOfNode.get(node.id);
      if (introducedAt !== undefined && introducedAt > index) {
        const keys = entry.keys.map((k) => `'${k}'`).join(', ');
        problems.push(
          `group ${index + 1} reveals ${keys} of ref '${entry.ref}', but '${entry.ref}' `
            + `is not introduced until group ${introducedAt + 1}`,
        );
      }
      for (const key of entry.keys) {
        // Deferring a key the node never had would silently reveal `undefined`
        // and teach a parameter that does not exist, so it is a hard error.
        if (!Object.prototype.hasOwnProperty.call(node.data.params, key)) {
          const has = Object.keys(node.data.params).join(', ') || '(none)';
          problems.push(
            `group ${index + 1} defers parameter '${key}' of ref '${entry.ref}' (node '${node.id}'), `
              + `but that node has no such parameter; it has: ${has}`,
          );
        }
      }
    }
  });

  if (problems.length > 0) throw new DeriveError(problems);

  // A key a later step reveals has to be missing from the add that comes first,
  // so the whole deferral set is needed before any add_node is written.
  const deferred = new Map<NodeRef, Set<string>>();
  for (const group of groups) {
    for (const entry of group.setParams ?? []) {
      const keys = deferred.get(entry.ref) ?? new Set<string>();
      for (const key of entry.keys) keys.add(key);
      deferred.set(entry.ref, keys);
    }
  }

  const steps: DerivedStep[] = groups.map((group) => {
    const ops: GraphOp[] = group.refs.map((ref) => {
      const node = nodeById.get(byRef[ref]!)!;
      const held = deferred.get(ref);
      const params = Object.fromEntries(
        Object.entries(node.data.params).filter(([key]) => !held?.has(key)),
      );
      const add: GraphOp = {
        op: 'add_node',
        ref,
        node_type: node.type,
        position: { x: node.position.x, y: node.position.y },
      };
      // An empty params object would read, in a printed lesson, as a node whose
      // parameters were deliberately blanked. Say nothing instead.
      if (Object.keys(params).length > 0) add.params = params;
      return add;
    });

    // Reveals sit between the adds and the wiring: a step reads as create the
    // nodes, configure them, then connect them, and a same-group deferral still
    // lands after the add_node that declared its ref.
    const reveals: NodeRef[] = [];
    for (const entry of group.setParams ?? []) {
      const node = nodeById.get(byRef[entry.ref]!)!;
      ops.push({
        op: 'set_params',
        node_id: entry.ref,
        params: Object.fromEntries(entry.keys.map((key) => [key, node.data.params[key]])),
      });
      if (!reveals.includes(entry.ref)) reveals.push(entry.ref);
    }

    return { ops, introduces: [...group.refs], reveals };
  });

  for (const edge of graph.edges) {
    const at = Math.max(groupOfNode.get(edge.source)!, groupOfNode.get(edge.target)!);
    // A trigger edge is identified by its source handle alone: the declared
    // edge type carries no marker, and the host reducer overrides the target
    // handle anyway, so both ends are re-stated rather than copied.
    const isTrigger = edge.sourceHandle === TRIGGER_SOURCE_HANDLE;
    steps[at]!.ops.push({
      op: 'connect',
      source: refOfNode.get(edge.source)!,
      source_handle: edge.sourceHandle,
      target: refOfNode.get(edge.target)!,
      target_handle: isTrigger ? TRIGGER_TARGET_HANDLE : edge.targetHandle,
    });
  }

  return steps;
}

/**
 * Every reason this grouping cannot be turned into steps, in one throw.
 *
 * The problems are fed straight back to the model as a repair turn, so they
 * name the offending ref or node id rather than describing the rule, and they
 * arrive together: one round trip per repair, not one per mistake.
 */
export class DeriveError extends Error {
  readonly problems: string[];

  constructor(problems: string[]) {
    super(`cannot derive lesson steps from this grouping:\n- ${problems.join('\n- ')}`);
    this.name = 'DeriveError';
    this.problems = problems;
  }
}
