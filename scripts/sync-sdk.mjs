#!/usr/bin/env node
/**
 * Refresh ui/src/sdk/types.ts from a local CodefyUI checkout, and record its
 * hash so the drift test can tell "we deliberately updated the contract" from
 * "somebody edited the vendored copy by hand".
 *
 * The contract file is designed to be copied verbatim into a plugin — its own
 * header says so — so this script must never transform it. It only normalizes
 * line endings before hashing, so a CRLF checkout does not read as drift.
 *
 *   node scripts/sync-sdk.mjs [path-to-CodefyUI]     # default: ../CodefyUI
 *   node scripts/sync-sdk.mjs --check                # verify only, exit 1 on drift
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const VENDORED = join(ROOT, 'ui', 'src', 'sdk', 'types.ts');
const HASH_FILE = join(ROOT, 'ui', 'src', 'sdk', 'contract.hash.json');

export const normalize = (text) => text.replace(/\r\n/g, '\n');
export const hashOf = (text) =>
  createHash('sha256').update(normalize(text), 'utf8').digest('hex');

const args = process.argv.slice(2);
const checkOnly = args.includes('--check');
const hostArg = args.find((a) => !a.startsWith('--'));

if (checkOnly) {
  const want = JSON.parse(readFileSync(HASH_FILE, 'utf8')).sha256;
  const got = hashOf(readFileSync(VENDORED, 'utf8'));
  if (want !== got) {
    console.error(`sdk/types.ts drifted from the recorded hash.
  recorded: ${want}
  actual:   ${got}
Re-run "node scripts/sync-sdk.mjs <path-to-CodefyUI>" if the host contract changed,
or revert your hand edit — this file is vendored verbatim and must not be edited here.`);
    process.exit(1);
  }
  console.log('sdk/types.ts matches the recorded hash.');
  process.exit(0);
}

const host = resolve(hostArg ?? join(ROOT, '..', 'CodefyUI'));
const source = join(host, 'frontend', 'src', 'plugins', 'contract.ts');
const text = readFileSync(source, 'utf8');
writeFileSync(VENDORED, text);
const sha256 = hashOf(text);
writeFileSync(
  HASH_FILE,
  `${JSON.stringify({ source: 'frontend/src/plugins/contract.ts', sha256 }, null, 2)}\n`,
);
console.log(`synced from ${source}\nsha256 ${sha256}`);
