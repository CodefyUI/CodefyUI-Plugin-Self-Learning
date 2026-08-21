/**
 * Handing a file to the teacher, and handing a page to the printer.
 *
 * Both live here because both are pure browser plumbing with nothing worth
 * unit-testing: the interesting decisions are WHY they work this way, and
 * those are written down below rather than tested.
 */

/**
 * Save one file to the user's downloads.
 *
 * A lesson goes out as a single archive rather than a dozen separate files,
 * because a dozen sequential `<a download>` clicks makes Chrome show its
 * multiple-download permission prompt — an alarming thing to put in front of a
 * teacher who asked for a worksheet.
 */
export function saveBlob(bytes: Uint8Array, filename: string, mime = 'application/zip'): void {
  // A copy into a fresh buffer: the array may be a view onto a larger one, and
  // Blob would otherwise take everything behind it.
  const blob = new Blob([bytes.slice().buffer], { type: mime });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = 'none';
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  // Not immediately: Chrome needs the URL alive until the download starts.
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

/**
 * Open the browser's print dialog on a self-contained HTML page.
 *
 * This is how the lesson becomes a PDF, and the alternative was a bundled PDF
 * library — which is where the reasoning starts and ends. jsPDF and pdf-lib
 * draw text with embedded fonts and their built-ins are WinAnsi only, so
 * Traditional Chinese means shipping a CJK subset of five to fifteen
 * megabytes: two orders of magnitude larger than this entire plugin, for a
 * product whose whole output is Chinese. The usual escape, html2pdf.js,
 * sidesteps fonts by rasterising the document, which produces a twenty-megabyte
 * PDF of blurry text nobody can select or search.
 *
 * The browser's own print engine already has correct CJK shaping with the
 * user's system fonts, real page breaks, and a PDF writer, and it costs zero
 * bytes. The teacher clicks "Save as PDF" in the dialog, which is acceptable
 * because the requirement was always a file they download by hand.
 *
 * An iframe rather than a new window: popup blockers never touch it, and the
 * editor stays exactly where it was.
 */
export function printHtml(html: string, timeoutMs = 60_000): void {
  const frame = document.createElement('iframe');
  frame.setAttribute('aria-hidden', 'true');
  frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;';
  frame.srcdoc = html;

  const cleanup = () => {
    clearTimeout(timer);
    frame.remove();
  };
  // The dialog is modal and afterprint is not guaranteed on every path, so a
  // fallback keeps a stray iframe from living for the rest of the session.
  const timer = setTimeout(cleanup, timeoutMs);

  frame.addEventListener('load', () => {
    const win = frame.contentWindow;
    if (!win) return cleanup();
    win.addEventListener('afterprint', cleanup, { once: true });
    // Wait for layout to settle on real fonts. Printing before they load can
    // paginate against fallback metrics and split a step card across pages.
    const ready = win.document.fonts?.ready ?? Promise.resolve();
    void ready.then(() => {
      win.focus();
      win.print();
    });
  });

  document.body.append(frame);
}

/** A `data:` URL for an image, so a printable page carries its own pictures. */
export function toDataUrl(bytes: Uint8Array, mime = 'image/png'): string {
  let binary = '';
  // In chunks: spreading a multi-megabyte array into String.fromCharCode
  // overflows the argument limit on a screenshot-sized PNG.
  const CHUNK = 0x8000;
  for (let i = 0; i < bytes.length; i += CHUNK) {
    binary += String.fromCharCode(...bytes.subarray(i, i + CHUNK));
  }
  return `data:${mime};base64,${btoa(binary)}`;
}
