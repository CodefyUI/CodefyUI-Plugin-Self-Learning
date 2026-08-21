import { describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { zip } from './zip';
import { crc32 } from './crc32';

/** 2026-08-21T09:30:20Z — a fixed instant, so every expectation is a constant. */
const AT = new Date(Date.UTC(2026, 7, 21, 9, 30, 20));

function view(archive: Uint8Array): DataView {
  return new DataView(archive.buffer, archive.byteOffset, archive.byteLength);
}
function u32(archive: Uint8Array, at: number): number {
  return view(archive).getUint32(at, true);
}
function u16(archive: Uint8Array, at: number): number {
  return view(archive).getUint16(at, true);
}
function utf8(text: string): Uint8Array {
  return new TextEncoder().encode(text);
}

const LOCAL_HEADER = 0x04034b50;
const CENTRAL_HEADER = 0x02014b50;
const EOCD = 0x06054b50;

describe('zip', () => {
  it('starts with a local file header signature', () => {
    // Offset 0 of a zip is the first entry's local header. A decoder that
    // scans forwards rather than reading the central directory relies on it,
    // and so does every "is this a zip" content sniffer.
    const archive = zip([{ path: 'lesson.md', bytes: utf8('# Lesson') }], AT);

    expect(u32(archive, 0)).toBe(LOCAL_HEADER);
  });
  it('ends with an end-of-central-directory record', () => {
    // A decoder opens a zip from the BACK: the EOCD is the only structure at a
    // predictable place, and everything else is found through it. With no
    // archive comment the record is exactly 22 bytes, so it starts at
    // length - 22 and nothing has to be scanned for.
    const archive = zip([{ path: 'lesson.md', bytes: utf8('# Lesson') }], AT);

    expect(u32(archive, archive.length - 22)).toBe(EOCD);
  });
  it('points the EOCD at a real central directory', () => {
    // EOCD+16 holds the offset the decoder seeks to before reading any entry.
    // If it is wrong the archive opens as empty rather than failing loudly,
    // which is the worst way for this to break: the teacher gets a zip that
    // Explorer says is fine and that contains nothing.
    const archive = zip([{ path: 'lesson.md', bytes: utf8('# Lesson') }], AT);
    const eocd = archive.length - 22;

    const centralDirectory = u32(archive, eocd + 16);

    expect(u32(archive, centralDirectory)).toBe(CENTRAL_HEADER);
  });
  it('counts the entries in both EOCD count fields', () => {
    // EOCD+8 counts the records on this disk and EOCD+10 counts them across
    // the whole archive. Multi-disk zips are long dead, so the two are always
    // equal here, but a decoder is free to trust either one and some do — a
    // writer that fills in only one produces an archive that opens correctly
    // in some tools and looks empty in others.
    const archive = zip(
      [
        { path: 'lesson.md', bytes: utf8('# Lesson') },
        { path: 'graph.json', bytes: utf8('{}') },
        { path: 'answer.json', bytes: utf8('{}') },
      ],
      AT,
    );
    const eocd = archive.length - 22;

    expect(u16(archive, eocd + 8)).toBe(3);
    expect(u16(archive, eocd + 10)).toBe(3);
  });
  it('points every central directory entry at its own local header', () => {
    // Central+42 is the relative offset of the local header, and it is how a
    // decoder reaches the bytes. Three entries of different lengths mean a
    // writer that forgot to advance the running offset cannot pass by
    // accident: only the first entry starts at 0.
    const archive = zip(
      [
        { path: 'lesson.md', bytes: utf8('# Lesson') },
        { path: 'graph.json', bytes: utf8('{"nodes":[]}') },
        { path: 'steps/step-01.png', bytes: new Uint8Array([1, 2, 3, 4, 5]) },
      ],
      AT,
    );

    const starts = centralRecords(archive).map((record) => u32(archive, record + 42));

    expect(starts).toHaveLength(3);
    expect(new Set(starts).size).toBe(3);
    for (const start of starts) {
      expect(u32(archive, start)).toBe(LOCAL_HEADER);
    }
  });
  it('declares version 2.0 and flags the names as UTF-8, in both headers', () => {
    // Version 20 means "2.0", the level that defines STORE and DEFLATE. It is
    // the floor every decoder supports, and claiming anything higher would
    // turn tools away for features this writer does not use.
    //
    // Bit 11 of the general purpose flag is the one that matters for names.
    // Without it a decoder is entitled to read the name in its own OEM code
    // page, which on a Chinese-language Windows means cp950 — so a path that
    // is not pure ASCII extracts under a mangled name. The names really are
    // UTF-8 here, because that is all TextEncoder produces, so the flag is
    // set unconditionally rather than only when a name happens to be wide.
    const archive = zip([{ path: 'lesson.md', bytes: utf8('# Lesson') }], AT);
    const central = centralRecords(archive)[0]!;

    expect(u16(archive, 4)).toBe(20);
    expect(u16(archive, 6) & 0x0800).toBe(0x0800);

    expect(u16(archive, central + 6)).toBe(20);
    expect(u16(archive, central + 8) & 0x0800).toBe(0x0800);
  });
  it('stores the bytes verbatim, with both size fields equal to their length', () => {
    // Method 0 is STORE: the entry data IS the file, byte for byte. Because
    // nothing is compressed, the compressed and uncompressed sizes are the
    // same number, and a decoder that reads either one lands on the same
    // boundary. The screenshots in a lesson are PNG, which is already
    // deflated, so this costs the archive almost nothing.
    const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0xff, 0x00]);
    const archive = zip([{ path: 'steps/step-01.png', bytes: png }], AT);
    const central = centralRecords(archive)[0]!;

    expect(u16(archive, 8)).toBe(0);
    expect(u16(archive, central + 10)).toBe(0);

    expect(u32(archive, 18)).toBe(png.length);
    expect(u32(archive, 22)).toBe(png.length);
    expect(u32(archive, central + 20)).toBe(png.length);
    expect(u32(archive, central + 24)).toBe(png.length);

    const data = 30 + u16(archive, 26);
    expect([...archive.subarray(data, data + png.length)]).toEqual([...png]);
  });

  it('records the CRC of the stored bytes in both headers', () => {
    // The CRC is what a decoder uses to decide the entry is intact. Getting
    // it wrong produces an archive that lists and extracts and then reports
    // every file as corrupt, so it is worth pinning against the checksum
    // function directly rather than against a literal nobody can check.
    const bytes = utf8('# 卷積神經網路\n\nA lesson body.\n');
    const archive = zip([{ path: 'lesson.md', bytes }], AT);
    const central = centralRecords(archive)[0]!;

    expect(u32(archive, 14)).toBe(crc32(bytes));
    expect(u32(archive, central + 16)).toBe(crc32(bytes));
  });
  it('takes the DOS date and time from `at`, in UTC, in both headers', () => {
    // DOS packs a timestamp into two 16-bit words: the date is
    // ((year - 1980) << 9) | (month << 5) | day, and the time is
    // (hour << 11) | (minute << 5) | (second >> 1). AT is
    // 2026-08-21T09:30:20Z, so the date is (46 << 9) | (8 << 5) | 21 and the
    // time is (9 << 11) | (30 << 5) | 10.
    //
    // The fields are read in UTC rather than local time. A DOS timestamp
    // carries no zone, so the alternative would make the same lesson produce
    // different archive bytes on a teacher's machine in Taipei and a
    // colleague's in Berlin, which is exactly the reproducibility the caller
    // passes `at` to get. The visible cost is that a file listing shows the
    // UTC wall clock.
    const archive = zip([{ path: 'lesson.md', bytes: utf8('# Lesson') }], AT);
    const central = centralRecords(archive)[0]!;

    expect(u16(archive, 10)).toBe((9 << 11) | (30 << 5) | 10);
    expect(u16(archive, 12)).toBe((46 << 9) | (8 << 5) | 21);
    expect(u16(archive, central + 12)).toBe((9 << 11) | (30 << 5) | 10);
    expect(u16(archive, central + 14)).toBe((46 << 9) | (8 << 5) | 21);
  });

  it('writes a different `at` as different bytes, so the clock is never consulted', () => {
    // The previous test would still pass if the writer ignored `at` and
    // happened to run on the right day. This one cannot: an archive stamped
    // 2001 and an archive stamped 2026 have to differ, and the only source
    // for either is the argument.
    const entry = [{ path: 'lesson.md', bytes: utf8('# Lesson') }];

    const old = zip(entry, new Date(Date.UTC(2001, 0, 1, 0, 0, 0)));

    expect(u16(old, 12)).toBe((21 << 9) | (1 << 5) | 1);
    expect(u16(old, 10)).toBe(0);
    expect(u16(old, 12)).not.toBe(u16(zip(entry, AT), 12));
  });

  it('rounds the seconds down, because a DOS time field has two-second steps', () => {
    // The second is stored in five bits, so it counts two-second intervals.
    // An odd second is not representable and is truncated rather than
    // rounded up, which keeps the stamp from ever running ahead of `at`.
    const entry = [{ path: 'lesson.md', bytes: utf8('# Lesson') }];

    const even = zip(entry, new Date(Date.UTC(2026, 7, 21, 9, 30, 20)));
    const odd = zip(entry, new Date(Date.UTC(2026, 7, 21, 9, 30, 21)));

    expect(u16(odd, 10)).toBe(u16(even, 10));
  });
  it('writes a valid empty archive for an empty entry list', () => {
    // Nothing but an EOCD claiming nothing. This is a real case rather than a
    // curiosity: a lesson that failed every step still has to produce a file
    // the caller can hand back, and 22 well-formed bytes are easier to
    // explain than a download that silently never starts.
    const archive = zip([], AT);

    expect(archive.length).toBe(22);
    expect(u32(archive, 0)).toBe(EOCD);
    expect(u16(archive, 8)).toBe(0);
    expect(u16(archive, 10)).toBe(0);
    expect(u32(archive, 12)).toBe(0);
    // A directory of no records is zero bytes long and starts at zero. This
    // is byte for byte the empty archive every other writer produces.
    expect(u32(archive, 16)).toBe(0);
    expect([...archive.subarray(4)]).toEqual(new Array(18).fill(0));
  });

  it('refuses a path that could write outside the extraction directory', () => {
    // This archive is handed to students, who will extract it with whatever
    // tool their machine offers, and plenty of them still resolve a stored
    // path relative to the current directory without normalising it first.
    // A leading slash or a `..` segment turns "unzip the lesson" into an
    // arbitrary file write, so the writer will not encode one at all.
    //
    // A backslash is refused for the same reason from the other direction:
    // the specification says separators are forward slashes, so a backslash
    // is a literal character in a name — but Windows decoders treat it as a
    // separator anyway, which makes `..\..\x` an escape that a forward-slash
    // check alone would wave through.
    const unsafe = [
      '/etc/passwd',
      '../secrets.txt',
      'steps/../../escape.png',
      '..',
      'steps\\step-01.png',
      'C:\\Windows\\notes.txt',
    ];

    for (const path of unsafe) {
      expect(() => zip([{ path, bytes: utf8('x') }], AT)).toThrow(/path/i);
    }
  });

  it('refuses a path that is empty, non-canonical, or names a directory', () => {
    // None of these can escape anywhere, but each one extracts to something
    // other than what it says. A `.` or a doubled slash is a different string
    // from the canonical form, so a caller checking the archive against its
    // own file list would not match; a trailing slash declares a directory,
    // and this writer only ever stores files.
    const rejected = ['', 'steps//step-01.png', './lesson.md', 'steps/', 'a/./b.txt'];

    for (const path of rejected) {
      expect(() => zip([{ path, bytes: utf8('x') }], AT)).toThrow(/path/i);
    }
  });

  it('refuses a path containing a control character', () => {
    // A NUL ends the name early in any decoder written in C, so a path of
    // "lesson.md\0.exe" lists as lesson.md and can extract as something else
    // entirely. The rest of the range is refused with it because none of the
    // three platforms this has to extract on will accept one in a filename,
    // and a newline in particular would arrive from a path built by joining
    // lines that were never meant to be joined.
    const control = [0x00, 0x0a, 0x0d, 0x1f, 0x7f];

    for (const code of control) {
      const path = `lesson${String.fromCharCode(code)}.md`;
      expect(() => zip([{ path, bytes: utf8('x') }], AT)).toThrow(/control character/i);
    }
  });

  it('refuses a path too long for the name length field', () => {
    // The file name length is sixteen bits in both headers, so a longer name
    // would be written with a truncated length and every byte past the cut
    // would be read as the start of the file data. The archive would open and
    // the first entry would be nonsense.
    //
    // The limit is on the ENCODED length, which is why it is checked after
    // encoding rather than against path.length: a name of Chinese characters
    // reaches it in a third of the characters an ASCII one would.
    const tooLong = 'a'.repeat(70000);

    expect(() => zip([{ path: tooLong, bytes: utf8('x') }], AT)).toThrow(/70000/);

    const wide = '卷'.repeat(30000);
    expect(() => zip([{ path: wide, bytes: utf8('x') }], AT)).toThrow(/90000/);
  });

  it('accepts the ordinary nested paths a lesson actually uses', () => {
    // The refusals above are broad enough to be worth pinning from the other
    // side, so that tightening them later cannot quietly break the real
    // archive. These six are the shape every lesson produces.
    const paths = [
      'lesson.md',
      'lesson.html',
      'graph.json',
      'exercise/starter.json',
      'exercise/answer.json',
      'steps/step-01.png',
    ];

    expect(() =>
      zip(paths.map((path) => ({ path, bytes: utf8('x') })), AT),
    ).not.toThrow();
  });

  it('refuses two entries with the same path', () => {
    // A zip can hold the same name twice and decoders disagree about what
    // that means: some extract the first, some the last, some prompt. The
    // teacher would get one file where the lesson listed two, and which one
    // survived would depend on their unzip tool.
    const entries = [
      { path: 'steps/step-01.png', bytes: utf8('first') },
      { path: 'lesson.md', bytes: utf8('body') },
      { path: 'steps/step-01.png', bytes: utf8('second') },
    ];

    expect(() => zip(entries, AT)).toThrow(/steps\/step-01\.png/);
  });
  it('accepts exactly 65535 entries and refuses 65536', () => {
    // The EOCD counts records in sixteen bits, so 65535 is the last count it
    // can state. One more wraps to zero and the archive claims to be empty
    // while still containing every byte — it opens, it lists nothing, and
    // nothing about the file says why. Both sides of the boundary are pinned
    // because an off-by-one is the whole failure mode here.
    const many = (count: number) =>
      Array.from({ length: count }, (_, i) => ({
        path: `steps/step-${i}.png`,
        bytes: new Uint8Array(1),
      }));

    const full = zip(many(0xffff), AT);
    expect(u16(full, full.length - 22 + 10)).toBe(0xffff);

    expect(() => zip(many(0x10000), AT)).toThrow(/65535|ZIP64/i);
  });

  it('refuses an archive that would not fit in 4 GiB', () => {
    // Every size and offset in a classic zip is 32 bits. Past 4 GiB the
    // central directory offset wraps and points into the middle of a file,
    // which is ZIP64's territory and not something this writer implements.
    //
    // The bytes are declared rather than allocated: four gigabytes cannot be
    // held in a browser tab, and the guard deliberately runs before anything
    // reads or copies them, so a length is all it ever looks at. That
    // ordering is the property under test as much as the limit is.
    const huge = (name: string, length: number) =>
      ({ path: `${name}.bin`, bytes: { length } as unknown as Uint8Array });

    expect(() => zip([huge('a', 0x80000000), huge('b', 0x80000000)], AT)).toThrow(
      /4 GiB|ZIP64/i,
    );


    // The message carries the exact total rather than a rounded one, which
    // pins the arithmetic: two local headers, two central headers, two copies
    // of each name, both payloads and the EOCD. Asserting only that it threw
    // would pass just as well against a guard that fires at any large size.
    expect(() => zip([huge('a', 0x80000000), huge('b', 0x80000000)], AT)).toThrow(
      String(4294967490),
    );
  });

  it('names the offending value when it refuses, so the report can say what broke', () => {
    // A download that fails with "could not create archive" tells a teacher
    // nothing and tells the next maintainer less. Every refusal carries the
    // path or the number that caused it.
    expect(() => zip([{ path: '../escape.md', bytes: utf8('x') }], AT)).toThrow(
      /\.\.\/escape\.md/,
    );
    expect(() =>
      zip(
        Array.from({ length: 0x10000 }, (_, i) => ({
          path: `f-${i}.bin`,
          bytes: new Uint8Array(0),
        })),
        AT,
      ),
    ).toThrow(/65536/);
  });
  it('refuses an instant a DOS stamp cannot represent', () => {
    // The year is stored as seven bits counted from 1980, so 1980 to 2107 is
    // the whole range. Outside it the subtraction goes negative or overflows
    // into the month bits and the entry gets a date that is not merely wrong
    // but impossible — month 14, say — which some tools then refuse to list.
    //
    // An invalid Date is the case that actually happens: a provenance
    // timestamp that failed to parse arrives as NaN, every shift below
    // collapses to zero, and the entry claims day 0 of month 0. Refusing
    // turns a silently malformed archive into a stack trace next to the bug.
    expect(() => zip([], new Date(Date.UTC(1979, 11, 31)))).toThrow(/1980/);
    expect(() => zip([], new Date(Date.UTC(2108, 0, 1)))).toThrow(/2107/);
    expect(() => zip([], new Date('not a date'))).toThrow(/valid|Invalid/i);
  });

  it('accepts both ends of the representable range', () => {
    // 1980 and 2107 are inside the range, not outside it, and a guard written
    // with the wrong comparison would reject them while still passing every
    // test above.
    expect(() => zip([], new Date(Date.UTC(1980, 0, 1)))).not.toThrow();
    expect(() => zip([], new Date(Date.UTC(2107, 11, 31, 23, 59, 58)))).not.toThrow();
  });
});
/**
 * The byte offset of each central directory record, found the way a decoder
 * finds them: read the EOCD, seek to the directory, then walk it record by
 * record using each one's declared name, extra and comment lengths.
 */
