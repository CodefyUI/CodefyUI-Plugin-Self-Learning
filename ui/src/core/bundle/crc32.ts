/**
 * CRC-32, the checksum every entry in a zip archive carries.
 *
 * This is the IEEE 802.3 variant that PKZIP, gzip and PNG all agree on:
 * the reflected polynomial 0xEDB88320, an all-ones initial register, and a
 * final inversion. Those three choices are the whole specification, and the
 * canonical check value in the tests pins all three at once — an
 * implementation with any one of them wrong cannot produce it by accident.
 *
 * It lives here rather than coming from a package because it is the only
 * thing the archive writer needs from the compression world. STORE entries
 * are copied verbatim, so nothing else about zlib applies, and a dependency
 * that ships a full deflate implementation to supply thirty lines of table
 * lookup would be a poor trade in a bundle a browser has to download.
 */

/**
 * The byte-at-a-time lookup table: entry i is the register state after
 * feeding byte i into a zeroed register. Building it once costs 256
 * iterations of the bitwise loop and turns every later byte into one xor and
 * one shift, which matters when the archive holds several megabytes of PNG.
 */
const TABLE = buildTable();

function buildTable(): Uint32Array {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let register = i;
    for (let bit = 0; bit < 8; bit++) {
      // The polynomial is applied only when the bit shifted out was set.
      // Writing it as a branch rather than a multiply keeps the reflected
      // form recognisable against the specification.
      register = register & 1 ? (register >>> 1) ^ 0xedb88320 : register >>> 1;
    }
    table[i] = register >>> 0;
  }
  return table;
}

/**
 * The checksum of `bytes`, as an unsigned 32-bit number.
 *
 * The `>>> 0` at the end is not decoration. JavaScript's bitwise operators
 * work on signed 32-bit integers, so a register with its top bit set reads
 * back as a negative number, and a negative number written through
 * DataView.setUint32 would still land the right four bytes but would compare
 * unequal to the value a decoder reports. Returning it unsigned means the
 * number the caller sees is the number the archive contains.
 */
export function crc32(bytes: Uint8Array): number {
  let register = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    register = (register >>> 8) ^ TABLE[(register ^ bytes[i]!) & 0xff]!;
  }
  return (register ^ 0xffffffff) >>> 0;
}
