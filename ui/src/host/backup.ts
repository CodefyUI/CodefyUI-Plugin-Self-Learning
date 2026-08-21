import type { CodefyUIPluginAPI, SerializedGraph } from '../sdk/types';

export type BackupResult =
  | { ok: true; name: string }
  | { ok: false; error: string };

/**
 * The name a backup is saved under.
 *
 * The server writes a saved graph to GRAPHS_DIR as `<name>.json`, so the stamp
 * has to be legal as a filename — an ISO timestamp is not, because of the
 * colons, and most of this plugin's users are on Windows. It also must not end
 * in `.graph` or `.layout`, which a project directory reserves for its own
 * two-file split.
 */
export function backupName(at: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  const stamp =
    `${at.getUTCFullYear()}-${p(at.getUTCMonth() + 1)}-${p(at.getUTCDate())}`
    + `_${p(at.getUTCHours())}${p(at.getUTCMinutes())}-${p(at.getUTCSeconds())}`;
  return `__selflearn_backup_${stamp}`;
}

/**
 * Save whatever is on the canvas before we take it over.
 *
 * This is the plugin's only safety net, and it is not optional. Generating a
 * lesson starts by emptying the canvas, and the operation vocabulary the
 * plugin writes through — add_node, connect, set_params, remove_node,
 * remove_edge, clear_graph, auto_layout — cannot recreate a note, a block, a
 * preset instance, a teaching overlay, or a renamed node. There is no
 * loadGraph operation. So what `clear_graph` destroys, this plugin cannot put
 * back; only a file the editor can re-open can.
 *
 * It returns a result rather than throwing because the caller's correct
 * response to a failed backup is to refuse to run at all.
 */
export async function backupCanvas(
  api: CodefyUIPluginAPI,
  graph: SerializedGraph,
  at: Date,
): Promise<BackupResult> {
  const name = backupName(at);
  try {
    const response = await api.http.fetch('/api/graph/save', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      // A copy, so the user's own graph object keeps the name they gave it.
      body: JSON.stringify({ ...graph, name }),
    });
    if (!response.ok) {
      return { ok: false, error: `save returned HTTP ${response.status}` };
    }
    return { ok: true, name };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}
