/**
 * Adapted from CodefyUI's `frontend/src/utils/exportDiagram.ts`, where it sat
 * next to the renderer it serves.
 *
 * Here it does not: `core/` is the half of this plugin that runs without a
 * browser, and `core/architecture.test.ts` enforces that. Turning an SVG into
 * a PNG means decoding it through an `Image` and painting it onto a `canvas`,
 * which is the DOM at its most unavoidable — there is no pure version of it —
 * so the rasterizer lives in `host/` and the string builder that produces its
 * input stays in `core/diagram/`. That split is the whole reason this file
 * exists on its own.
 */
import { svgDimensions } from '../core/diagram';

/**
 * Rasterize an SVG diagram to a PNG `Blob` by drawing it onto a canvas. The
 * SVG carries its own background, so the PNG is opaque. `scale` (default 2)
 * super-samples, which is what keeps the picture crisp when a lesson page
 * shows it at anything other than its natural size.
 *
 * The SVG is handed to the `Image` as an object URL rather than a `data:` URI
 * on purpose. A data URI has to carry the whole document through a URL
 * encoder, and a diagram is full of the characters that go wrong there — the
 * ellipsis from any truncated label, a `#` in every colour. A Blob URL passes
 * the bytes through untouched, and it is revoked on every path out of here,
 * including the failures.
 */
export function svgToPngBlob(svg: string, scale = 2): Promise<Blob> {
  return new Promise<Blob>((resolve, reject) => {
    const { width, height } = svgDimensions(svg);
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    const img = new Image();

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        // An SVG this could not measure still has to produce a real file, so
        // the canvas is never zero-sized: that throws in some browsers and
        // encodes to nothing in the rest.
        canvas.width = Math.max(1, Math.round(width * scale));
        canvas.height = Math.max(1, Math.round(height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(url);
          reject(new Error('Canvas 2D context is unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        canvas.toBlob((blob) => {
          if (blob) resolve(blob);
          else reject(new Error('PNG encoding failed'));
        }, 'image/png');
      } catch (err) {
        URL.revokeObjectURL(url);
        reject(err as Error);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to render the SVG for rasterization'));
    };
    img.src = url;
  });
}
