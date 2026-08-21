/**
 * Where to crop a captured canvas image.
 *
 * Every step of a lesson is photographed from the SAME canvas, with the nodes
 * that step has not introduced yet hidden by an injected stylesheet — so the
 * frame is computed once, from every node, and reused for all of them. That is
 * what makes the graph appear to grow in place: identical zoom, identical
 * position, identical image size, so a reader flicking between two steps sees
 * exactly what changed and nothing else.
 *
 * The empty space in the early steps is deliberate. It shows where the rest of
 * the pipeline is going to go, which is worth more to a student than a tightly
 * cropped picture that jumps every step.
 */

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface FrameOptions {
  /** Breathing room around the graph, in layout pixels. */
  margin: number;
  /** The raster is `pixelRatio` times the layout size. */
  pixelRatio: number;
}

/**
 * @param nodes  every node's rectangle in viewport coordinates, measured or not
 * @param pane   the captured element's rectangle, also in viewport coordinates
 * @returns the crop rectangle in DEVICE pixels relative to the image's origin,
 *          or null when there is nothing worth photographing
 */
export function frameFor(nodes: Rect[], pane: Rect, opts: FrameOptions): Rect | null {
  // A node React Flow has not measured yet reports zero size. Including one
  // would drag the union to the viewport origin and put the whole graph in a
  // corner of the picture.
  const real = nodes.filter((n) => n.width > 0 && n.height > 0);
  if (real.length === 0) return null;

  let left = Infinity;
  let top = Infinity;
  let right = -Infinity;
  let bottom = -Infinity;
  for (const n of real) {
    left = Math.min(left, n.x);
    top = Math.min(top, n.y);
    right = Math.max(right, n.x + n.width);
    bottom = Math.max(bottom, n.y + n.height);
  }

  // Into the image's own coordinate space: the raster starts at the pane's
  // top-left corner, while getBoundingClientRect answers about the viewport.
  left = left - pane.x - opts.margin;
  top = top - pane.y - opts.margin;
  right = right - pane.x + opts.margin;
  bottom = bottom - pane.y + opts.margin;

  // Anything outside the pane was never rasterized, so a crop that reaches
  // there would read uninitialised pixels.
  left = Math.max(0, left);
  top = Math.max(0, top);
  right = Math.min(pane.width, right);
  bottom = Math.min(pane.height, bottom);

  const r = opts.pixelRatio;
  const x = Math.round(left * r);
  const y = Math.round(top * r);
  return {
    x,
    y,
    width: Math.round(right * r) - x,
    height: Math.round(bottom * r) - y,
  };
}
