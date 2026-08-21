import { describe, expect, it, vi } from 'vitest';
import { BlockOpenError, createGraphPort } from './hostGraph';
import type {
  ApplyResult,
  CodefyUIPluginAPI,
  GraphOp,
  GraphView,
  NodeDefinition,
  SerializedGraph,
} from '../sdk/types';

const EMPTY: SerializedGraph = { nodes: [], edges: [] };
const OK: ApplyResult = { results: [], refs: {}, node_count: 0, edge_count: 0 };

const TOP_LEVEL: GraphView = { depth: 0, path: [], atTopLevel: true };
const INSIDE: GraphView = {
  depth: 2,
  path: [
    { subgraphId: 'sg1', name: 'Encoder' },
    { subgraphId: 'sg2', name: 'Attention' },
  ],
  atTopLevel: false,
};

function fakeApi(view: GraphView, apply = vi.fn<(ops: GraphOp[]) => ApplyResult>(() => OK)) {
  const api = {
    graph: {
      getGraph: () => EMPTY,
      getNodeDefinitions: () => [] as NodeDefinition[],
      getView: () => view,
      applyOperations: apply,
    },
  } as unknown as CodefyUIPluginAPI;
  return { api, apply };
}

describe('graph port', () => {
  it('applies a batch when the user is on the graph', () => {
    const ops: GraphOp[] = [{ op: 'add_node', node_type: 'Start', ref: 'start' }];
    const { api, apply } = fakeApi(TOP_LEVEL);

    const result = createGraphPort(api).apply(ops);

    expect(result).toBe(OK);
    expect(apply).toHaveBeenCalledWith(ops);
  });

  it('refuses to write while a block is open, and names the block', () => {
    // getGraph() answers with the WHOLE graph but applyOperations writes into
    // whichever canvas is open, so composing a read with a write inside a
    // block buries the lesson somewhere the user is not looking - and no
    // operation in the vocabulary can put a block's contents back.
    const { api, apply } = fakeApi(INSIDE);

    expect(() => createGraphPort(api).apply([{ op: 'clear_graph' }])).toThrow(BlockOpenError);
    expect(apply).not.toHaveBeenCalled();

    try {
      createGraphPort(api).apply([{ op: 'clear_graph' }]);
    } catch (err) {
      expect((err as Error).message).toContain('Encoder');
      expect((err as Error).message).toContain('Attention');
    }
  });

  it('re-reads the location on every write, because the user can walk into a block mid-run', () => {
    let view = TOP_LEVEL;
    const apply = vi.fn<(ops: GraphOp[]) => ApplyResult>(() => OK);
    const api = {
      graph: {
        getGraph: () => EMPTY,
        getNodeDefinitions: () => [],
        getView: () => view,
        applyOperations: apply,
      },
    } as unknown as CodefyUIPluginAPI;
    const port = createGraphPort(api);

    port.apply([{ op: 'auto_layout' }]);
    view = INSIDE;

    expect(() => port.apply([{ op: 'auto_layout' }])).toThrow(BlockOpenError);
    expect(apply).toHaveBeenCalledTimes(1);
  });

  it('reports the location as plain block names', () => {
    const { api } = fakeApi(INSIDE);

    expect(createGraphPort(api).location()).toEqual({
      atTopLevel: false,
      path: ['Encoder', 'Attention'],
    });
  });

  it('reads the graph and the catalog straight through', () => {
    const { api } = fakeApi(TOP_LEVEL);
    const port = createGraphPort(api);

    expect(port.snapshot()).toBe(EMPTY);
    expect(port.definitions()).toEqual([]);
  });
});
