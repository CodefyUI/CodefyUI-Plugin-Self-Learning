import { describe, expect, it } from 'vitest';
import type { SerializedGraph } from '../../sdk/types';
import type { NodeRef } from './types';
import {
  checkAll,
  checkBalance,
  checkContiguity,
  checkPartition,
  checkPrefixClosure,
  checkProseGrounding,
  repairGrouping,
} from './checks';
import type { CheckContext } from './checks';

/**
 * The smallest graph shaped like a real lesson: a Start that triggers the
 * loop, a dataset feeding a layer, and the layer feeding the loop. It is
 * deliberately linear, so when a test's grouping breaks a rule the break can
 * only be the thing that test is about.
 */
function fixtureGraph(): SerializedGraph {
  return {
    nodes: [
      { id: 'n1', type: 'Start', position: { x: 0, y: 0 }, data: { params: {} } },
      { id: 'n2', type: 'MnistDataset', position: { x: 0, y: 0 }, data: { params: {} } },
      { id: 'n3', type: 'Conv2d', position: { x: 0, y: 0 }, data: { params: {} } },
      { id: 'n4', type: 'TrainingLoop', position: { x: 0, y: 0 }, data: { params: {} } },
    ],
    edges: [
      { id: 'e1', source: 'n2', target: 'n3', sourceHandle: 'dataset', targetHandle: 'input' },
      { id: 'e2', source: 'n3', target: 'n4', sourceHandle: 'output', targetHandle: 'model' },
      { id: 'e3', source: 'n1', target: 'n4', sourceHandle: 'trigger', targetHandle: '__trigger' },
    ],
  };
}

const REFS: Record<string, NodeRef> = {
  n1: 'start',
  n2: 'dataset',
  n3: 'conv',
  n4: 'loop',
};

/**
 * Builds the context the way the pipeline builds it, so a test only ever has
 * to state the grouping under examination. The canonical order is topological
 * because that is what the plugin computes; a test that needs a different one
 * passes it explicitly.
 */
function makeCtx(
  groups: NodeRef[][],
  overrides: Partial<CheckContext> = {},
): CheckContext {
  const graph = overrides.graph ?? fixtureGraph();
  const byNodeId: Record<string, NodeRef> = {};
  const byRef: Record<NodeRef, string> = {};
  for (const node of graph.nodes) {
    const ref = REFS[node.id];
    if (!ref) continue;
    byNodeId[node.id] = ref;
    byRef[ref] = node.id;
  }
  return {
    graph,
    byRef,
    byNodeId,
    canonicalOrder: ['start', 'dataset', 'conv', 'loop'],
    groups: groups.map((refs) => ({ refs })),
    ...overrides,
  };
}

describe('checkPartition', () => {
  it('names the node a grouping forgot', () => {
    const issues = checkPartition(makeCtx([['start', 'dataset'], ['conv']]));

    expect(issues).toHaveLength(1);
    expect(issues[0]!.code).toBe('partition');
    expect(issues[0]!.refs).toEqual(['loop']);
    expect(issues[0]!.message).toContain('loop');
  });

  it('names a node two steps both claim, and which steps they are', () => {
    const issues = checkPartition(makeCtx([['start', 'dataset'], ['conv', 'dataset'], ['loop']]));

    const duplicate = issues.find((issue) => issue.refs.includes('dataset'));
    expect(duplicate).toBeDefined();
    expect(duplicate!.code).toBe('partition');
    expect(duplicate!.steps).toEqual([0, 1]);
    expect(duplicate!.message).toContain('dataset');
    // Missing and duplicated are different repairs, so they are never merged
    // into one issue even when both hold.
    expect(issues).toHaveLength(1);
  });

  it('names a ref the model invented, and the step that used it', () => {
    const issues = checkPartition(
      makeCtx([['start', 'dataset'], ['conv', 'dropout'], ['loop']]),
    );

    expect(issues).toHaveLength(1);
    expect(issues[0]!.code).toBe('partition');
    expect(issues[0]!.refs).toEqual(['dropout']);
    expect(issues[0]!.steps).toEqual([1]);
    expect(issues[0]!.message).toContain('dropout');
  });

  it('names a ref one step lists twice', () => {
    const issues = checkPartition(
      makeCtx([['start', 'dataset', 'dataset'], ['conv'], ['loop']]),
    );

    expect(issues).toHaveLength(1);
    expect(issues[0]!.steps).toEqual([0]);
    expect(issues[0]!.refs).toEqual(['dataset']);
    expect(issues[0]!.message).toContain('dataset');
    expect(issues[0]!.message).toContain('more than once');
  });

  it('accepts a grouping that covers every node exactly once', () => {
    expect(checkPartition(makeCtx([['start', 'dataset'], ['conv'], ['loop']]))).toEqual([]);
  });
});

