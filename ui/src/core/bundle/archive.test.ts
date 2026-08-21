import { describe, expect, it } from 'vitest';
import { archiveName, buildArchive } from './archive';
import { zip } from './zip';

/** 2026-08-21T09:30:20Z — a fixed instant, so every expectation is a constant. */
const AT = new Date(Date.UTC(2026, 7, 21, 9, 30, 20));

describe('archiveName', () => {
  it('names the download after the lesson and the day it was built', () => {
    // This is the string a teacher sees in their downloads folder, and the
    // one they will scroll past a hundred others to find later. The lesson id
    // is what makes it recognisable and the date is what keeps two builds of
    // the same lesson from silently overwriting each other.
    expect(archiveName('mnist-cnn', AT)).toBe('lesson-mnist-cnn-20260821.zip');
  });

  it('zero-pads the month and the day, so the names sort chronologically', () => {
    // A downloads folder sorted by name is how a teacher finds last week's
    // lesson. Unpadded, 2026-1-5 sorts between 2026-11-30 and 2026-12-01, and
    // the ordering that makes the folder usable quietly stops holding.
    expect(archiveName('a', new Date(Date.UTC(2026, 0, 5)))).toBe('lesson-a-20260105.zip');
    expect(archiveName('a', new Date(Date.UTC(2026, 11, 31)))).toBe('lesson-a-20261231.zip');
  });

  it('reads the date from `at` in UTC, matching the timestamps inside the archive', () => {
    // The zip writer packs its DOS stamps in UTC so that the same lesson
    // produces the same bytes anywhere. The filename follows the same clock
    // for the same reason and for one more: a teacher who rebuilds an
    // unchanged lesson should overwrite the file they already have rather
    // than collect a second copy with a "(1)" suffix.
    //
    // The visible cost is that someone building a lesson late at night east
    // of Greenwich sees yesterday's date. That is the same trade the DOS
    // stamps make, and making the two disagree would be worse than either.
    const lateInTaipei = new Date('2026-08-22T01:00:00+08:00');

    expect(archiveName('mnist-cnn', lateInTaipei)).toBe('lesson-mnist-cnn-20260821.zip');
  });

  it('refuses a lesson id that would make an illegal Windows filename', () => {
    // Windows rejects : * ? " < > | / and backslash outright, and a name
    // containing one cannot be saved at all — the download fails with a
    // browser-level error that says nothing about lessons. A control
    // character is the same story with a worse message.
    //
    // The id is documented as a slug, so anything outside the safe set is a
    // bug upstream rather than something to paper over. Sanitising instead
    // would be worse than refusing: two different lesson ids could sanitise
    // to the same filename and silently overwrite each other's archives.
    const illegal = [
      'a:b',
      'a*b',
      'a?b',
      'a"b',
      'a<b',
      'a>b',
      'a|b',
      'a/b',
      'a b',
      `a${String.fromCharCode(9)}b`,
      `a${String.fromCharCode(0)}b`,
      'a\\b',
      '卷積',
      '',
    ];

    for (const lessonId of illegal) {
      expect(() => archiveName(lessonId, AT)).toThrow(/lesson id/i);
    }
  });

  it('accepts the slug shapes a lesson id actually takes', () => {
    // Letters, digits, hyphens, underscores and dots cover every id the
    // plugin generates, and pinning them from this side means tightening the
    // rule later cannot quietly break a real download.
    expect(archiveName('mnist-cnn', AT)).toBe('lesson-mnist-cnn-20260821.zip');
    expect(archiveName('lab_03', AT)).toBe('lesson-lab_03-20260821.zip');
    expect(archiveName('v1.2', AT)).toBe('lesson-v1.2-20260821.zip');
    expect(archiveName('CNN2026', AT)).toBe('lesson-CNN2026-20260821.zip');
  });

  it('cannot collide with a reserved DOS device name', () => {
    // CON, PRN, AUX, NUL and the COM and LPT series are still unusable as
    // filenames on Windows, extension or not: saving CON.zip fails. The
    // constant `lesson-` prefix makes that structurally impossible rather
    // than something to check for, because a reserved name is the whole base
    // name and every name here has a prefix and a date around it.
    expect(archiveName('con', AT)).toBe('lesson-con-20260821.zip');
    expect(archiveName('nul', AT)).toBe('lesson-nul-20260821.zip');
  });

  it('refuses an instant it cannot date', () => {
    // A provenance timestamp that failed to parse would otherwise produce
    // lesson-x-NaNNaNNaN.zip, which is a legal filename and therefore
    // downloads happily.
    expect(() => archiveName('a', new Date('not a date'))).toThrow(/valid|Invalid/i);
  });
});

