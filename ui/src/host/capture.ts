import { toBlob } from 'html-to-image';
import { frameFor, type Rect } from '../core/capture/frame';
import { maskElements, type RestoreMask } from './maskElements';

/**
 * Photographing the canvas.
 *
 * The obvious approach — add a step's nodes, click fit-view, take a picture,
 * repeat — cannot be made to work in this editor, and the reason is worth
 * writing down because it looks like a timing bug that a longer delay would
 * fix. It is not.
 *
 * The canvas runs with `onlyRenderVisibleElements`, so a node outside the
 * viewport is not in the DOM at all. A node that was JUST added reports zero
 * size until a ResizeObserver measures it, and React Flow computes fit-view
 * from those sizes. So immediately after adding nodes, fit-view is computed
 * from zero-size boxes and frames the graph wrongly; one frame later the
 * measurements land, culling switches on, and whatever overflowed that wrong
 * frame unmounts. Capture early and the framing is wrong; capture late and
 * nodes are missing. There is no correct delay.
 *
 * So this module never re-frames. The COMPLETE graph is put on the canvas
 * once, fitted once, and measured once — after which every node is on screen
 * by construction and culling can never fire. Each step's picture is then
 * taken by hiding the nodes that step has not introduced yet, through one
 * injected stylesheet, and cropping every image to the same rectangle. The
 * graph grows in place, every image is the same size and scale, and there is
 * no race left to lose.
 */

const PANE = '.react-flow';
const NODE = '.react-flow__node';
const EDGE = '.react-flow__edge';
const FIT_VIEW_BUTTON = '.react-flow__controls-fitview';

/** Chrome and the editor between them are excluded from the picture. */
const NOT_PART_OF_THE_GRAPH =
  '.react-flow__controls, .react-flow__minimap, .react-flow__attribution, .react-flow__background';

export interface StepImage {
  bytes: Uint8Array;
  width: number;
  height: number;
}

export interface CaptureSettings {
  /** Breathing room around the graph, in layout pixels. */
  margin: number;
  /** Raster scale. 2 keeps node titles legible when printed. */
  pixelRatio: number;
  /** How many fit-view attempts before giving up. */
  maxAttempts: number;
  /** How long to wait for a backgrounded tab to come back. */
  visibleWaitMs: number;
}

export const DEFAULT_CAPTURE_SETTINGS: CaptureSettings = {
  margin: 32,
  pixelRatio: 2,
  maxAttempts: 6,
  visibleWaitMs: 120_000,
};

export interface Hidden {
  nodes: readonly string[];
  edges: readonly string[];
}

export class CaptureError extends Error {}

export interface CapturePort {
  /**
   * Fit the whole graph into view and wait until it is really there.
   * Called once, before any picture is taken.
   */
  prepare(expectedNodeCount: number): Promise<void>;
  capture(hidden: Hidden): Promise<StepImage>;
  /** Take the mask off. Safe to call twice. */
  release(): void;
}

export function createCapturePort(
  settings: Partial<CaptureSettings> = {},
): CapturePort {
  const cfg = { ...DEFAULT_CAPTURE_SETTINGS, ...settings };
  let frame: Rect | null = null;
  // Held so release() can undo a mask left behind by a capture that was
  // abandoned rather than thrown out of - an aborted run, a closed panel.
  let pending: RestoreMask | null = null;

  return {
    async prepare(expectedNodeCount: number) {
      const pane = requirePane();

      // A hidden tab gets no rendering opportunity at all: requestAnimationFrame
      // never fires and ResizeObserver never delivers, so the convergence loop
      // below would spin to exhaustion and then photograph a canvas that was
      // never laid out. Measured, not assumed - in a backgrounded tab a single
      // rAF does not resolve within 1.5 seconds.
      //
      // Waiting rather than refusing, because tabbing away mid-generation is an
      // ordinary thing for a teacher to do and losing the lesson over it is not
      // an ordinary consequence.
      await waitUntilVisible(cfg.visibleWaitMs);

      for (let attempt = 0; attempt < cfg.maxAttempts; attempt += 1) {
        clickFitView();
        await settle();

        const nodes = [...document.querySelectorAll<HTMLElement>(NODE)];
        if (nodes.length !== expectedNodeCount) continue;

        const rects = nodes.map((n) => toRect(n.getBoundingClientRect()));
        if (rects.some((r) => r.width === 0 || r.height === 0)) continue;

        const paneRect = toRect(pane.getBoundingClientRect());
        if (!within(rects, paneRect)) continue;

        frame = frameFor(rects, paneRect, cfg);
        if (frame) return;
      }

      throw new CaptureError(
        `Could not get all ${expectedNodeCount} nodes on screen after ${cfg.maxAttempts} attempts. `
        + 'The canvas may be under load, or the graph may be too large for the minimum zoom.',
      );
    },

    async capture(hidden: Hidden): Promise<StepImage> {
      const pane = requirePane();
      if (!frame) throw new CaptureError('capture() was called before prepare()');

      const restore = pending = maskElements([
        ...hidden.nodes.map((id) => `${NODE}[data-id="${cssEscape(id)}"]`),
        ...hidden.edges.map((id) => `${EDGE}[data-id="${cssEscape(id)}"]`),
      ]);
      await settle();
      try {
        const blob = await toBlob(pane, {
          pixelRatio: cfg.pixelRatio,
          // The editor imports KaTeX's stylesheet, which brings about sixty
          // @font-face rules with it. html-to-image would fetch every one of
          // those font files and base64 them into the clone, which is
          // megabytes per picture and the most likely cause of an
          // intermittently blank image. KaTeX only renders inside tooltips
          // and panels, never on a node card, so skipping fonts costs the
          // picture nothing.
          skipFonts: true,
          // A denylist, deliberately: an allowlist would drop React Flow's
          // <defs> full of arrow markers and every edge would lose its head.
          filter: (node) =>
            !(node instanceof Element) || !node.matches(NOT_PART_OF_THE_GRAPH),
        });
        if (!blob) throw new CaptureError('the canvas produced no image');
        return await cropToFrame(blob, frame);
      } finally {
        // A mask left behind would make the editor look broken to the user
        // even though the graph is intact.
        restore();
        pending = null;
      }
    },

    release() {
      pending?.();
      pending = null;
    },
  };
}