describe('checkContiguity', () => {
  it('names the node a step skipped over inside its own span', () => {
    // 'start' and 'conv' sit either side of 'dataset' in the canonical order,
    // so this step reaches across a node it does not introduce.
    const issues = checkContiguity(makeCtx([['start', 'conv'], ['dataset'], ['loop']]));

    expect(issues).toHaveLength(1);
    expect(issues[0]!.code).toBe('contiguity');
    expect(issues[0]!.steps).toEqual([0]);
    expect(issues[0]!.refs).toEqual(['dataset']);
    expect(issues[0]!.message).toContain('dataset');
  });

  it('accepts steps that each take one unbroken run of the build order', () => {
    expect(checkContiguity(makeCtx([['start', 'dataset'], ['conv', 'loop']]))).toEqual([]);
  });
});

describe('checkPrefixClosure', () => {
  it('catches a consumer placed before its producer even when both steps are contiguous', () => {
    // Two clean runs of the build order, taken in the wrong sequence. C2 has
    // nothing to say about this, which is the whole reason C3 is checked
    // directly instead of being inferred from contiguity.
    const ctx = makeCtx([['conv', 'loop'], ['start', 'dataset']]);
    expect(checkContiguity(ctx)).toEqual([]);

    const issues = checkPrefixClosure(ctx);

    expect(issues).toHaveLength(1);
    expect(issues[0]!.code).toBe('prefix-closure');
    expect(issues[0]!.steps).toEqual([0]);
    expect(issues[0]!.refs).toEqual(['dataset', 'conv']);
    expect(issues[0]!.message).toContain('conv');
    expect(issues[0]!.message).toContain('dataset');
  });

  it('lets a trigger edge point backwards, because it is control flow', () => {
    // 'loop' is triggered by 'start', which this grouping introduces last. A
    // data edge in that shape would be a hard failure; a trigger edge is not
    // one, and lint.ts is where trigger wiring is judged instead.
    expect(checkPrefixClosure(makeCtx([['dataset', 'conv', 'loop'], ['start']]))).toEqual([]);
  });

  it('says so plainly when the input is in no step at all', () => {
    const issues = checkPrefixClosure(makeCtx([['conv', 'loop']]));

    expect(issues).toHaveLength(1);
    expect(issues[0]!.refs).toEqual(['dataset', 'conv']);
    expect(issues[0]!.message).toContain('dataset');
    expect(issues[0]!.message).toContain('no step');
  });

  it('accepts a grouping that follows the build order', () => {
    expect(checkPrefixClosure(makeCtx([['start', 'dataset'], ['conv'], ['loop']]))).toEqual([]);
  });
});

/**
 * A grouping of unwired nodes with the given step sizes. Balance is the one
 * rule that says nothing about wiring, so its fixtures deliberately have none:
 * an edge here could only make the test about C3 instead.
 */
function sizedCtx(sizes: number[]): CheckContext {
  const total = sizes.reduce((sum, size) => sum + size, 0);
  const refs = Array.from({ length: total }, (_, i) => `r${i}`);
  const byRef: Record<NodeRef, string> = {};
  const byNodeId: Record<string, NodeRef> = {};
  for (const ref of refs) {
    byRef[ref] = `id-${ref}`;
    byNodeId[`id-${ref}`] = ref;
  }
  let taken = 0;
  return {
    graph: {
      nodes: refs.map((ref) => ({
        id: `id-${ref}`,
        type: 'Linear',
        position: { x: 0, y: 0 },
        data: { params: {} },
      })),
      edges: [],
    },
    byRef,
    byNodeId,
    canonicalOrder: refs,
    groups: sizes.map((size) => ({ refs: refs.slice(taken, (taken += size)) })),
  };
}

