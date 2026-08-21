import { describe, expect, it } from 'vitest';
import { crc32 } from './crc32';

function ascii(text: string): Uint8Array {
  return Uint8Array.from(text, (c) => c.charCodeAt(0));
}

describe('crc32', () => {
  it('matches the canonical check vector for "123456789"', () => {
    // Every CRC-32 specification publishes this one value. An implementation
    // that reproduces it has the right polynomial, the right bit order, and
    // the right initial and final inversions; one that does not has exactly
    // one of those wrong, and no other test would tell them apart.
    expect(crc32(ascii('123456789'))).toBe(0xcbf43926);
  });
  it('is 0 for empty input, which is what an empty stored file must record', () => {
    // The initial and final inversions cancel when no byte is ever mixed in.
    // A zip stores a CRC for every entry including zero-length ones, so this
    // is a value the writer really emits rather than a degenerate curiosity.
    expect(crc32(new Uint8Array(0))).toBe(0);
  });
  it('folds every byte value, including 0x00 and 0xFF', () => {
    // A masking slip shows up here and nowhere else: JavaScript's bitwise
    // operators are signed, so a byte above 0x7F can index the table
    // negatively if the low eight bits are not taken deliberately.
    const all = new Uint8Array(256);
    for (let i = 0; i < 256; i++) all[i] = i;

    expect(crc32(all)).toBe(0x29058c73);
  });

  it('carries the register across a block far longer than the table', () => {
    // Four kilobytes is the multi-chunk case that matters here: the register
    // has to survive thousands of shifts without a partial reset. The
    // expected value comes from Python's zlib, so this vector was produced by
    // an implementation that shares no code with the one under test.
    expect(crc32(pattern(4096))).toBe(0x380c6df9);
  });

  it('reads only the bytes a subarray exposes, not its whole backing buffer', () => {
    // Uint8Array.subarray shares memory with its parent. Any rewrite that
    // reaches for .buffer instead of indexing the view would silently
    // checksum the neighbours as well, and the archive it produced would
    // still open — every decoder would simply call the entry corrupt.
    const window = pattern(4096).subarray(1000, 1300);

    expect(crc32(window)).toBe(0xa756be20);
  });

  it('returns an unsigned number even when the top bit of the register is set', () => {
    // 0xCBF43926 has its top bit clear, so the canonical vector alone cannot
    // catch a missing final `>>> 0`. This input's checksum does have it set,
    // and a signed result would read back as a negative number that no
    // decoder would ever report.
    const value = crc32(utf8('步驟一：卷積'));

    expect(value).toBe(0x96d16cea);
    expect(value).toBeGreaterThan(0x7fffffff);
  });
});

function pattern(length: number): Uint8Array {
  const bytes = new Uint8Array(length);
  for (let i = 0; i < length; i++) bytes[i] = (i * 7 + 11) & 0xff;
  return bytes;
}

function utf8(text: string): Uint8Array {
  return new TextEncoder().encode(text);
}
