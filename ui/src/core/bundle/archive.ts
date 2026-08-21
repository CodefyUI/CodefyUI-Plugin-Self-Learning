/**
 * The shape of a lesson archive, and nothing else.
 *
 * This module owns two decisions: what the downloaded file is called, and
 * which layouts are allowed inside it. It deliberately renders nothing. The
 * Markdown, the printable page, the graph JSON and the screenshots all arrive
 * as bytes that somebody else produced, because the moment this file knew how
 * to render one of them it would need a renderer's dependencies and every
 * change to a template would land here.
 *
 * The checks below are the ones a zip writer has no business making. zip.ts
 * refuses paths that could escape the extraction directory, which is a
 * property of the format; this refuses paths that a Windows machine cannot
 * extract, which is a property of who receives the file.
 */
import { zip } from './zip';

export interface ArchiveInput {
  lessonId: string;
  files: { path: string; bytes: Uint8Array }[];
}

/**
 * Everything a lesson id may contain.
 *
 * Windows rejects the nine characters `: * ? " < > | / \` outright, so a name
 * containing one cannot be saved at all and the download fails with a
 * browser-level error that mentions nothing about lessons. This set is
 * narrower than that ban: the id is documented as a slug, so anything outside
 * letters, digits, dot, hyphen and underscore is a bug upstream.
 *
 * Refusing rather than sanitising is the important half. Two different lesson
 * ids can sanitise to the same filename, and the teacher would then have one
 * archive where they expected two, with no indication which one survived.
 */
const SAFE_LESSON_ID = /^[A-Za-z0-9._-]+$/;

export function archiveName(lessonId: string, at: Date): string {
  checkLessonId(lessonId);

  const year = at.getUTCFullYear();
  if (Number.isNaN(year)) {
    throw new Error('archive: the build timestamp is not a valid Date.');
  }

  const month = String(at.getUTCMonth() + 1).padStart(2, '0');
  const day = String(at.getUTCDate()).padStart(2, '0');

  /*
   * The constant `lesson-` prefix is doing quiet work. CON, PRN, AUX, NUL and
   * the COM and LPT series are still unusable as filenames on Windows, with
   * or without an extension, and a lesson id of `con` would otherwise produce
   * one. A reserved name has to be the whole base name, so a prefix and a
   * trailing date make the collision structurally impossible instead of
   * something to maintain a list for.
   *
   * The date is read in UTC, matching the DOS stamps the zip writer packs.
   * Someone building a lesson late at night east of Greenwich sees
   * yesterday's date, which is the cost of having the name and the contents
   * agree and of having an unchanged lesson rebuild to the same filename
   * rather than collecting a "(1)" copy.
   */
  return `lesson-${lessonId}-${year}${month}${day}.zip`;
}

function checkLessonId(lessonId: string): void {
  if (!SAFE_LESSON_ID.test(lessonId)) {
    throw new Error(
      `archive: lesson id ${JSON.stringify(lessonId)} is not a slug; it may only contain letters, digits, dot, hyphen and underscore.`,
    );
  }
}

/**
 * The characters Win32 rejects in a filename.
 *
 * The forward slash is absent on purpose: inside an archive it is the path
 * separator, and the segments either side of it are what get checked.
 */
const ILLEGAL_ON_WINDOWS = /[:*?"<>|]/;

/**
 * Names that are still device handles on Windows, with or without an
 * extension, and in every directory at once.
 *
 * The check is against the part before the first dot, because `con.png` is
 * the device just as much as `con` is, and it is case-insensitive because the
 * device names are.
 */
const DOS_DEVICES = new Set([
  'con',
  'prn',
  'aux',
  'nul',
  ...Array.from({ length: 9 }, (_, i) => `com${i + 1}`),
  ...Array.from({ length: 9 }, (_, i) => `lpt${i + 1}`),
]);

export function buildArchive(input: ArchiveInput, at: Date): Uint8Array {
  // Checked here as well as in archiveName so that a caller finds out while
  // building rather than after the bytes exist and the only thing left to do
  // is name the file.
  checkLessonId(input.lessonId);

  // A zip of nothing is a perfectly valid zip and the writer will make one.
  // It is not a valid lesson, and a teacher who clicks download and receives
  // 22 bytes cannot tell that from a lesson that failed to render.
  if (input.files.length === 0) {
    throw new Error('archive: a lesson archive with no files in it is not worth downloading.');
  }

  // Windows and macOS both compare filenames case-insensitively, so two paths
  // differing only in case extract over each other and the teacher silently
  // ends up with one file where the archive listed two. zip.ts refuses the
  // exact duplicate; this is the half that depends on who receives the file.
  const seen = new Map<string, string>();

  for (const file of input.files) {
    checkExtractable(file.path);

    const folded = file.path.toLowerCase();
    const first = seen.get(folded);
    if (first !== undefined) {
      throw new Error(
        `archive: ${first} and ${file.path} differ only in case, and would overwrite each other on Windows and macOS.`,
      );
    }
    seen.set(folded, file.path);
  }

  // Paths are passed down exactly as given. zip.ts applies its own refusals
  // underneath — escapes, duplicates, the ZIP64 limits — and the two layers
  // stack rather than one restating the other.
  return zip(input.files, at);
}

/**
 * Whether a path can survive extraction on the machines this archive is for.
 *
 * These rules are about Windows rather than about the zip format, which is
 * why they live here and not in the writer. An archive that breaks them still
 * builds and still opens; the extraction is what fails, on the machine of
 * whichever student received the file, with an error naming a temporary
 * directory and nothing about lessons.
 */
function checkExtractable(path: string): void {
  for (const segment of path.split('/')) {
    if (ILLEGAL_ON_WINDOWS.test(segment)) {
      throw new Error(
        `archive: ${path} contains a character Windows cannot put in a filename.`,
      );
    }

    // Windows silently strips a trailing dot or space rather than refusing
    // it, which is worse than an error: the file extracts under a name that
    // is not the one the lesson links to, so the link simply goes dead.
    if (segment.endsWith('.') || segment.endsWith(' ')) {
      throw new Error(
        `archive: ${path} has a segment ending in a dot or a space, which Windows would silently rename.`,
      );
    }

    const base = segment.split('.')[0]!.toLowerCase();
    if (DOS_DEVICES.has(base)) {
      throw new Error(`archive: ${path} uses ${base}, which is a reserved device name on Windows.`);
    }
  }
}
