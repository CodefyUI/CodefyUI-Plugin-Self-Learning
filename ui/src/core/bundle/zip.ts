/**
 * A zip writer, STORE only.
 *
 * A lesson leaves this plugin as a dozen or so files: the Markdown, a
 * printable page, the graph JSON, the exercise, the answer key, and one PNG
 * per step. Handing those to a browser as a dozen separate download clicks
 * makes Chrome raise its multiple-download prompt, so they go out as one
 * archive instead.
 *
 * Nothing here compresses. The screenshots are PNG, which is already
 * deflated, and the JSON and Markdown are tens of kilobytes, so DEFLATE would
 * buy back a fraction of a percent in exchange for shipping a compression
 * library to every browser that loads the plugin. Method 0 keeps the writer
 * small enough that a reader can check it against the specification.
 *
 * The one rule the whole module is organised around: when a value will not
 * fit the field that has to hold it, REFUSE. Every size in a classic zip is
 * 32 bits and every count is 16, and a writer that lets one wrap produces an
 * archive that opens, lists plausibly, and extracts garbage. That failure
 * surfaces on a teacher's machine days later with nothing to point at, so it
 * is worth trading a download for an exception here.
 */
import { crc32 } from './crc32';

export interface ZipEntry {
  /** Forward-slash path inside the archive. ASCII only in practice, but the writer must not assume it. */
  path: string;
  bytes: Uint8Array;
}

const LOCAL_HEADER_SIGNATURE = 0x04034b50;
const CENTRAL_HEADER_SIGNATURE = 0x02014b50;
const EOCD_SIGNATURE = 0x06054b50;

/** The fixed part of each structure, before the variable-length name. */
const LOCAL_HEADER_SIZE = 30;
const CENTRAL_HEADER_SIZE = 46;
const EOCD_SIZE = 22;

/** Version 2.0 — the level that defines STORE, and the floor every tool reads. */
const VERSION_NEEDED = 20;
/** General purpose bit 11: the name in this header is UTF-8, not an OEM code page. */
const UTF8_NAMES = 0x0800;
/** Compression method 0. */
const STORED = 0;