function centralRecords(archive: Uint8Array): number[] {
  const eocd = archive.length - 22;
  const count = u16(archive, eocd + 10);
  let at = u32(archive, eocd + 16);

  const records: number[] = [];
  for (let i = 0; i < count; i++) {
    records.push(at);
    at += 46 + u16(archive, at + 28) + u16(archive, at + 30) + u16(archive, at + 32);
  }
  return records;
}

/**
 * The test that decides whether any of the above meant anything.
 *
 * Every assertion in this file so far reads the archive with offsets taken
 * from the same understanding of the format that wrote it, so a
 * misunderstanding would be invisible: the reader and the writer would agree
 * with each other and disagree with the world. The only way to find that out
 * is to hand the bytes to a decoder that shares no code and no assumptions
 * with this one, and see whether the files come back.
 *
 * Node's zlib cannot help — it does gzip and raw deflate streams, not the zip
 * container — so the decoder has to be a real program on the machine. Three
 * are tried in turn and the first available one wins; if none is present the
 * test skips loudly rather than passing quietly, because a green run that
 * silently verified nothing is worse than a missing one.
 *
 * This file may reach for node: modules where core/ may not. The architecture
 * test that forbids them excludes *.test.ts precisely so that a test can do
 * something the code it tests cannot.
 */
