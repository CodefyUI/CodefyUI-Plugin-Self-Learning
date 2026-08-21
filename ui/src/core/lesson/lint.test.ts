import { describe, expect, it } from 'vitest';
import type { NodeDefinition, SerializedGraph } from '../../sdk/types';
import { DYNAMIC_PORT_NODE_TYPES, lintGraph } from './lint';

function node(id: string, type: string, params: Record<string, unknown> = {}) {
  return { id, type, position: { x: 0, y: 0 }, data: { params } };
}

function edge(id: string, source: string, target: string, sourceHandle: string, targetHandle: string) {
  return { id, source, target, sourceHandle, targetHandle };
}

describe('lintGraph: trigger-source', () => {
  it('names a node that a trigger edge leaves from but has no trigger handle on', () => {
    const graph: SerializedGraph = {
      nodes: [
        node('n1', 'Start'),
        node('n2', 'Conv2d'),
        node('n3', 'TrainingLoop'),
      ],
      edges: [
        edge('e1', 'n1', 'n3', 'trigger', '__trigger'),
        edge('e2', 'n2', 'n3', 'trigger', '__trigger'),
      ],
    };

    const findings = lintGraph(graph);

    expect(findings).toHaveLength(1);
    expect(findings[0]!.code).toBe('trigger-source');
    expect(findings[0]!.nodeIds).toEqual(['n2']);
    expect(findings[0]!.message).toContain('n2');
    expect(findings[0]!.message).toContain('Conv2d');
  });

  it('says nothing when every trigger edge leaves the Start node', () => {
    const graph: SerializedGraph = {
      nodes: [node('n1', 'Start'), node('n2', 'Conv2d'), node('n3', 'TrainingLoop')],
      edges: [
        edge('e1', 'n1', 'n3', 'trigger', '__trigger'),
        edge('e2', 'n2', 'n3', 'output', 'model'),
      ],
    };

    expect(lintGraph(graph)).toEqual([]);
  });

  it('accepts a node whose definition really does declare a trigger output', () => {
    // A card renders one source handle per output port, named after the port,
    // so such a node has somewhere for the wire to start. Nothing first-party
    // is shaped this way today; the rule is about what a node renders rather
    // than about what it is called.
    const graph: SerializedGraph = {
      nodes: [node('n1', 'Scheduler'), node('n2', 'TrainingLoop')],
      edges: [edge('e1', 'n1', 'n2', 'trigger', '__trigger')],
    };
    const definitions: NodeDefinition[] = [
      {
        node_name: 'Scheduler',
        category: 'Control',
        description: '',
        inputs: [],
        outputs: [
          { name: 'trigger', data_type: 'TRIGGER', description: '', optional: false },
        ],
        params: [],
      },
    ];

    expect(lintGraph(graph, definitions)).toEqual([]);
    // Without the definitions the linter has no way to know, and says so.
    expect(lintGraph(graph)).toHaveLength(1);
  });
});

describe('lintGraph: dynamic-ports', () => {
  it('names the node whose ports come from a param, and the param', () => {
    const graph: SerializedGraph = {
      nodes: [node('n1', 'Start'), node('n2', 'Split', { chunks: 4 })],
      edges: [],
    };

    const findings = lintGraph(graph);

    expect(findings).toHaveLength(1);
    expect(findings[0]!.code).toBe('dynamic-ports');
    expect(findings[0]!.nodeIds).toEqual(['n2']);
    expect(findings[0]!.message).toContain('Split');
    expect(findings[0]!.message).toContain('chunks');
  });

  it('says nothing about a graph of ordinary fixed-port nodes', () => {
    const graph: SerializedGraph = {
      nodes: [node('n1', 'Start'), node('n2', 'Conv2d'), node('n3', 'TrainingLoop')],
      edges: [edge('e1', 'n1', 'n3', 'trigger', '__trigger')],
    };

    expect(lintGraph(graph)).toEqual([]);
  });

  it('catches a plugin node that shadows a dynamic-port type', () => {
    const graph: SerializedGraph = {
      nodes: [node('n1', 'foundations:PythonScript', { input_ports: 3 })],
      edges: [],
    };

    const findings = lintGraph(graph);

    expect(findings).toHaveLength(1);
    expect(findings[0]!.code).toBe('dynamic-ports');
    expect(findings[0]!.message).toContain('foundations:PythonScript');
    expect(findings[0]!.message).toContain('input_ports');
  });

  it('publishes the excluded types so the agent prompt can drop them', () => {
    expect([...DYNAMIC_PORT_NODE_TYPES].sort()).toEqual([
      'ComposeTransform',
      'DataMixDataset',
      'PythonScript',
      'Split',
    ]);
  });
});

describe('lintGraph', () => {
  it('reports both kinds of trap from one pass', () => {
    const graph: SerializedGraph = {
      nodes: [node('n1', 'Start'), node('n2', 'Conv2d'), node('n3', 'Split', { chunks: 3 })],
      edges: [edge('e1', 'n2', 'n3', 'trigger', '__trigger')],
    };

    expect(lintGraph(graph).map((finding) => finding.code)).toEqual([
      'trigger-source',
      'dynamic-ports',
    ]);
  });
});