export function zip(entries: ZipEntry[], at: Date): Uint8Array {
  const stamp = dosStamp(at);
  const encoder = new TextEncoder();
  const names = entries.map((entry) => encoder.encode(entry.path));

  // Every refusal happens before a single byte is checksummed or allocated.
  // Hashing several megabytes and then throwing would be slow for no reason,
  // and the size guard in particular has to run before anything tries to
  // allocate the archive it is refusing to build.
  checkEntries(entries, names);

  const checksums = entries.map((entry) => crc32(entry.bytes));

  const parts: Uint8Array[] = [];
  const offsets: number[] = [];
  let cursor = 0;

  /*
   * Pass one: a local file header, the name, then the file bytes, for each
   * entry in turn. The offset each header starts at is recorded, because the
   * central directory has to name it later and it is not recoverable from the
   * finished archive without walking the whole thing again.
   *
   * Local file header, from its own offset:
   *    0  signature             4
   *    4  version needed        2
   *    6  general purpose flag  2
   *    8  compression method    2
   *   10  DOS time              2
   *   12  DOS date              2
   *   14  CRC-32                4
   *   18  compressed size       4
   *   22  uncompressed size     4
   *   26  file name length      2
   *   28  extra field length    2
   *   30  file name             n
   */
  for (const [i, entry] of entries.entries()) {
    const name = names[i]!;
    offsets.push(cursor);

    const header = new Uint8Array(LOCAL_HEADER_SIZE);
    const fields = new DataView(header.buffer);
    fields.setUint32(0, LOCAL_HEADER_SIGNATURE, true);
    fields.setUint16(4, VERSION_NEEDED, true);
    fields.setUint16(6, UTF8_NAMES, true);
    fields.setUint16(8, STORED, true);
    fields.setUint16(10, stamp.time, true);
    fields.setUint16(12, stamp.date, true);
    fields.setUint32(14, checksums[i]!, true);
    // Stored, so the two sizes are the same number. Writing both matters: a
    // decoder is free to read either, and a streaming one reads the
    // compressed size to find where the next local header begins.
    fields.setUint32(18, entry.bytes.length, true);
    fields.setUint32(22, entry.bytes.length, true);
    fields.setUint16(26, name.length, true);
    // No extra field, and no data descriptor either: every size is known
    // before the header is written, so there is nothing left to backfill.
    fields.setUint16(28, 0, true);

    parts.push(header, name, entry.bytes);
    cursor += LOCAL_HEADER_SIZE + name.length + entry.bytes.length;
  }

  /*
   * Pass two: the central directory. It repeats each entry's metadata and
   * adds the offset of that entry's local header. This is the structure a
   * decoder actually reads; the local headers exist for readers that consume
   * the archive as a stream and never get to seek backwards.
   *
   * Central directory header, from its own offset:
   *    0  signature              4
   *    4  version made by        2
   *    6  version needed         2
   *    8  general purpose flag   2
   *   10  compression method     2
   *   12  DOS time               2
   *   14  DOS date               2
   *   16  CRC-32                 4
   *   20  compressed size        4
   *   24  uncompressed size      4
   *   28  file name length       2
   *   30  extra field length     2
   *   32  file comment length    2
   *   34  disk number start      2
   *   36  internal attributes    2
   *   38  external attributes    4
   *   42  local header offset    4
   *   46  file name              n
   */
  const centralStart = cursor;

  for (const [i, entry] of entries.entries()) {
    const name = names[i]!;

    const header = new Uint8Array(CENTRAL_HEADER_SIZE);
    const fields = new DataView(header.buffer);
    fields.setUint32(0, CENTRAL_HEADER_SIGNATURE, true);
    // "Made by" is version 20 with a host byte of 0, meaning MS-DOS. The host
    // byte is what tells a decoder to ignore the external attributes field
    // rather than read it as Unix permission bits, and a zero read that way
    // would extract every file with no permissions at all.
    fields.setUint16(4, VERSION_NEEDED, true);
    fields.setUint16(6, VERSION_NEEDED, true);
    fields.setUint16(8, UTF8_NAMES, true);
    fields.setUint16(10, STORED, true);
    fields.setUint16(12, stamp.time, true);
    fields.setUint16(14, stamp.date, true);
    fields.setUint32(16, checksums[i]!, true);
    fields.setUint32(20, entry.bytes.length, true);
    fields.setUint32(24, entry.bytes.length, true);
    fields.setUint16(28, name.length, true);
    fields.setUint16(30, 0, true);
    fields.setUint16(32, 0, true);
    fields.setUint16(34, 0, true);
    fields.setUint16(36, 0, true);
    fields.setUint32(38, 0, true);
    fields.setUint32(42, offsets[i]!, true);

    parts.push(header, name);
    cursor += CENTRAL_HEADER_SIZE + name.length;
  }

  /*
   * The end of central directory record, which is where a decoder starts.
   * With no archive comment it is the last 22 bytes of the file, so it can be
   * found by arithmetic instead of by scanning backwards for the signature.
   *
   *    0  signature                    4
   *    4  number of this disk          2
   *    6  disk the directory starts on 2
   *    8  records on this disk         2
   *   10  records in total             2
   *   12  size of central directory    4
   *   16  offset of central directory  4
   *   20  archive comment length       2
   */
  const eocd = new Uint8Array(EOCD_SIZE);
  const tail = new DataView(eocd.buffer);
  tail.setUint32(0, EOCD_SIGNATURE, true);
  tail.setUint16(4, 0, true);
  tail.setUint16(6, 0, true);
  // Both counts, not just one. Multi-disk archives are long dead so the two
  // are always equal here, but decoders differ over which one they trust.
  tail.setUint16(8, entries.length, true);
  tail.setUint16(10, entries.length, true);
  tail.setUint32(12, cursor - centralStart, true);
  tail.setUint32(16, centralStart, true);
  tail.setUint16(20, 0, true);

  parts.push(eocd);

  return concat(parts);
}

/**
 * Everything this writer refuses to encode.
 *
 * The checks are grouped here rather than spread through the two passes so
 * that the answer to "what will this throw on" is one function long, and so
 * that a caller who wants to pre-flight an archive has one thing to call.
 */
function checkEntries(entries: ZipEntry[], names: Uint8Array[]): void {
  // The EOCD counts records in sixteen bits. Beyond 65535 the count wraps and
  // the archive claims to hold `count - 65536` files: a decoder reads the
  // directory it is told to read and reports the rest as nothing at all.
  // Recording more than that is ZIP64's job, and this writer does not
  // implement ZIP64.
  if (entries.length > 0xffff) {
    throw new Error(
      `zip: ${entries.length} entries exceeds the 65535 a non-ZIP64 archive can record.`,
    );
  }

  const seen = new Set<string>();
  for (const [i, entry] of entries.entries()) {
    checkPath(entry.path);

    // The same name twice is legal in the format and undefined in practice:
    // decoders variously keep the first, keep the last, or prompt. The
    // teacher would end up with fewer files than the lesson listed, and which
    // ones would depend on their unzip tool.
    if (seen.has(entry.path)) {
      throw new Error(`zip: duplicate path ${entry.path}.`);
    }
    seen.add(entry.path);

    // The name length field is sixteen bits as well.
    if (names[i]!.length > 0xffff) {
      throw new Error(
        `zip: path is ${names[i]!.length} bytes as UTF-8, past the 65535 a name field can state.`,
      );
    }
  }

  // Sizes and offsets are all 32-bit, so the finished archive has to fit in
  // 4 GiB — not just the payload, because the central directory offset is one
  // of the fields that would wrap. The total is computed exactly rather than
  // approximated: a writer that refuses at 3.9 GiB would be lying about why,
  // and one that refuses at 4.1 GiB has already corrupted an archive.
  const total = entries.reduce(
    (sum, entry, i) =>
      sum +
      LOCAL_HEADER_SIZE +
      CENTRAL_HEADER_SIZE +
      2 * names[i]!.length +
      entry.bytes.length,
    EOCD_SIZE,
  );
  if (total > 0xffffffff) {
    throw new Error(
      `zip: archive would be ${total} bytes, past the 4 GiB a non-ZIP64 archive can address.`,
    );
  }
}

