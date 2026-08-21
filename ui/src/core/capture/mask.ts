/**
 * Which parts of the canvas a given step has not introduced yet.
 *
 * A step's picture is taken from the COMPLETE graph with everything later
 * masked out, so this is the whole of what "later" means. Both answers are
 * derived rather than recorded: a lesson that had to list its own hidden edges
 * could get that list wrong, and the first sign would be a picture showing a
 * wire between two nodes one of which is not there yet.
 */

export interface EdgeEnds {
  id: string;
  source: string;
  target: string;
}

/**
 * An edge is real only once both of its ends are, so hiding either end hides
 * the edge. Prefix closure makes the two conditions equivalent in a
 * well-formed lesson; checking both means a malformed one produces a
 * defensible picture instead of a floating wire.
 */
export function edgesToHide(
  edges: readonly EdgeEnds[],
  hiddenNodeIds: readonly string[],
): string[] {
  const hidden = new Set(hiddenNodeIds);
  return edges
    .filter((e) => hidden.has(e.source) || hidden.has(e.target))
    .map((e) => e.id);
}

/**
 * The nodes a step has not introduced yet, given the introduction order.
 *
 * @param allNodeIds every node on the canvas
 * @param introducedByStep node ids introduced by each step, in step order
 * @param stepIndex zero-based
 */
export function nodesToHide(
  allNodeIds: readonly string[],
  introducedByStep: readonly (readonly string[])[],
  stepIndex: number,
): string[] {
  const shown = new Set<string>();
  for (let i = 0; i <= stepIndex && i < introducedByStep.length; i += 1) {
    for (const id of introducedByStep[i]!) shown.add(id);
  }
  return allNodeIds.filter((id) => !shown.has(id));
}
