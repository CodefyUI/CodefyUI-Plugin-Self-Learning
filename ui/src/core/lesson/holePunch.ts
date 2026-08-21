/**
 * Punching the holes: turning a graph that works into a starter graph that
 * deliberately does not.
 *
 * Every hands-on lesson in the textbook this plugin serves is taught the same
 * way — the student is handed a canvas with gaps in it and has to put the
 * missing nodes back and wire them up. So the exercise is not an afterthought
 * of the lesson, it IS the lesson, and which nodes become the gaps decides
 * whether the student learns an idea or just plays spot-the-difference.
 *
 * The three functions here are one round trip. `pickHoles` chooses the gaps,
 * `punchHoles` cuts them out and writes down the answer, and `verifyHoles`
 * puts the answer back and checks it lands on the graph we started from. That
 * last one is why any of this can be trusted: a hole set that cannot be
 * restored is a broken exercise, and we find that out here rather than in a
 * classroom.
 */
import type { SerializedGraph } from '../../sdk/types';
import type { NodeRef, RemovedEdge, RemovedNode } from './types';
import type { RefTable } from './refs';

export interface HolePunchOptions {
  /** How many nodes to remove. Clamped to 2..4. */
  count?: number;
  /** Node types that must never become a gap, beyond the built-in refusals. */
  protect?: readonly string[];
}

/**
 * The entry point is never a gap. A graph with no Start cannot even be
 * validated, so removing it turns every OTHER gap into the same single error:
 * the student presses run, is told the graph has no entry point, and learns
 * nothing about the node they were actually meant to think about.
 */
const REFUSED_TYPES = new Set(['Start']);

/** "foundations:Edu-KNN" -> "Edu-KNN"; an unqualified name is returned as is. */
function bareTypeName(type: string): string {
  const at = type.lastIndexOf(':');
  return at >= 0 ? type.slice(at + 1) : type;
}

/** Choose which nodes to turn into gaps. Deterministic for a given graph. */
export function pickHoles(
  graph: SerializedGraph,
  refs: RefTable,
  order: string[],
  opts: HolePunchOptions = {},
): NodeRef[] {
  const count = clampCount(opts.count);
  const nodeById = new Map(graph.nodes.map((n) => [n.id, n]));
  const degrees = incidentEdges(graph);
  // Compared on the BARE name, so 'Optimizer' protects 'foundations:Optimizer'
  // and the other way round. That is deliberately over-inclusive: a caller can
  // only lose an exercise it would rather have had, never a node it asked to
  // keep, and the pack prefix is an install detail the student never sees.
  const protectedTypes = new Set((opts.protect ?? []).map(bareTypeName));

  const candidates: Candidate[] = [];
  order.forEach((id, at) => {
    const node = nodeById.get(id);
    if (node === undefined) return;
    if (REFUSED_TYPES.has(bareTypeName(node.type))) return;
    if (protectedTypes.has(bareTypeName(node.type))) return;
    // Never the LAST node either. A student needs to see where the pipeline
    // ends up; with the far end blanked out the canvas no longer says what the
    // lesson was building towards, and the gap has nothing after it to be
    // judged against.
    if (at === order.length - 1) return;
    const ref = refs.byNodeId[id];
    if (ref === undefined) return;
    candidates.push({ ref, at, edges: degrees.get(id) ?? 0 });
  });

  return select(candidates, count, order.length);
}

/** A node that MAY become a gap, with everything the choice is made on. */
interface Candidate {
  ref: NodeRef;
  /** Where it sits in the build order. */
  at: number;
  /** How many edges touch it, either end. */
  edges: number;
}

/** node id -> how many edges touch it, counting both ends. */
function incidentEdges(graph: SerializedGraph): Map<string, number> {
  const counts = new Map<string, number>();
  const bump = (id: string) => counts.set(id, (counts.get(id) ?? 0) + 1);
  for (const edge of graph.edges) {
    bump(edge.source);
    bump(edge.target);
  }
  return counts;
}

/**
 * How good a gap this node would make, higher is better.
 *
 * Two things are being balanced, and they are added rather than ranked so that
 * neither can veto the other. A node in the MIDDLE of the graph has intact
 * work on both sides for the student to reason from, where a gap near either
 * end is bounded on one side by nothing. And a node that carries real WIRING
 * is a node whose restoration asks what flows through it; a leaf only asks
 * where a box goes.
 *
 * Both terms are normalised to 0..1 — distance from the middle against the
 * graph's own length, edge count against the busiest candidate — so the
 * balance does not tilt as graphs get bigger.
 */
