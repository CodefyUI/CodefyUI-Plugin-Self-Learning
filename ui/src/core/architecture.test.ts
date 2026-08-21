import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * `core/` is the half of this plugin that can be reasoned about without a
 * browser: pure functions over plain data, so the lesson pipeline is testable
 * offline and the same code can be reused anywhere later.
 *
 * That property only holds while it is enforced. A single `document.` or
 * `fetch(` inside core/ silently moves logic into the untestable half, and the
 * usual way it happens is somebody reaching for a convenience rather than
 * threading a value through — so the failure is easy to make and invisible in
 * review. `@types/node` is enabled project-wide for the tests, which means the
 * compiler will not catch it either.
 */
const CORE = join(__dirname);
const BANNED: { pattern: RegExp; why: string }[] = [
  { pattern: /\bdocument\./, why: 'the DOM belongs in host/' },
  { pattern: /\bwindow\./, why: 'the DOM belongs in host/' },
  { pattern: /\bfetch\s*\(/, why: 'network calls belong in host/' },
  { pattern: /\blocalStorage\b/, why: 'storage belongs in host/' },
  { pattern: /from\s+'node:/, why: 'core/ must run in a browser too' },
];

function sourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      out.push(...sourceFiles(full));
    } else if (/\.tsx?$/.test(entry) && !/\.test\.tsx?$/.test(entry)) {
      out.push(full);
    }
  }
  return out;
}

describe('core/ stays pure', () => {
  it('never reaches for the DOM, the network, storage, or node built-ins', () => {
    const violations: string[] = [];
    for (const file of sourceFiles(CORE)) {
      const text = readFileSync(file, 'utf8');
      for (const { pattern, why } of BANNED) {
        text.split('\n').forEach((line, i) => {
          // A mention inside a comment is documentation, not a dependency.
          if (/^\s*(\/\/|\*|\/\*)/.test(line)) return;
          if (pattern.test(line)) {
            violations.push(`${file.replace(CORE, 'core')}:${i + 1} — ${pattern} (${why})`);
          }
        });
      }
    }
    expect(violations).toEqual([]);
  });
});
