import { backupCanvas } from './backup';
import { createGraphPort } from './hostGraph';
import type { CodefyUIPluginAPI } from '../sdk/types';

export type PrepareResult =
  | { ok: true; backedUpAs?: string }
  | { ok: false; reason: 'block-open' | 'backup'; error?: string };

/**
 * Hand the canvas over, safely, before anything starts building on it.
 *
 * This has to happen BEFORE the build phase, not after. `buildGraph`
 * deliberately does not clear the canvas — clearing is the plugin's decision
 * and this is where it lives — so a model asked to build on a canvas that
 * still holds the teacher's work would wire its new nodes in among theirs and
 * then validate the mixture.
 *
 * The backup is the only way back. The operation vocabulary this plugin writes
 * through cannot recreate a note, a block, a preset instance, a teaching
 * overlay or a renamed node, and there is no loadGraph operation — so what
 * `clear_graph` destroys, only a file the editor can re-open can restore.
 */
export async function prepareCanvas(api: CodefyUIPluginAPI): Promise<PrepareResult> {
  const graph = createGraphPort(api);

  // Checked here and again before every batch: the user can step into a block
  // between two of them.
  if (!graph.location().atTopLevel) return { ok: false, reason: 'block-open' };

  const current = graph.snapshot();
  const hasWork = current.nodes.length > 0 || current.edges.length > 0;

  let backedUpAs: string | undefined;
  if (hasWork) {
    const saved = await backupCanvas(api, current, new Date());
    // Refusing to continue is the point. A generation that proceeds after a
    // failed backup is one that destroys work with nothing to restore from.
    if (!saved.ok) return { ok: false, reason: 'backup', error: saved.error };
    backedUpAs = saved.name;
  }

  graph.apply([{ op: 'clear_graph' }]);
  return backedUpAs ? { ok: true, backedUpAs } : { ok: true };
}