interface Decoder {
  name: string;
  available: () => boolean;
  extract: (archive: string, into: string) => void;
}

function probe(command: string, args: string[]): string {
  try {
    return execFileSync(command, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return '';
  }
}

const DECODERS: Decoder[] = [
  {
    // Windows 10 and later ship bsdtar as tar.exe, and bsdtar reads zip. GNU
    // tar does not, and on a machine with Git installed `tar` may well be GNU
    // tar, so the version banner is checked rather than the name.
    name: 'bsdtar (tar -xf)',
    available: () => /bsdtar/i.test(probe('tar', ['--version'])),
    extract: (archive, into) =>
      execFileSync('tar', ['-xf', archive, '-C', into], { stdio: 'pipe' }),
  },
  {
    name: 'Info-ZIP unzip',
    available: () => /unzip/i.test(probe('unzip', ['-v'])),
    extract: (archive, into) =>
      execFileSync('unzip', ['-qq', archive, '-d', into], { stdio: 'pipe' }),
  },
  {
    name: 'PowerShell Expand-Archive',
    available: () =>
      probe('powershell', ['-NoProfile', '-Command', '$PSVersionTable.PSVersion.Major']).trim() !==
      '',
    extract: (archive, into) =>
      execFileSync(
        'powershell',
        [
          '-NoProfile',
          '-Command',
          `Expand-Archive -LiteralPath '${archive}' -DestinationPath '${into}' -Force`,
        ],
        { stdio: 'pipe' },
      ),
  },
];

/** Every file under `dir`, as archive-style forward-slash paths. */
function walk(dir: string, prefix = ''): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const name = prefix === '' ? entry.name : `${prefix}/${entry.name}`;
    if (entry.isDirectory()) found.push(...walk(join(dir, entry.name), name));
    else found.push(name);
  }
  return found.sort();
}

