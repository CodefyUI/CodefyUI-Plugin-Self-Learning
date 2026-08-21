import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { graphToSvg } from '../core/diagram';
import { svgToPngBlob } from './svgToPng';

/**
 * jsdom has no rasterizer, so what is testable here is the plumbing: the
 * object URL is created and always revoked, the canvas is sized from the SVG
 * and the scale, and every way this can fail rejects rather than hanging. The
 * pixels themselves are the browser's job and are covered by looking at a real
 * export, not by a unit test.
 */
describe('svgToPngBlob', () => {
  const sampleSvg = graphToSvg({
    nodes: [{ id: 'a', type: 'Linear', position: { x: 0, y: 0 }, data: { params: {} } }],
    edges: [],
  });
  const svgWidth = Number(sampleSvg.match(/<svg[^>]*\bwidth="([0-9.]+)"/)![1]);

  let imgMode: 'load' | 'error';
  let lastSrc: string;
  let canvasConfig: { ctx: unknown; toBlobResult: Blob | null };
  let lastCanvas: { width: number; height: number };
  let sourceBlobs: Blob[];
  let createObjectURL: ReturnType<typeof vi.fn>;
  let revokeObjectURL: ReturnType<typeof vi.fn>;

  class FakeImage {
    onload: (() => void) | null = null;
    onerror: (() => void) | null = null;
    set src(v: string) {
      lastSrc = v;
      // A real Image decodes asynchronously; so does this one, or the handler
      // would be called before the caller had a chance to attach it.
      Promise.resolve().then(() => {
        if (imgMode === 'error') this.onerror?.();
        else this.onload?.();
      });
    }
  }

  beforeEach(() => {
    imgMode = 'load';
    lastSrc = '';
    sourceBlobs = [];
    canvasConfig = {
      ctx: { drawImage: vi.fn() },
      toBlobResult: new Blob(['png'], { type: 'image/png' }),
    };
    lastCanvas = { width: 0, height: 0 };
    vi.stubGlobal('Image', FakeImage);
    // jsdom implements neither half of the object-URL API, so these are
    // installed rather than spied on — there is nothing there to wrap.
    createObjectURL = vi.fn((obj: Blob) => {
      sourceBlobs.push(obj);
      return 'blob:mock';
    });
    revokeObjectURL = vi.fn();
    Object.defineProperty(URL, 'createObjectURL', { value: createObjectURL, configurable: true });
    Object.defineProperty(URL, 'revokeObjectURL', { value: revokeObjectURL, configurable: true });
    const realCreate = document.createElement.bind(document);
    vi.spyOn(document, 'createElement').mockImplementation((tag: string) => {
      if (tag !== 'canvas') return realCreate(tag);
      lastCanvas = {
        width: 0,
        height: 0,
        getContext: () => canvasConfig.ctx,
        toBlob: (cb: (b: Blob | null) => void) => cb(canvasConfig.toBlobResult),
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } as any;
      return lastCanvas as unknown as HTMLElement;
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    // Put jsdom back the way it was: these two were added, not replaced.
    Reflect.deleteProperty(URL, 'createObjectURL');
    Reflect.deleteProperty(URL, 'revokeObjectURL');
  });

  it('rasterizes an SVG to a PNG blob and revokes the object URL', async () => {
    const blob = await svgToPngBlob(sampleSvg);
    expect(blob).toBeInstanceOf(Blob);
    expect(blob.type).toBe('image/png');
    expect(createObjectURL).toHaveBeenCalled();
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:mock');
  });

  it('loads the SVG through an object URL, not a data: URI', async () => {
    // A data: URI has to carry the whole document through a URL encoder, which
    // is where a diagram with a non-ASCII label (an ellipsis, from any
    // truncated name) gets mangled or silently refused. A Blob URL hands the
    // browser the bytes as they are.
    await svgToPngBlob(sampleSvg);
    expect(lastSrc).toBe('blob:mock');
    expect(lastSrc).not.toContain('data:');
    expect(sourceBlobs[0]!.type).toBe('image/svg+xml');
  });

  it('super-samples by the given scale factor', async () => {
    await svgToPngBlob(sampleSvg, 3);
    expect(lastCanvas.width).toBe(Math.round(svgWidth * 3));
  });

  it('defaults to 2x, so the PNG is crisp on a normal screen', async () => {
    await svgToPngBlob(sampleSvg);
    expect(lastCanvas.width).toBe(Math.round(svgWidth * 2));
  });

  it('clamps dimensionless SVGs to at least 1px', async () => {
    // A zero-sized canvas throws in some browsers and encodes to nothing in
    // the rest, so an SVG this cannot measure still produces a real file.
    await svgToPngBlob('<svg></svg>');
    expect(lastCanvas.width).toBe(1);
    expect(lastCanvas.height).toBe(1);
  });

  it('rejects when the 2D context is unavailable', async () => {
    canvasConfig.ctx = null;
    await expect(svgToPngBlob(sampleSvg)).rejects.toThrow('Canvas 2D context is unavailable');
    expect(revokeObjectURL).toHaveBeenCalled();
  });

  it('rejects when PNG encoding yields no blob', async () => {
    canvasConfig.toBlobResult = null;
    await expect(svgToPngBlob(sampleSvg)).rejects.toThrow('PNG encoding failed');
  });

  it('rejects, and still cleans up, when drawing throws', async () => {
    canvasConfig.ctx = {
      drawImage: () => {
        throw new Error('draw boom');
      },
    };
    await expect(svgToPngBlob(sampleSvg)).rejects.toThrow('draw boom');
    expect(revokeObjectURL).toHaveBeenCalled();
  });

  it('rejects when the image fails to load', async () => {
    imgMode = 'error';
    await expect(svgToPngBlob(sampleSvg)).rejects.toThrow('Failed to render the SVG');
    expect(revokeObjectURL).toHaveBeenCalled();
  });
});