describe('buildArchive', () => {
  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

  /** The file set every lesson produces, which is the case that must work. */
  function lessonFiles() {
    return [
      { path: 'lesson.md', bytes: utf8('# 卷積神經網路\n') },
      { path: 'lesson.html', bytes: utf8('<h1>Lesson</h1>') },
      { path: 'graph.json', bytes: utf8('{"nodes":[],"edges":[]}') },
      { path: 'exercise/starter.json', bytes: utf8('{"nodes":[]}') },
      { path: 'exercise/answer.json', bytes: utf8('{"nodes":[]}') },
      { path: 'steps/step-01.png', bytes: png },
      { path: 'steps/step-02.png', bytes: png },
    ];
  }

  it('hands the files to the zip writer without touching their bytes', () => {
    // The contract is that this module owns the archive's SHAPE and nothing
    // else: the Markdown, the page and the screenshots are already rendered
    // by the time they arrive. Byte-equality with a direct zip of the same
    // list is the strongest way to state that — it fails if this module
    // reorders the entries, rewrites a path, adds a manifest, or re-encodes
    // so much as one file.
    const files = lessonFiles();

    const built = buildArchive({ lessonId: 'mnist-cnn', files }, AT);

    expect(Array.from(built)).toEqual(Array.from(zip(files, AT)));
  });

  it('refuses to build an archive with no files in it', () => {
    // A zip of nothing is a valid zip, and the writer will happily make one.
    // It is not a valid LESSON, though, and a teacher who clicks download and
    // receives 22 bytes has no way to tell that from a lesson that failed to
    // render. An error names the problem where a tiny file cannot.
    expect(() => buildArchive({ lessonId: 'mnist-cnn', files: [] }, AT)).toThrow(
      /no files|empty/i,
    );
  });

  it('refuses two paths that differ only in case', () => {
    // The zip writer already refuses an exact duplicate, but Windows and
    // macOS both compare filenames case-insensitively, so these two extract
    // over each other and the teacher silently gets one file. The archive
    // would list two, which makes it look like the extraction went fine.
    const files = [
      { path: 'lesson.md', bytes: utf8('a') },
      { path: 'steps/Lesson.MD', bytes: utf8('b') },
      { path: 'steps/lesson.md', bytes: utf8('c') },
    ];

    expect(() => buildArchive({ lessonId: 'a', files }, AT)).toThrow(/case/i);
  });

  it('refuses a path Windows cannot create', () => {
    // These are the characters Win32 rejects in a filename. The archive still
    // builds and still opens; the extraction is what fails, on the machine of
    // whichever student got the file, with an error naming a temp directory.
    const rejected = [
      'steps/step:01.png',
      'steps/step*.png',
      'what?.md',
      'a"b.md',
      'a<b.md',
      'a>b.md',
      'a|b.md',
      // Windows silently strips a trailing dot or space from a name, so this
      // one does not fail — it extracts to a DIFFERENT filename than the one
      // the lesson refers to, and the link in the Markdown goes dead.
      'steps/step-01 /x.png',
      'steps/step-01./x.png',
      'lesson.md ',
    ];

    for (const path of rejected) {
      expect(() =>
        buildArchive({ lessonId: 'a', files: [{ path, bytes: utf8('x') }] }, AT),
      ).toThrow(/windows|reserved/i);
    }
  });

  it('refuses a reserved DOS device name anywhere in a path', () => {
    // CON, PRN, AUX, NUL and the COM and LPT series cannot be filenames on
    // Windows even with an extension, and the rule applies to every directory
    // in the path as well. Unlike the archive filename, these paths have no
    // prefix protecting them: a step whose screenshot is called `con.png` is
    // a plausible accident.
    const reserved = ['con.png', 'steps/NUL.png', 'aux/step-01.png', 'steps/COM1.png', 'lpt9'];

    for (const path of reserved) {
      expect(() =>
        buildArchive({ lessonId: 'a', files: [{ path, bytes: utf8('x') }] }, AT),
      ).toThrow(/reserved/i);
    }
  });

  it('leaves a name that merely starts with a device name alone', () => {
    // The rule is about the whole base name, not a prefix. `console.png` and
    // `contents.md` are ordinary files, and a check written with startsWith
    // would reject them while still passing every test above.
    const files = [
      { path: 'steps/console.png', bytes: png },
      { path: 'contents.md', bytes: utf8('x') },
      { path: 'auxiliary/notes.md', bytes: utf8('x') },
      // A space before the extension is legal on Windows; only a space at the
      // very end of a segment is the one that gets silently stripped.
      { path: 'step 01.png', bytes: png },
    ];

    expect(() => buildArchive({ lessonId: 'a', files }, AT)).not.toThrow();
  });

  it('still refuses whatever the zip writer refuses', () => {
    // The two layers stack rather than replacing each other. This module has
    // no opinion about `..`, so the refusal has to arrive from underneath —
    // and if a future edit here started normalising paths before passing them
    // down, this is the test that would notice.
    expect(() =>
      buildArchive({ lessonId: 'a', files: [{ path: '../escape.md', bytes: utf8('x') }] }, AT),
    ).toThrow(/\.\.\/escape\.md/);
  });

  it('refuses a lesson id it could not name the download after', () => {
    // The id is checked here rather than only in archiveName so that a
    // caller finds out while building, not after the bytes exist and the
    // only thing left to do is name the file.
    expect(() =>
      buildArchive({ lessonId: 'a/b', files: [{ path: 'lesson.md', bytes: utf8('x') }] }, AT),
    ).toThrow(/lesson id/i);
  });

  it('builds the real lesson layout without complaint', () => {
    // Every refusal above is broad, and a rule that rejects the actual
    // archive would be caught here and nowhere else.
    expect(() => buildArchive({ lessonId: 'mnist-cnn', files: lessonFiles() }, AT)).not.toThrow();
  });
});

function utf8(text: string): Uint8Array {
  return new TextEncoder().encode(text);
}
