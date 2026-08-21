import type { SerializedGraph } from '../../sdk/types';

/**
 * A fingerprint of a graph's SHAPE, deliberately blind to node ids.
 *
 * Node ids are `crypto.randomUUID()` values minted by the reducer on every
 * add, so a model that removes a Conv2d and adds an identical one back has
 * produced a graph with entirely new ids and exactly the same meaning. A hash
 * over ids would call those two states different, never repeat, and leave the
 * add/remove loop it exists to catch running until the turn budget ran out.
 *
 * So the fingerprint is built from what a person would compare: how many of
 * each node type there are, and which typed port is wired to which typed port.
 *
 * The value returned IS the canonical form rather than a digest of it. A
 * digest would only be worth its collision risk if these were being stored or
 * sent somewhere, and they are neither: at most a handful are held in memory
 * for the length of one build.
 */
export function structuralHash(graph: SerializedGraph): string {
  const typeOf = new Map(graph.nodes.map((node) => [node.id, node.type]));

  return `n:${tally(graph.nodes.map((node) => node.type))}`
    + `|e:${tally(graph.edges.map((edge) => [
      // An edge whose endpoint is missing is a real state the canvas can be
      // in mid-batch. Recording it as an unknown endpoint keeps the shape
      // honest rather than quietly dropping the edge.
      typeOf.get(edge.source) ?? '?',
      edge.sourceHandle,
      typeOf.get(edge.target) ?? '?',
      edge.targetHandle,
    ].join('.')))}`;
}

export interface OscillationDetector {
  /** Record where the canvas is now, and say whether it has been here lately. */
  observe(graph: SerializedGraph): 'new' | 'repeat';
  /** How many repeats there have been so far, across the whole build. */
  repeats(): number;
}

/**
 * How many recent shapes to remember.
 *
 * Long enough to catch the loops that actually happen — add, remove, add
 * again, and the four-state variant where the model tries two spellings of the
 * same fix — and short enough that a build which legitimately arrives back at
 * an earlier shape twenty batches later is not accused of anything.
 */
const DEFAULT_WINDOW = 8;

/**
 * Watch for the canvas going round in circles.
 *
 * The failure this catches is specific and expensive: the model adds a node,
 * validation complains about something else, it removes the node, validation
 * complains again, it adds the node back. Every batch is individually
 * reasonable and the build makes no progress at all, and without something
 * watching from outside it costs the entire turn budget.
 *
 * `repeats()` accumulates over the whole build rather than resetting, because
 * the caller's response escalates: naming the loop, then taking the removal
 * operations away, then giving up. A counter that reset would let the model
 * loop indefinitely as long as it managed one novel shape in between.
 */
export function createOscillationDetector(
  window: number = DEFAULT_WINDOW,
): OscillationDetector {
  const recent: string[] = [];
  let repeated = 0;
  // A window of zero or less would make every observation new, which is a
  // detector that silently does nothing — the one outcome worth ruling out.
  const size = Math.max(1, Math.floor(window));

  return {
    observe(graph: SerializedGraph): 'new' | 'repeat' {
      const hash = structuralHash(graph);
      const seen = recent.includes(hash);
      if (seen) repeated += 1;

      recent.push(hash);
      // Kept even when it is a repeat: the loop the model is stuck in is
      // usually two or three states wide, and forgetting the state it just
      // revisited is how a detector misses the second lap.
      if (recent.length > size) recent.shift();

      return seen ? 'repeat' : 'new';
    },
    repeats: () => repeated,
  };
}

/** Count each distinct entry, then render them in sorted order. */
function tally(entries: string[]): string {
  const counts = new Map<string, number>();
  for (const entry of entries) counts.set(entry, (counts.get(entry) ?? 0) + 1);
  return [...counts.entries()]
    // Sorted so that the order the nodes happen to sit in the array — which
    // changes whenever a node is removed from the middle — cannot change the
    // fingerprint.
    .sort((a, b) => (a[0] === b[0] ? 0 : a[0] < b[0] ? -1 : 1))
    .map(([entry, count]) => `${entry}*${count}`)
    .join(',');
}
