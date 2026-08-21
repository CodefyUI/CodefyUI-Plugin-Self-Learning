import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import recorded from './contract.hash.json';

/**
 * `sdk/types.ts` is a VERBATIM copy of the host's
 * `frontend/src/plugins/contract.ts`. Editing it here would make the plugin
 * compile against a contract the editor does not implement, and the failure
 * would surface at runtime in someone's classroom rather than in CI.
 *
 * Refresh it with `node scripts/sync-sdk.mjs <path-to-CodefyUI>`, which also
 * updates the recorded hash. A failure here means somebody edited the copy by
 * hand, or synced without committing the new hash.
 */
describe('vendored SDK contract', () => {
  it('matches the recorded hash of the host contract', () => {
    const text = readFileSync(join(__dirname, 'types.ts'), 'utf8').replace(/\r\n/g, '\n');
    const sha256 = createHash('sha256').update(text, 'utf8').digest('hex');
    expect(sha256).toBe(recorded.sha256);
  });

  it('still declares the apiVersion-4 surface this plugin depends on', () => {
    const text = readFileSync(join(__dirname, 'types.ts'), 'utf8');
    // A hash match alone would not say WHICH members we rely on. These are the
    // ones the pipeline cannot work without; if a future sync drops one, the
    // hash test passes and this one explains what actually broke.
    for (const member of [
      'getView()', 'applyOperations(', 'getGraph()', 'getNodeDefinitions()',
      'addPanel(', 'addToolbarButton(', 'addFloatingWidget(',
      'fetch(url: string', "op: 'add_node'", "op: 'auto_layout'",
    ]) {
      expect(text).toContain(member);
    }
  });
});