/**
 * The rule for what may appear as a name inside the archive.
 *
 * This archive is handed to students, who extract it with whatever tool their
 * machine offers, and plenty of those still resolve a stored path relative to
 * the working directory without normalising it first. A leading slash or a
 * `..` segment turns "unzip the lesson" into an arbitrary file write, so the
 * writer will not encode one at all rather than trusting the extractor.
 *
 * A backslash is refused from the other direction. The specification says
 * separators are forward slashes, which makes a backslash an ordinary
 * character in a name — but Windows decoders treat it as a separator anyway,
 * so `..\..\x` escapes on exactly the platform a forward-slash-only check
 * would consider safe.
 *
 * The rest is canonicality. An empty, `.`, or trailing segment cannot escape
 * anywhere, but it extracts to something other than what it says, and a
 * caller comparing the archive against its own list of files would not match.
 */
function checkPath(path: string): void {
  if (path === '') {
    throw new Error('zip: an entry path may not be empty.');
  }
  if (path.includes('\\')) {
    throw new Error(`zip: path ${path} contains a backslash; separators are forward slashes.`);
  }
  // Control characters, including NUL, terminate a name early in some
  // decoders and are not writable as filenames on any of the three platforms
  // this has to extract on.
  if (/[\u0000-\u001f\u007f]/.test(path)) {
    throw new Error(`zip: path ${JSON.stringify(path)} contains a control character.`);
  }

  for (const segment of path.split('/')) {
    if (segment === '') {
      throw new Error(
        `zip: path ${path} has an empty segment; it must be relative and name a file.`,
      );
    }
    if (segment === '.' || segment === '..') {
      throw new Error(`zip: path ${path} contains a ${segment} segment.`);
    }
  }
}

/**
 * `at` packed into the two 16-bit words a zip entry carries.
 *
 * The layout is inherited from MS-DOS and has not changed since: the date is
 * ((year - 1980) << 9) | (month << 5) | day, and the time is
 * (hour << 11) | (minute << 5) | (second >> 1). The second occupies only five
 * bits, so it counts two-second intervals, and an odd second truncates rather
 * than rounding up — which keeps the stamp from ever running ahead of `at`.
 *
 * The components are read in UTC. A DOS stamp carries no timezone, so reading
 * them locally would make the same lesson produce different archive bytes
 * depending on where it was built, and reproducibility is the whole reason
 * the caller passes an instant instead of letting the writer read a clock.
 */
function dosStamp(at: Date): { date: number; time: number } {
  const year = at.getUTCFullYear();

  // An invalid Date is the case that actually shows up: a provenance
  // timestamp that failed to parse arrives as NaN, every shift below
  // collapses to zero, and the entry ends up claiming day 0 of month 0.
  if (Number.isNaN(year)) {
    throw new Error('zip: the archive timestamp is not a valid Date.');
  }
  // The year is seven bits counted from 1980, so that is the entire range a
  // DOS stamp can hold. Outside it the subtraction goes negative or overflows
  // into the month bits, and the entry gets a date that is not merely wrong
  // but impossible, which some tools refuse to list at all.
  if (year < 1980 || year > 2107) {
    throw new Error(
      `zip: ${year} is outside the 1980 to 2107 range a DOS timestamp can represent.`,
    );
  }

  const date = ((year - 1980) << 9) | ((at.getUTCMonth() + 1) << 5) | at.getUTCDate();
  const time =
    (at.getUTCHours() << 11) | (at.getUTCMinutes() << 5) | (at.getUTCSeconds() >> 1);

  return { date, time };
}

function concat(parts: Uint8Array[]): Uint8Array {
  const total = parts.reduce((sum, part) => sum + part.length, 0);
  const out = new Uint8Array(total);
  let cursor = 0;
  for (const part of parts) {
    out.set(part, cursor);
    cursor += part.length;
  }
  return out;
}