function score(candidate: Candidate, span: number, busiest: number): number {
  const half = (span - 1) / 2;
  const centrality = half <= 0 ? 1 : 1 - Math.abs(candidate.at - half) / half;
  const wiring = busiest <= 0 ? 0 : candidate.edges / busiest;
  return centrality + wiring;
}

/**
 * Take the best gaps, never two in a row.
 *
 * Two adjacent gaps read as one large hole with nothing in between to anchor
 * against, so the student cannot tell where one missing idea ends and the next
 * begins; separated ones each test a distinct idea and each have intact wiring
 * on both sides to reason from.
 *
 * Best-first and greedy, which is not always the highest-scoring LEGAL SET —
 * taking the best node can rule out two good neighbours in favour of one
 * mediocre one further along. That is accepted deliberately: the pick is
 * explainable ("the most connected middle node, then the best node not next to
 * it"), it is stable under a search that a teacher would have to re-learn
 * after every graph edit, and `verifyHoles` proves whatever comes out is
 * restorable either way.
 */
function select(
  candidates: readonly Candidate[],
  count: number,
  span: number,
): NodeRef[] {
  const busiest = candidates.reduce((most, c) => Math.max(most, c.edges), 0);
  // Ties break on build order so the answer never depends on object order or
  // on the sort implementation: the same graph always gives the same gaps.
  const ranked = [...candidates].sort((a, b) => {
    const difference = score(b, span, busiest) - score(a, span, busiest);
    return difference !== 0 ? difference : a.at - b.at;
  });

  const taken: Candidate[] = [];
  for (const candidate of ranked) {
    if (taken.length >= count) break;
    if (taken.some((other) => Math.abs(other.at - candidate.at) <= 1)) continue;
    taken.push(candidate);
  }
  // Sorted rather than assumed: the caller reads this as the order a student
  // restores the gaps in, and `punchHoles` preserves it verbatim.
  return taken.sort((a, b) => a.at - b.at).map((candidate) => candidate.ref);
}

/**
 * An exercise with one gap is a fill-in-the-blank; one with five is a rebuild.
 * `Exercise.removed` says 2-4 and this is where that is enforced, so a caller
 * that computed a count from somewhere else — a teacher's slider, a model's
 * suggestion — cannot widen the exercise by accident.
 */
function clampCount(requested: number | undefined): number {
  if (requested === undefined || !Number.isFinite(requested)) return 2;
  return Math.min(4, Math.max(2, Math.round(requested)));
}

/**
 * Cut the chosen nodes out, and record everything needed to put them back.
 *
 * THE STARTER GRAPH THIS RETURNS IS EXPECTED TO FAIL VALIDATION. That is the
 * exercise, not a defect. A TrainingLoop with an unconnected `optimizer` input
 * is exactly what the student is being asked to notice, and the error the
 * editor shows when they press run is part of the teaching. Nobody should
 * "fix" this by wiring the survivors back together, by trimming the inputs
 * that now have nothing feeding them, or by making the caller validate the
 * starter and refuse it — all three would delete the lesson.
 */
export function punchHoles(
  graph: SerializedGraph,
  refs: RefTable,
  holes: NodeRef[],
  rationales: Record<NodeRef, string>,
): { starterGraph: SerializedGraph; removed: RemovedNode[] } {
  const nodeById = new Map(graph.nodes.map((n) => [n.id, n]));

  // Resolved up front, and loudly. A ref that names no node would otherwise
  // cut nothing: the starter graph would come back identical to the answer
  // graph, verification would pass because nothing is missing, and the first
  // person to notice the exercise has no gaps in it would be a student.
  const cut = holes.map((ref) => {
    const id = refs.byRef[ref];
    const node = typeof id === 'string' ? nodeById.get(id) : undefined;
    if (node === undefined) {
      throw new Error(
        `hole '${ref}' names no node in this graph; the refs it has are: `
          + `${Object.keys(refs.byRef).join(', ') || '(none)'}`,
      );
    }
    return { ref, node };
  });
  const cutIds = new Set(cut.map((hole) => hole.node.id));

  const removed: RemovedNode[] = [];
  // In the order the caller gave them, which pickHoles hands over in build
  // order: that is the order a student restores the gaps in, and the answer
  // key reads top to bottom.
  for (const { ref, node } of cut) {
    removed.push({
      ref,
      nodeId: node.id,
      nodeType: node.type,
      params: cloneJson(node.data.params),
      position: { ...node.position },
      edges: cutEdgesFor(graph, node.id),
      rationale: ownRationale(rationales, ref),
    });
  }

  const starterGraph: SerializedGraph = {
    // Everything else about the document travels with it — the name, and in
    // particular `subgraphs`, where the block definitions live. A starter
    // graph that kept only nodes and edges would open with every block empty.
    ...graph,
    nodes: cloneJson(graph.nodes.filter((n) => !cutIds.has(n.id))),
    edges: cloneJson(graph.edges.filter((e) => !cutIds.has(e.source) && !cutIds.has(e.target))),
  };

  return { starterGraph, removed };
}

