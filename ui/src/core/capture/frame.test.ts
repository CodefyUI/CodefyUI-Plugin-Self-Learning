import { describe, expect, it } from 'vitest';
import { frameFor, type Rect } from './frame';

const pane: Rect = { x: 0, y: 0, width: 1000, height: 600 };

describe('capture frame', () => {
  it('covers every node, with a margin, so nothing sits against the edge', () => {
    const nodes: Rect[] = [
      { x: 100, y: 200, width: 160, height: 80 },
      { x: 500, y: 100, width: 160, height: 80 },
    ];

    expect(frameFor(nodes, pane, { margin: 20, pixelRatio: 1 })).toEqual({
      x: 80, y: 80, width: 600, height: 220,
    });
  });

  it('is computed from ALL nodes, so every step shares one frame', () => {
    // The whole point: each step's picture hides the nodes that step has not
    // introduced yet, but the frame never changes - so the graph appears to
    // grow in place instead of being re-cropped, and every image in the
    // lesson renders at the same scale.
    const all: Rect[] = [
      { x: 0, y: 0, width: 100, height: 100 },
      { x: 900, y: 400, width: 100, height: 100 },
    ];
    const justTheFirst: Rect[] = [all[0]!];

    const whole = frameFor(all, pane, { margin: 10, pixelRatio: 1 });
    const partial = frameFor(all, pane, { margin: 10, pixelRatio: 1 });
    const wrong = frameFor(justTheFirst, pane, { margin: 10, pixelRatio: 1 });

    expect(partial).toEqual(whole);
    expect(wrong).not.toEqual(whole);
  });

  it('is expressed relative to the pane, because that is what was rasterized', () => {
    // getBoundingClientRect answers in viewport coordinates; the captured
    // image starts at the pane's top-left corner.
    const offsetPane: Rect = { x: 300, y: 50, width: 1000, height: 600 };
    const nodes: Rect[] = [{ x: 400, y: 150, width: 100, height: 100 }];

    expect(frameFor(nodes, offsetPane, { margin: 0, pixelRatio: 1 })).toEqual({
      x: 100, y: 100, width: 100, height: 100,
    });
  });

  it('never runs off the captured image, however wide the margin', () => {
    const nodes: Rect[] = [{ x: 10, y: 10, width: 980, height: 580 }];

    const frame = frameFor(nodes, pane, { margin: 200, pixelRatio: 1 })!;

    expect(frame.x).toBe(0);
    expect(frame.y).toBe(0);
    expect(frame.x + frame.width).toBeLessThanOrEqual(pane.width);
    expect(frame.y + frame.height).toBeLessThanOrEqual(pane.height);
  });

  it('scales to device pixels, because the raster is bigger than the layout', () => {
    const nodes: Rect[] = [{ x: 100, y: 100, width: 200, height: 100 }];

    expect(frameFor(nodes, pane, { margin: 0, pixelRatio: 2 })).toEqual({
      x: 200, y: 200, width: 400, height: 200,
    });
  });

  it('returns whole pixels, since a fractional crop rectangle is meaningless', () => {
    const nodes: Rect[] = [{ x: 10.4, y: 20.6, width: 100.3, height: 50.7 }];

    const frame = frameFor(nodes, pane, { margin: 0, pixelRatio: 1.5 })!;

    for (const value of Object.values(frame)) expect(Number.isInteger(value)).toBe(true);
  });

  it('answers null when there is nothing to frame', () => {
    // A step before anything was added, or a capture attempted on an empty
    // canvas. The caller should skip the image rather than write a blank one.
    expect(frameFor([], pane, { margin: 20, pixelRatio: 1 })).toBeNull();
  });

  it('ignores a zero-size node, which is one React Flow has not measured yet', () => {
    // Until a ResizeObserver measures a freshly added node it reports 0x0, and
    // letting that into the union would drag the frame to the origin.
    const nodes: Rect[] = [
      { x: 0, y: 0, width: 0, height: 0 },
      { x: 400, y: 300, width: 100, height: 50 },
    ];

    expect(frameFor(nodes, pane, { margin: 0, pixelRatio: 1 })).toEqual({
      x: 400, y: 300, width: 100, height: 50,
    });
  });
});
