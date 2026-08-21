import { describe, expect, it, vi } from 'vitest';
import { prepareCanvas } from './prepareCanvas';
import type {
  ApplyResult,
  CodefyUIPluginAPI,
  GraphOp,
  GraphView,
  SerializedGraph,
} from '../sdk/types';

const EMPTY: SerializedGraph = { nodes: [], edges: [] };

/** Something a teacher would mind losing. */
const TEACHERS_WORK: SerializedGraph = {
  nodes: [{ id: 'n1', type: 'Start', position: { x: 0, y: 0 }, data: { params: {} } }],
  edges: [],
  name: 'monday lesson',
};

const TOP_LEVEL: GraphView = { depth: 0, path: [], atTopLevel: true };
const INSIDE_A_BLOCK: GraphView = {
  depth: 1,
  path: [{ subgraphId: 'sg1', name: 'Encoder' }],
  atTopLevel: false,
};

const BACKUP_NAME = /^__selflearn_backup_\d{4}-\d{2}-\d{2}_\d{4}-\d{2}$/;

/**
 * An editor and a server, sharing ONE log of everything the plugin did to
 * either of them.
 *
 * The order across the two is the property this module exists for — the save
 * has to reach the server before the clear reaches the canvas — and two
 * separate call lists could not tell a correct run from a reversed one, which
 * is exactly the bug that would cost somebody their graph.
 */
function fakeEditor(
  options: { view?: GraphView; graph?: SerializedGraph; save?: () => Response } = {},
) {
  const view = options.view ?? TOP_LEVEL;
  const graph = options.graph ?? EMPTY;
  const save = options.save ?? (() => new Response('{}', { status: 200 }));
  const log: string[] = [];
  const batches: GraphOp[][] = [];
  const saved: SerializedGraph[] = [];

  const api = {
    ui: { toast: vi.fn() },
    graph: {
      getGraph: () => graph,
      getNodeDefinitions: () => [],
      getView: () => view,
      applyOperations: (ops: GraphOp[]): ApplyResult => {
        log.push(`apply ${ops.map((o) => o.op).join(',')}`);
        batches.push(ops);
        return {
          results: ops.map((_, index) => ({ index, ok: true })),
          refs: {},
          node_count: 0,
          edge_count: 0,
        };
      },
    },
    http: {
      fetch: async (url: string, init?: RequestInit) => {
        log.push(`fetch ${url}`);
        saved.push(JSON.parse(String(init?.body)) as SerializedGraph);
        return save();
      },
    },
  } as unknown as CodefyUIPluginAPI;

  return { api, log, batches, saved };
}

describe('handing the canvas over', () => {
  it('refuses while a block is open, and does not clear anything', async () => {
    // getGraph() answers with the whole graph but applyOperations writes into
    // whichever canvas is on screen, so clearing here would empty the BLOCK -
    // and nothing in the operation vocabulary could put its contents back.
    const { api, log } = fakeEditor({ view: INSIDE_A_BLOCK, graph: TEACHERS_WORK });

    const result = await prepareCanvas(api);

    expect(result).toEqual({ ok: false, reason: 'block-open' });
    expect(log).toEqual([]);
  });

  it('clears an empty canvas without writing a backup of nothing', async () => {
    // A backup of an empty canvas restores nothing and is indistinguishable in
    // the graph list from one that holds a teacher's work, so writing one on
    // every generation would bury the backups that matter.
    const { api, log } = fakeEditor({ graph: EMPTY });

    const result = await prepareCanvas(api);

    expect(result).toEqual({ ok: true });
    expect(log).toEqual(['apply clear_graph']);
  });

  it('saves the work that is there before clearing it, and reports the name', async () => {
    // The name is the whole value of the backup: it is what the user types
    // into File > Load, and a plugin that saved without saying where would be
    // no more use than one that did not save at all.
    const { api, log, saved } = fakeEditor({ graph: TEACHERS_WORK });

    const result = await prepareCanvas(api);

    expect(result.ok).toBe(true);
    expect(result.ok === true && result.backedUpAs).toMatch(BACKUP_NAME);
    // The save lands first. Reversed, this module would be a graph shredder
    // with a logging step.
    expect(log).toEqual(['fetch /api/graph/save', 'apply clear_graph']);
    expect(saved[0]!.nodes).toEqual(TEACHERS_WORK.nodes);
    expect(saved[0]!.name).toBe(result.ok === true ? result.backedUpAs : undefined);
  });

  it('leaves the canvas untouched when the backup failed', async () => {
    // The one that matters most. Clearing after a failed backup destroys work
    // with nothing to restore it from, and the failure modes are ordinary:
    // a read-only graphs directory, a full disk, a server that just restarted.
    const { api, log } = fakeEditor({
      graph: TEACHERS_WORK,
      save: () => new Response('{"detail":"no"}', { status: 500 }),
    });

    const result = await prepareCanvas(api);

    expect(result.ok).toBe(false);
    expect(result).toMatchObject({ reason: 'backup' });
    expect(result.ok === false && result.error).toContain('500');
    expect(log).toEqual(['fetch /api/graph/save']);
  });

  it('clears in a single batch, because every batch costs an undo slot', async () => {
    // The editor keeps 50 undo snapshots and pushes exactly one per mutating
    // applyOperations call, so a chatty hand-over would quietly eat the user's
    // own history before the lesson had even started.
    const { api, batches } = fakeEditor({ graph: TEACHERS_WORK });

    await prepareCanvas(api);

    expect(batches).toEqual([[{ op: 'clear_graph' }]]);
  });
});