/**
 * Every edge that touched a node, in the graph's own edge order.
 *
 * An edge between TWO removed nodes is recorded on BOTH of them, deliberately.
 * Each RemovedNode has to stand on its own — it is one entry in an answer key
 * that says "put this node back and wire it like this" — and a wire that
 * appeared under only one of two neighbouring gaps would read as though the
 * other end needed nothing. `verifyHoles` deduplicates when it reassembles.
 *
 * The edge's own `id` is deliberately not recorded. The editor mints a fresh
 * one when the student draws the wire, so an id is not something an answer can
 * restore, and comparing on it would report every correct answer as wrong.
 */
function cutEdgesFor(graph: SerializedGraph, nodeId: string): RemovedEdge[] {
  const cut: RemovedEdge[] = [];
  for (const edge of graph.edges) {
    const outgoing = edge.source === nodeId;
    if (!outgoing && edge.target !== nodeId) continue;
    cut.push({
      source: edge.source,
      sourceHandle: edge.sourceHandle,
      target: edge.target,
      targetHandle: edge.targetHandle,
      outgoing,
    });
  }
  return cut;
}

/**
 * A deep copy, via the only representation a graph is ever guaranteed to have.
 *
 * The graph handed in is the lesson's own `finalGraph`, and it is still needed
 * afterwards — as the answer graph, and as what `verifyHoles` checks against —
 * so the starter must not share a single object with it. A JSON round trip is
 * exact here rather than lossy: a SerializedGraph is defined by what the
 * editor writes to a `.json` file, so anything that would not survive the trip
 * was never part of the document in the first place.
 */
function cloneJson<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

/**
 * The reason this node matters, or nothing.
 *
 * Asked for as an OWN property. A plugin may publish a node called Constructor
 * or ToString, and refs.ts turns those into the refs `constructor` and
 * `toString`, which on a plain object are already truthy — they answer with a
 * function off Object.prototype — so a plain lookup would put a function where
 * a sentence belongs.
 *
 * A missing rationale is empty rather than an error. It is a gap in the prose,
 * not a fault in the exercise: the gaps are still cut correctly and the answer
 * key is still complete, and `checks.ts` is where a lesson is judged on what it
 * says. Failing here would lose a working exercise over a missing sentence.
 */
function ownRationale(rationales: Record<NodeRef, string>, ref: NodeRef): string {
  if (!Object.prototype.hasOwnProperty.call(rationales, ref)) return '';
  const rationale = rationales[ref];
  return typeof rationale === 'string' ? rationale : '';
}

/**
 * Put every answer back and check you land on the original.
 *
 * `pickHoles` and `punchHoles` are each individually plausible and together
 * they could still be wrong — an edge recorded against the wrong handle, a
 * parameter copied from the wrong node, a hole punched twice. This is the
 * check that makes the pair trustworthy: reassemble the starter graph and the
 * answer key into one graph and require it to be the graph we started from.
 *
 * EVERY difference is reported, not the first. The caller is deciding whether
 * to ship an exercise; being told about one fault at a time turns that into a
 * guessing game, and the faults tend to arrive in families.
 */