describe('checkBalance', () => {
  it('names the step that dumps the whole model at once', () => {
    const issues = checkBalance(sizedCtx([1, 1, 1, 10]));

    expect(issues).toHaveLength(1);
    expect(issues[0]!.code).toBe('balance');
    expect(issues[0]!.steps).toEqual([3]);
    expect(issues[0]!.message).toContain('10');
    expect(issues[0]!.message).toContain('3');
  });

  it('accepts steps that are merely uneven', () => {
    // Exactly at the bound: a median of 2 permits a step of 6.
    expect(checkBalance(sizedCtx([1, 2, 3, 6]))).toEqual([]);
  });
});

describe('checkProseGrounding', () => {
  it('names a node the prose introduces before the canvas does', () => {
    const ctx = makeCtx([['start', 'dataset'], ['conv'], ['loop']]);
    const issues = checkProseGrounding(
      [
        { body: 'Load the images, then feed them into the Conv2d.', refs: ['start', 'dataset'] },
        { body: 'Add the convolution.', refs: ['conv'] },
        { body: 'Now the TrainingLoop can run.', refs: ['loop'] },
      ],
      ctx,
    );

    expect(issues).toHaveLength(1);
    expect(issues[0]!.code).toBe('prose-grounding');
    expect(issues[0]!.steps).toEqual([0]);
    expect(issues[0]!.message).toContain('Conv2d');
    // The name is a node TYPE, but the repair is about a node, so the refs
    // still due to be introduced under that type come with it.
    expect(issues[0]!.refs).toEqual(['conv']);
  });

  it('leaves names inside code alone, fenced or inline', () => {
    const issues = checkProseGrounding(
      [
        {
          body:
            'Here is what we are heading for:\n\n'
            + '```python\nself.conv = Conv2d(3, 32)\n```\n\n'
            + 'The `TrainingLoop` call comes later.',
          refs: ['start', 'dataset'],
        },
        { body: 'Add the convolution.', refs: ['conv'] },
        { body: 'And the loop.', refs: ['loop'] },
      ],
      makeCtx([['start', 'dataset'], ['conv'], ['loop']]),
    );

    expect(issues).toEqual([]);
  });

  it('accepts prose that only names what the canvas already holds', () => {
    const issues = checkProseGrounding(
      [
        { body: 'Start, then the MnistDataset.', refs: ['start', 'dataset'] },
        { body: 'The Conv2d reads that dataset.', refs: ['conv'] },
        { body: 'Finally the TrainingLoop drives the Conv2d.', refs: ['loop'] },
      ],
      makeCtx([['start', 'dataset'], ['conv'], ['loop']]),
    );

    expect(issues).toEqual([]);
  });

  it('reads a plugin node by its bare name as well as its namespaced one', () => {
    const graph: SerializedGraph = {
      nodes: [
        { id: 'n1', type: 'Start', position: { x: 0, y: 0 }, data: { params: {} } },
        {
          id: 'n2',
          type: 'foundations:Edu-KNN',
          position: { x: 0, y: 0 },
          data: { params: {} },
        },
      ],
      edges: [],
    };
    const ctx: CheckContext = {
      graph,
      byRef: { start: 'n1', knn: 'n2' },
      byNodeId: { n1: 'start', n2: 'knn' },
      canonicalOrder: ['start', 'knn'],
      groups: [{ refs: ['start'] }, { refs: ['knn'] }],
    };

    const issues = checkProseGrounding(
      [
        { body: 'We will reach the Edu-KNN node shortly.', refs: ['start'] },
        { body: 'Add it now.', refs: ['knn'] },
      ],
      ctx,
    );

    expect(issues).toHaveLength(1);
    expect(issues[0]!.steps).toEqual([0]);
    expect(issues[0]!.message).toContain('Edu-KNN');
  });
});