/**
 * Resolve once the tab is on screen, or explain why nothing can be
 * photographed until it is.
 */
function waitUntilVisible(timeoutMs: number): Promise<void> {
  if (document.visibilityState === 'visible') return Promise.resolve();

  return new Promise((resolve, reject) => {
    const done = (settle: () => void) => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', onChange);
      settle();
    };
    const onChange = () => {
      if (document.visibilityState === 'visible') done(resolve);
    };
    const timer = setTimeout(
      () => done(() => reject(new CaptureError(
        'Still waiting for the editor tab to come back to the front. A background tab is '
        + 'never laid out by the browser, so a screenshot taken there would be missing '
        + 'nodes - switch to this tab and run it again.',
      ))),
      timeoutMs,
    );
    document.addEventListener('visibilitychange', onChange);
  });
}

function requirePane(): HTMLElement {
  const pane = document.querySelector<HTMLElement>(PANE);
  if (!pane) throw new CaptureError('no canvas on the page');
  return pane;
}

function clickFitView(): void {
  // The plugin API deliberately offers no camera control, and this is the one
  // piece of navigation a picture cannot do without. The editor renders React
  // Flow's own Controls, so the button is there to press.
  document.querySelector<HTMLElement>(FIT_VIEW_BUTTON)?.click();
}

/** Two frames, so a ResizeObserver delivery and the commit that follows it both land. */
function settle(): Promise<void> {
  return new Promise((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  });
}

function toRect(r: DOMRect): Rect {
  return { x: r.x, y: r.y, width: r.width, height: r.height };
}

function within(rects: Rect[], pane: Rect): boolean {
  // A pixel of slack: fit-view leaves nodes flush against its padding, and an
  // exact comparison against sub-pixel layout would never converge.
  const slack = 1;
  return rects.every(
    (r) =>
      r.x >= pane.x - slack
      && r.y >= pane.y - slack
      && r.x + r.width <= pane.x + pane.width + slack
      && r.y + r.height <= pane.y + pane.height + slack,
  );
}

function cssEscape(value: string): string {
  const escape = (CSS as unknown as { escape?: (v: string) => string }).escape;
  return escape ? escape(value) : value.replace(/["\\]/g, '\\$&');
}

/**
 * Cut the shared frame out of the full-pane raster.
 *
 * Cropping rather than re-rendering at a different zoom is what keeps a node
 * the same size in every picture, so a reader comparing two steps sees the
 * difference between them rather than a change of scale.
 */
async function cropToFrame(blob: Blob, frame: Rect): Promise<StepImage> {
  const url = URL.createObjectURL(blob);
  try {
    const image = await loadImage(url);
    const canvas = document.createElement('canvas');
    canvas.width = frame.width;
    canvas.height = frame.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new CaptureError('could not get a 2d context to crop with');
    ctx.drawImage(
      image,
      frame.x, frame.y, frame.width, frame.height,
      0, 0, frame.width, frame.height,
    );
    const cropped = await canvasToBlob(canvas);
    return {
      bytes: new Uint8Array(await cropped.arrayBuffer()),
      width: frame.width,
      height: frame.height,
    };
  } finally {
    URL.revokeObjectURL(url);
  }
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new CaptureError('the captured image would not decode'));
    image.src = url;
  });
}

function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new CaptureError('the cropped image would not encode'));
    }, 'image/png');
  });
}
