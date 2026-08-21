/**
 * Refs: the names a lesson uses for nodes, and the machinery that turns them
 * back into whatever the live canvas calls those nodes today.
 *
 * A real node id is a `crypto.randomUUID()` minted when the node is added, so
 * it is different every time a lesson is replayed and can never appear in a
 * lesson document. Everything a lesson says about a node it says through a
 * ref; this module assigns those refs (`planRefs`), swaps them for real ids on
 * the way out (`rewriteOps`), and learns the ids on the way back
 * (`absorbRefs`).
 */
import type { ApplyResult, GraphOp, SerializedGraph } from '../../sdk/types';
import type { NodeRef } from './types';

export interface RefTable {
  /** node id in the source graph -> the lesson's stable ref */
  byNodeId: Record<string, NodeRef>;
  /** the lesson's stable ref -> node id in the source graph */
  byRef: Record<NodeRef, string>;
}

/**
 * Turn a node type into the readable half of a ref.
 *
 * Plugin node types are namespaced as `pack:NodeName`. Which pack a node came
 * from is an install detail the student never sees on the canvas, so only the
 * name after the colon survives into the ref — `foundations:Edu-KNN` teaches
 * as `edu_knn`, not `foundations_edu_knn`.
 */
function slugFor(nodeType: string): string {
  const bare = nodeType.slice(nodeType.lastIndexOf(':') + 1);
  const slug = bare
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  // A node type is free to be `3DConv` or to be nothing but punctuation; a ref
  // is not, because it has to keep working when a downstream export writes it
  // out as a Python variable.
  if (!slug) return 'node';
  return /^[a-z]/.test(slug) ? slug : `n_${slug}`;
}

/** Assign a stable, readable, collision-free ref to every node in a graph. */
export function planRefs(graph: SerializedGraph): RefTable {
  // Null-prototype, and occupancy tracked in a Set rather than by `in`.
  // A plugin author may name a node `Constructor` or `ToString`, and on a
  // plain object those slugs are already truthy: the ref would be needlessly
  // suffixed, and worse, a caller asking `byRef[someUnknownRef]` would get
  // Object.prototype.toString back instead of undefined and sail straight
  // past its own unknown-ref check.
  const byNodeId = Object.create(null) as Record<string, NodeRef>;
  const byRef = Object.create(null) as Record<NodeRef, string>;
  const taken = new Set<NodeRef>();
  // How far the numbering for each slug has got, so a graph with fifty Linear
  // nodes does not rescan the taken names fifty times.
  const lastSuffix = new Map<string, number>();

  // Array order, never Object.keys order: the ref a node gets has to be the
  // same on the teacher's machine and in the archive they hand out, and the
  // node array is the only ordering a SerializedGraph actually promises.
  for (const node of graph.nodes) {
    const base = slugFor(node.type);
    let suffix = lastSuffix.get(base) ?? 1;
    let ref = base;
    while (taken.has(ref)) {
      suffix += 1;
      ref = `${base}_${suffix}`;
    }
    lastSuffix.set(base, suffix);
    taken.add(ref);

    byNodeId[node.id] = ref;
    byRef[ref] = node.id;
  }

  return { byNodeId, byRef };
}

/** ref -> the REAL node id the live canvas gave it, accumulated across batches. */
export type RefBindings = Map<NodeRef, string>;

/**
 * Rewrite one batch from ref-space into whatever the reducer can resolve.
 *
 * The host's ref table is created fresh inside every applyOperations call and
 * is filled only by the add_node ops of that same call, so a ref declared in
 * step 2 means nothing to the reducer in step 5 — it falls through to an id
 * lookup, finds no such node, and the op fails. Carrying our own bindings
 * across batches and substituting here is what makes a lesson replayable at
 * all.
 */
export function rewriteOps(ops: GraphOp[], bindings: RefBindings): GraphOp[] {
  // Collected from the whole batch before rewriting any of it. Whether an
  // add_node comes before or after the op that uses its ref is the reducer's
  // business — it will report that itself, in terms the author can act on,
  // and guessing at it here would only turn a clear error into a confusing
  // one about an unbound ref.
  const introducedHere = new Set<NodeRef>();
  for (const op of ops) {
    if (op.op === 'add_node' && op.ref) introducedHere.add(op.ref);
  }

  const resolve = (reference: string, index: number, opName: string): string => {
    if (introducedHere.has(reference)) return reference;
    const bound = bindings.get(reference);
    if (bound !== undefined) return bound;
    // Throwing loses the whole batch, which is the point: the alternative is
    // the reducer adding half a step's nodes and then failing the connect,
    // leaving the student with a canvas they did not build and have to undo.
    throw new Error(
      `op ${index} (${opName}) names '${reference}', which no batch has bound to a `
        + 'real node id; refusing the batch rather than half-applying it',
    );
  };

  return ops.map((op, index): GraphOp => {
    switch (op.op) {
      case 'connect':
        return {
          ...op,
          source: resolve(op.source, index, op.op),
          target: resolve(op.target, index, op.op),
        };
      case 'set_params':
      case 'remove_node':
        return { ...op, node_id: resolve(op.node_id, index, op.op) };
      case 'remove_edge':
        return {
          ...op,
          source: resolve(op.source, index, op.op),
          target: resolve(op.target, index, op.op),
        };
      // add_node NAMES a ref rather than referring to one, and clear_graph and
      // auto_layout say nothing about individual nodes at all; they still get
      // copied so a caller can never reach the input array through the output.
      case 'add_node':
      case 'clear_graph':
      case 'auto_layout':
        return { ...op };
    }
  });
}

/** Record ref -> real id for every ref this batch introduced. */
export function absorbRefs(
  ops: GraphOp[],
  result: ApplyResult,
  bindings: RefBindings,
): void {
  const byIndex = new Map(result.results.map((r) => [r.index, r]));

  ops.forEach((op, index) => {
    if (op.op !== 'add_node' || !op.ref) return;
    // A refused add_node leaves nothing on the canvas, so binding its ref
    // would let a later batch wire an edge to a node that does not exist.
    // Better that the later batch throws and names the ref.
    const outcome = byIndex.get(index);
    if (outcome && !outcome.ok) return;
    // The host answers twice — its own ref table, and the node_id on the
    // op's result. They agree today; taking the table first and the result
    // second means we keep a binding even if one of the two goes quiet.
    const id = result.refs[op.ref] ?? outcome?.node_id;
    if (id !== undefined) bindings.set(op.ref, id);
  });
}