export function verifyHoles(
  starterGraph: SerializedGraph,
  removed: RemovedNode[],
  original: SerializedGraph,
): { ok: true } | { ok: false; problems: string[] } {
  const problems: string[] = [];

  const restored = new Map<string, RestoredNode>();
  for (const node of starterGraph.nodes) {
    restored.set(node.id, {
      type: node.type,
      position: node.position,
      params: node.data.params,
    });
  }
  for (const answer of removed) {
    // Checked BEFORE the answer is laid over it. Otherwise reassembly hides
    // the fault: the answer key's copy lands on top of the node still sitting
    // in the starter graph, the two agree, and the round trip comes back clean
    // while the student opens a canvas with the answer already on it.
    if (restored.has(answer.nodeId)) {
      problems.push(
        `${nameOf(answer.nodeId, answer.ref)} is recorded as removed but is still in the `
          + 'starter graph, so the exercise hands the student its own answer.',
      );
    }
    restored.set(answer.nodeId, {
      ref: answer.ref,
      type: answer.nodeType,
      position: answer.position,
      params: answer.params,
    });
  }

  // Keyed by the endpoints, which deduplicates an edge between two removed
  // nodes: it is recorded on both of them, and putting it back twice would be
  // one wire, not two.
  const edges = new Set<string>();
  for (const edge of starterGraph.edges) edges.add(edgeKey(edge));
  for (const answer of removed) {
    for (const edge of answer.edges) edges.add(edgeKey(edge));
  }

  const originalById = new Map(original.nodes.map((n) => [n.id, n]));
  for (const [id, node] of restored) {
    const before = originalById.get(id);
    if (before === undefined) {
      problems.push(`${nameOf(id, node.ref)} is not in the original graph at all.`);
      continue;
    }
    if (node.type !== before.type) {
      problems.push(
        `${nameOf(id, node.ref)} comes back as '${node.type}', but the original has '${before.type}'.`,
      );
    }
    if (node.position.x !== before.position.x || node.position.y !== before.position.y) {
      problems.push(
        `${nameOf(id, node.ref)} comes back at (${node.position.x}, ${node.position.y}), `
          + `but the original has it at (${before.position.x}, ${before.position.y}).`,
      );
    }
    if (stableJson(node.params) !== stableJson(before.data.params)) {
      problems.push(
        `${nameOf(id, node.ref)} comes back with ${short(node.params)}, `
          + `but the original has ${short(before.data.params)}.`,
      );
    }
  }
  for (const node of original.nodes) {
    if (restored.has(node.id)) continue;
    problems.push(
      `node '${node.id}' (${node.type}) is in neither the starter graph nor the answer key, `
        + 'so nothing can put it back.',
    );
  }

  const originalEdges = new Set(original.edges.map(edgeKey));
  for (const edge of originalEdges) {
    if (edges.has(edge)) continue;
    problems.push(`the edge ${edge} is in the original, but nothing restores it.`);
  }
  for (const edge of edges) {
    if (originalEdges.has(edge)) continue;
    problems.push(`the edge ${edge} comes back, but the original has no such edge.`);
  }

  return problems.length === 0 ? { ok: true } : { ok: false, problems };
}

/** One node as it stands after the answer key has been put back. */
interface RestoredNode {
  /** Present only for a node that came out of the answer key. */
  ref?: NodeRef;
  type: string;
  position: { x: number; y: number };
  params: Record<string, unknown>;
}

/**
 * Name a node the way the reader knows it. A node from the answer key has a
 * ref, which is what the lesson prose and the hints call it; a node that was
 * never removed has only the id the graph gives it.
 */
function nameOf(id: string, ref: NodeRef | undefined): string {
  return ref === undefined ? `node '${id}'` : `node '${ref}' (${id})`;
}

/**
 * An edge written as its two endpoints and their handles — used both as the
 * key an edge is compared on and as the way a problem message names it, so
 * that what the reader is shown is exactly what was compared.
 *
 * Deliberately NOT the edge's `id`. The editor mints a fresh id when the
 * student draws the wire, so an id is not something an answer key can restore,
 * and comparing on it would report every correct answer as wrong.
 */
function edgeKey(edge: {
  source: string; sourceHandle: string; target: string; targetHandle: string;
}): string {
  return `${edge.source}.${edge.sourceHandle} -> ${edge.target}.${edge.targetHandle}`;
}

/**
 * JSON with object keys sorted, at every depth.
 *
 * Parameters go out to a lesson file and come back, and nothing along that
 * path promises to preserve key order — so `{batch_size, shuffle}` and
 * `{shuffle, batch_size}` are the same answer and must compare equal. Sorting
 * is what makes a plain string comparison mean "same value" rather than "same
 * spelling".
 */
function stableJson(value: unknown): string {
  return JSON.stringify(value, (_key, inner: unknown) => {
    if (inner === null || typeof inner !== 'object' || Array.isArray(inner)) return inner;
    const sorted: Record<string, unknown> = {};
    for (const key of Object.keys(inner as Record<string, unknown>).sort()) {
      sorted[key] = (inner as Record<string, unknown>)[key];
    }
    return sorted;
  });
}

/** How much of a value a problem message may quote before it stops helping. */
const QUOTE_LIMIT = 120;

/**
 * A value, short enough to read. A SequentialModel carries its whole inner
 * network as a parameter, and a message that pasted two of those would bury
 * the other problems underneath it.
 */
function short(value: unknown): string {
  const text = stableJson(value);
  return text.length <= QUOTE_LIMIT ? text : `${text.slice(0, QUOTE_LIMIT)}...`;
}
