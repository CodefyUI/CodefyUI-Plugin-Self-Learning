import { describe, expect, it } from 'vitest';
import {
  compactCatalog,
  lookupDefinitions,
  MAX_CATALOG_LINE_CHARS,
  renderCatalog,
  suggestNodeTypes,
} from './catalog';
import type { NodeDefinition, ParamDefinition, PortDefinition } from '../../sdk/types';

function port(name: string, dataType: string, optional = false): PortDefinition {
  return { name, data_type: dataType, description: '', optional };
}

function param(name: string): ParamDefinition {
  return {
    name,
    param_type: 'int',
    default: 0,
    description: '',
    options: [],
    min_value: null,
    max_value: null,
  };
}

function def(over: Partial<NodeDefinition> & { node_name: string }): NodeDefinition {
  return {
    category: 'Utility',
    description: '',
    inputs: [],
    outputs: [],
    params: [],
    ...over,
  };
}

const CONV2D = def({
  node_name: 'Conv2d',
  category: 'CNN',
  description: 'Apply 2D convolution to input tensor (wraps nn.Conv2d). $y=w*x+b$',
  inputs: [port('tensor', 'TENSOR')],
  outputs: [port('tensor', 'TENSOR')],
  params: [param('in_channels'), param('out_channels'), param('kernel_size')],
});

describe('compactCatalog', () => {
  it('renders one line per node carrying name, category, ports, params and a description', () => {
    const [line] = compactCatalog([CONV2D]);

    expect(line).toEqual({
      nodeType: 'Conv2d',
      category: 'CNN',
      line:
        'Conv2d [CNN] in: tensor:TENSOR | out: tensor:TENSOR '
        + '| params: in_channels,out_channels,kernel_size '
        + '— Apply 2D convolution to input tensor (wraps nn.Conv2d)',
    });
  });

  it('strips LaTeX and newlines, because neither survives a one-line catalog', () => {
    const noisy = def({
      node_name: 'Attention',
      category: 'Transformer',
      description:
        'Scaled dot-product attention $\\mathrm{softmax}(QK^T/\\sqrt{d})V$ over\nthe sequence.\n\nSee the docs.',
    });

    const [line] = compactCatalog([noisy]);

    expect(line!.line).toContain('Scaled dot-product attention over the sequence');
    expect(line!.line).not.toContain('$');
    expect(line!.line).not.toContain('\\');
    expect(line!.line).not.toContain('\n');
  });

  it('leaves out the dynamic-port nodes, so the model never proposes one', () => {
    // lint.ts refuses a graph containing these, so offering them can only end
    // in a build the plugin then throws away.
    const defs = [
      CONV2D,
      def({ node_name: 'Split', category: 'Dataflow' }),
      def({ node_name: 'PythonScript', category: 'Utility' }),
      def({ node_name: 'ComposeTransform', category: 'Data' }),
      def({ node_name: 'DataMixDataset', category: 'LLM' }),
      // Namespaced by a plugin, but the editor resolves it by its bare name
      // and it hits exactly the same divergence, so it goes too.
      def({ node_name: 'foundations:Split', category: 'Foundations' }),
    ];

    expect(compactCatalog(defs).map((l) => l.nodeType)).toEqual(['Conv2d']);
  });

  it('orders by category then name, and spells a namespaced node exactly as the registry does', () => {
    // Deterministic because the catalog is re-sent every turn and hashed into
    // the lesson's provenance: an order that depended on registry insertion
    // would move a node between two runs and invalidate both.
    //
    // The namespace is kept because `add_node` matches on the full string —
    // trimming `foundations:` here would produce a node type the host has
    // never heard of, and the model would have no way to know.
    const defs = [
      def({ node_name: 'ReLU', category: 'CNN' }),
      def({ node_name: 'foundations:Edu-KNN', category: 'Classical' }),
      CONV2D,
      def({ node_name: 'Accuracy', category: 'Classical' }),
    ];

    expect(compactCatalog(defs).map((l) => l.nodeType)).toEqual([
      'Accuracy', 'foundations:Edu-KNN', 'Conv2d', 'ReLU',
    ]);
  });

  it('keeps even the worst-behaved node inside the per-line budget', () => {
    // 175 nodes times a full definition is roughly the whole context window
    // before the conversation starts. The budget is what makes the catalog
    // affordable to re-send every turn, so it has to hold for the node with
    // fourteen parameters and a paragraph of prose, not just the tidy ones.
    const sprawling = def({
      node_name: 'CausalLMModel',
      category: 'LLM',
      description: `Load a causal language model from a local checkpoint or the hub, ${'resolving the tokenizer alongside it '.repeat(8)}.`,
      inputs: Array.from({ length: 6 }, (_, i) => port(`input_${i}`, 'TENSOR')),
      outputs: Array.from({ length: 6 }, (_, i) => port(`output_${i}`, 'TENSOR')),
      params: Array.from({ length: 14 }, (_, i) => param(`parameter_number_${i}`)),
    });

    const [line] = compactCatalog([sprawling]);

    expect(line!.line.length).toBeLessThanOrEqual(MAX_CATALOG_LINE_CHARS);
    // Truncation must never cost the model the two things it cannot guess:
    // what the node is called and where it lives.
    expect(line!.line.startsWith('CausalLMModel [LLM]')).toBe(true);
  });
});

