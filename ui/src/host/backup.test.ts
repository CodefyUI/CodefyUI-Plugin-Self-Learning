import { describe, expect, it } from 'vitest';
import { backupCanvas, backupName } from './backup';
import type { CodefyUIPluginAPI, SerializedGraph } from '../sdk/types';

const GRAPH: SerializedGraph = {
  nodes: [{ id: 'n1', type: 'Start', position: { x: 0, y: 0 }, data: { params: {} } }],
  edges: [],
  name: 'whatever the user called it',
};

const AT = new Date('2026-08-21T13:50:32.218Z');

function fakeApi(handler: (url: string, init?: RequestInit) => Response) {
  const calls: { url: string; body: unknown }[] = [];
  const api = {
    http: {
      fetch: async (url: string, init?: RequestInit) => {
        calls.push({ url, body: init?.body ? JSON.parse(String(init.body)) : undefined });
        return handler(url, init);
      },
    },
  } as unknown as CodefyUIPluginAPI;
  return { api, calls };
}

const ok = () => new Response('{}', { status: 200 });

describe('canvas backup', () => {
  it('uses a name that is legal as a filename on every platform', () => {
    // The server writes the graph to GRAPHS_DIR as <name>.json. An ISO
    // timestamp contains colons, which Windows refuses in a filename - so the
    // one safety net the plugin has would fail exactly where most of its users
    // are.
    const name = backupName(AT);

    expect(name).not.toMatch(/[:*?"<>|/\\]/);
    expect(name).toBe('__selflearn_backup_2026-08-21_1350-32');
  });

  it('does not collide with the project format split', () => {
    // Names ending in .graph or .layout are rejected in project mode, because
    // they collide with the two files a project stores per graph.
    const name = backupName(AT);

    expect(name.endsWith('.graph')).toBe(false);
    expect(name.endsWith('.layout')).toBe(false);
  });

  it('saves the user graph under the backup name, leaving their own name alone', async () => {
    const { api, calls } = fakeApi(ok);

    const result = await backupCanvas(api, GRAPH, AT);

    expect(result).toEqual({ ok: true, name: '__selflearn_backup_2026-08-21_1350-32' });
    expect(calls[0]!.url).toBe('/api/graph/save');
    const sent = calls[0]!.body as SerializedGraph;
    expect(sent.name).toBe('__selflearn_backup_2026-08-21_1350-32');
    expect(sent.nodes).toEqual(GRAPH.nodes);
    expect(GRAPH.name).toBe('whatever the user called it');
  });

  it('reports a failure instead of throwing, so the caller can refuse to continue', async () => {
    // There is no way back from clearing a canvas: the operation vocabulary
    // cannot recreate notes, blocks, presets, teaching overlays or renamed
    // nodes. A backup that did not happen has to stop the run, which means
    // the caller needs an answer rather than an exception to route around.
    const { api } = fakeApi(() => new Response('{"detail":"nope"}', { status: 403 }));

    const result = await backupCanvas(api, GRAPH, AT);

    expect(result.ok).toBe(false);
    expect(result.ok === false && result.error).toContain('403');
  });

  it('reports a network failure the same way', async () => {
    const api = {
      http: { fetch: async () => { throw new TypeError('Failed to fetch'); } },
    } as unknown as CodefyUIPluginAPI;

    const result = await backupCanvas(api, GRAPH, AT);

    expect(result.ok).toBe(false);
    expect(result.ok === false && result.error).toContain('Failed to fetch');
  });
});