describe('zip, read back by a decoder that shares no code with it', () => {
  const decoder = DECODERS.find((candidate) => candidate.available());

  it('extracts every entry byte for byte', (ctx) => {
    if (decoder === undefined) {
      ctx.skip(
        'no external zip decoder on this machine — tried bsdtar (tar -xf), Info-ZIP unzip, and PowerShell Expand-Archive',
      );
      return;
    }
    // Which decoder verified the archive is part of the result: a round trip
    // that passed under bsdtar and one that was never run look identical in a
    // summary line otherwise.
    console.info(`zip round-trip verified with: ${decoder.name}`);

    // A binary file holding all 256 byte values catches the mangling a text
    // extractor would do — a decoder in text mode rewrites 0x0A to 0x0D 0x0A
    // and truncates at 0x1A, and either would silently corrupt the PNGs.
    const everyByte = new Uint8Array(256);
    for (let i = 0; i < 256; i++) everyByte[i] = i;

    const files: { path: string; bytes: Uint8Array }[] = [
      // Non-ASCII content, which is the normal case: lessons are written in
      // Traditional Chinese. The bytes must survive as UTF-8 rather than
      // being re-encoded into the console code page on the way out.
      {
        path: 'lesson.md',
        bytes: utf8('# 卷積神經網路\n\n第一步：建立輸入節點。\n\nMixed 中英文 content.\n'),
      },
      { path: 'graph.json', bytes: utf8('{"nodes":[],"edges":[]}') },
      { path: 'steps/step-01.png', bytes: everyByte },
      { path: 'exercise/answer.json', bytes: utf8('{"removed":["conv-1"]}') },
      // A zero-length file is a real case — an empty answer key — and it is
      // the one entry whose CRC and sizes are all zero, so a decoder that
      // mishandles it fails here rather than in front of a teacher.
      { path: 'exercise/notes.txt', bytes: new Uint8Array(0) },
    ];

    const work = mkdtempSync(join(tmpdir(), 'codefyui-zip-'));
    try {
      const archivePath = join(work, 'lesson.zip');
      const into = join(work, 'out');
      mkdirSync(into);
      writeFileSync(archivePath, zip(files, AT));

      // Extraction itself is an assertion. Every decoder here verifies the
      // CRC of each entry as it writes it, so a bad checksum, a wrong size,
      // or an offset that points at the wrong place throws out of this call.
      decoder.extract(archivePath, into);

      expect(walk(into)).toEqual(files.map((file) => file.path).sort());

      for (const file of files) {
        const back = new Uint8Array(readFileSync(join(into, ...file.path.split('/'))));
        expect(Array.from(back)).toEqual(Array.from(file.bytes));
      }
    } finally {
      rmSync(work, { recursive: true, force: true });
    }
  });
});