describe('renderCatalog', () => {
  it('groups the lines under one heading per category', () => {
    // A model choosing nodes thinks in categories first — "I need something
    // from CNN" — so the headings are what make a flat list of 175 lines
    // scannable rather than a wall.
    const text = renderCatalog(compactCatalog([
      def({ node_name: 'ReLU', category: 'CNN' }),
      def({ node_name: 'Accuracy', category: 'Classical' }),
      CONV2D,
    ]));

    expect(text.split('\n').filter((l) => l.startsWith('## '))).toEqual([
      '## Classical', '## CNN',
    ]);
    expect(text.indexOf('Conv2d')).toBeGreaterThan(text.indexOf('## CNN'));
    expect(text.indexOf('Accuracy')).toBeLessThan(text.indexOf('## CNN'));
  });

  it('says so rather than rendering nothing when no node is offerable', () => {
    // An empty catalog silently rendered as an empty string reads to the model
    // as a formatting slip, and it invents node names to fill the gap.
    expect(renderCatalog([])).toContain('no node types');
  });
});

describe('lookupDefinitions', () => {
  const DEFS = [
    CONV2D,
    def({ node_name: 'ReLU', category: 'CNN' }),
    def({ node_name: 'Split', category: 'Dataflow' }),
  ];

  it('answers with the full definition, in the order the model asked', () => {
    const found = lookupDefinitions(DEFS, ['ReLU', 'Conv2d']);

    expect(found.map((d) => d.node_name)).toEqual(['ReLU', 'Conv2d']);
    // The whole point of the tool: everything the compact line had to drop.
    expect(found[1]!.params.map((p) => p.name)).toEqual([
      'in_channels', 'out_channels', 'kernel_size',
    ]);
  });

  it('skips a name it does not know rather than failing the whole lookup', () => {
    // A lookup is the cheap half of the round trip the model is already
    // paying for. Refusing the batch over one bad name costs it another.
    expect(lookupDefinitions(DEFS, ['ReLU', 'Convolution2D']).map((d) => d.node_name))
      .toEqual(['ReLU']);
  });

  it('answers once for a name asked for twice', () => {
    expect(lookupDefinitions(DEFS, ['ReLU', 'ReLU'])).toHaveLength(1);
  });

  it('will not hand back a node the catalog refused to offer', () => {
    // Otherwise the exclusion is decorative: the model reads a definition for
    // Split, uses it, and the build is thrown away by lint.ts at the end.
    expect(lookupDefinitions(DEFS, ['Split'])).toEqual([]);
  });
});

describe('suggestNodeTypes', () => {
  const DEFS = [
    CONV2D,
    def({ node_name: 'Conv1d', category: 'CNN' }),
    def({ node_name: 'ConvTranspose2d', category: 'CNN' }),
    def({ node_name: 'ReLU', category: 'CNN' }),
    def({ node_name: 'Linear', category: 'CNN' }),
    def({ node_name: 'foundations:Edu-KNN', category: 'Classical' }),
    def({ node_name: 'Split', category: 'Dataflow' }),
  ];

  it('finds the node behind a misspelling', () => {
    // A wrong node_type is the single most common way a batch fails, and the
    // host's own error only says the name was unknown. Naming the near misses
    // turns a wasted round trip into a corrected op.
    expect(suggestNodeTypes(DEFS, 'Conv2D')).toContain('Conv2d');
    expect(suggestNodeTypes(DEFS, 'Convolution2d')).toContain('Conv2d');
    expect(suggestNodeTypes(DEFS, 'ReLu')).toContain('ReLU');
  });

  it('finds a namespaced node from the bare name a model would guess', () => {
    // Nothing on the canvas tells a model which pack a node came from, so
    // asking for `Edu-KNN` is the natural mistake rather than a careless one.
    expect(suggestNodeTypes(DEFS, 'Edu-KNN')).toEqual(['foundations:Edu-KNN']);
  });

  it('offers a short list, not the whole catalog', () => {
    expect(suggestNodeTypes(DEFS, 'zzzzzzzzzz').length).toBeLessThanOrEqual(5);
  });

  it('says nothing rather than guessing when nothing is close', () => {
    // A suggestion the model then tries is worse than no suggestion: it spends
    // the round trip the suggestion was meant to save.
    expect(suggestNodeTypes(DEFS, 'TransformerBlockWithRotaryEmbeddings')).toEqual([]);
  });

  it('never suggests a node the catalog does not offer', () => {
    expect(suggestNodeTypes(DEFS, 'Splitt')).toEqual([]);
  });

  it('answers in a stable order for an equally bad guess', () => {
    expect(suggestNodeTypes(DEFS, 'Conv')).toEqual(suggestNodeTypes(DEFS, 'Conv'));
  });
});