describe('checkAll', () => {
  it('runs every rule rather than stopping at the first that fails', () => {
    // One grouping, three different faults: 'loop' is in no step (C1), step 0
    // reaches over 'dataset' (C2), and it names 'TrainingLoop' before any step
    // adds it (C4). C3 fires too, since 'conv' precedes 'dataset'.
    const ctx = makeCtx([['start', 'conv'], ['dataset']]);
    const issues = checkAll(ctx, [
      { body: 'The TrainingLoop is the goal.', refs: ['start', 'conv'] },
      { body: 'Add the dataset.', refs: ['dataset'] },
    ]);

    const codes = new Set(issues.map((issue) => issue.code));
    expect(codes).toContain('partition');
    expect(codes).toContain('contiguity');
    expect(codes).toContain('prefix-closure');
    expect(codes).toContain('prose-grounding');
  });

  it('says nothing about a grouping and prose that hold up', () => {
    const ctx = makeCtx([['start', 'dataset'], ['conv'], ['loop']]);
    expect(
      checkAll(ctx, [
        { body: 'Start and the MnistDataset.', refs: ['start', 'dataset'] },
        { body: 'A Conv2d over it.', refs: ['conv'] },
        { body: 'The TrainingLoop ties them together.', refs: ['loop'] },
      ]),
    ).toEqual([]);
  });
});

describe('repairGrouping', () => {
  it('pushes a consumer past its producer and reports which steps moved', () => {
    const ctx = makeCtx([['conv', 'loop'], ['start', 'dataset']]);

    const { groups, changed } = repairGrouping(ctx);

    expect(groups.map((group) => group.refs)).toEqual([
      ['start', 'dataset'],
      ['conv'],
      ['loop'],
    ]);
    // Step 0 kept its nodes, so its prose still stands; the other two are new
    // membership and need rewriting.
    expect(changed).toEqual([1, 2]);
    expect(checkPrefixClosure({ ...ctx, groups })).toEqual([]);
  });

  it('leaves a grouping that already holds up exactly as it was', () => {
    const ctx = makeCtx([['start', 'dataset'], ['conv'], ['loop']]);

    const { groups, changed } = repairGrouping(ctx);

    expect(groups.map((group) => group.refs)).toEqual([
      ['start', 'dataset'],
      ['conv'],
      ['loop'],
    ]);
    expect(changed).toEqual([]);
  });

  it('stops on a cycle instead of chasing a fixed point that does not exist', () => {
    // 'a' feeds 'b' and 'b' feeds 'a'. Whichever one is placed first, the rule
    // "move it past its predecessors" pushes it one step further out, forever.
    // A graph that has been validated and run cannot be shaped like this, so
    // the guard is a guard rather than a feature; what matters is that it
    // returns, and that it does not hand back a half-reordered lesson.
    const graph: SerializedGraph = {
      nodes: [
        { id: 'na', type: 'Linear', position: { x: 0, y: 0 }, data: { params: {} } },
        { id: 'nb', type: 'ReLU', position: { x: 0, y: 0 }, data: { params: {} } },
      ],
      edges: [
        { id: 'e1', source: 'na', target: 'nb', sourceHandle: 'out', targetHandle: 'in' },
        { id: 'e2', source: 'nb', target: 'na', sourceHandle: 'out', targetHandle: 'in' },
      ],
    };
    const ctx: CheckContext = {
      graph,
      byRef: { a: 'na', b: 'nb' },
      byNodeId: { na: 'a', nb: 'b' },
      canonicalOrder: ['a', 'b'],
      groups: [{ refs: ['b'] }, { refs: ['a'] }],
    };

    const { groups, changed } = repairGrouping(ctx);

    expect(groups.map((group) => group.refs)).toEqual([['b'], ['a']]);
    expect(changed).toEqual([]);
    // Untouched means the caller still hears about it, in words.
    expect(checkPrefixClosure(ctx)).not.toEqual([]);
  });
});
