import { describe, expect, it } from 'vitest';
import { pickHoles, punchHoles, verifyHoles } from './holePunch';
import { canonicalOrder } from './order';
import { planRefs } from './refs';
import type { SerializedGraph } from '../../sdk/types';
import type { NodeRef } from './types';
import graphJson from '../../fixtures/mnist-cnn.graph.json';
import partitionJson from '../../fixtures/mnist-cnn.partition.json';

/** The real MNIST graph, and the hand-written exercise spec beside it. */
const MNIST = graphJson as unknown as SerializedGraph;
const HAND_WRITTEN = partitionJson.exercise;

function node(id: string, type: string, x: number, y = 0) {
  return { id, type, position: { x, y }, data: { params: {} } };
}
function edge(id: string, source: string, target: string, sourceHandle = 'out') {
  return { id, source, target, sourceHandle, targetHandle: 'in' };
}
function graph(
  nodes: SerializedGraph['nodes'],
  edges: SerializedGraph['edges'],
): SerializedGraph {
  return { nodes, edges };
}

/** Everything a caller has to compute before it can ask for holes. */
function prepare(g: SerializedGraph) {
  return { graph: g, refs: planRefs(g), order: canonicalOrder(g).order };
}

/** Start -> n1 -> n2 -> ... , laid out left to right so the order is obvious. */
function chain(length: number): SerializedGraph {
  const nodes = [node('start', 'Start', 0)];
  const edges: SerializedGraph['edges'] = [];
  for (let i = 1; i <= length; i += 1) {
    nodes.push(node(`n${i}`, `Type${i}`, i * 200));
    const from = i === 1 ? 'start' : `n${i - 1}`;
    edges.push(edge(`e${i}`, from, `n${i}`, i === 1 ? 'trigger' : 'out'));
  }
  return graph(nodes, edges);
}

/**
 * Start -> Print (a dead end) and Start -> Transform -> Visualize.
 *
 * 'print' and 'transform' are adjacent and the same distance from the middle,
 * so exactly one of them can become a gap and only the wiring separates them.
 */
function leafBesideHub(hubType = 'Transform'): SerializedGraph {
  return graph(
    [
      node('start', 'Start', 0),
      node('leaf', 'Print', 200),
      node('hub', hubType, 400),
      node('sink', 'Visualize', 600),
    ],
    [
      edge('t', 'start', 'leaf', 'trigger'),
      edge('e1', 'start', 'hub'),
      edge('e2', 'hub', 'sink'),
    ],
  );
}

/** Where each hole sits in the build order, ascending. */
function positionsOf(holes: NodeRef[], ready: ReturnType<typeof prepare>): number[] {
  const asRefs = ready.order.map((id) => ready.refs.byNodeId[id]!);
  return holes.map((ref) => asRefs.indexOf(ref)).sort((a, b) => a - b);
}

describe('pickHoles', () => {
  it('never turns the entry point into a gap', () => {
    // A graph with no Start cannot even be validated, so removing it collapses
    // every gap into the same single error and teaches nothing.
    const ready = prepare(chain(6));

    const holes = pickHoles(ready.graph, ready.refs, ready.order, { count: 4 });

    expect(holes).not.toContain('start');
  });

  it('never turns the last node in the build order into a gap', () => {
    // A student needs to see where the pipeline ends up. Blank out the last
    // node and the canvas stops saying what the lesson was building towards.
    const ready = prepare(chain(2));
    const last = ready.refs.byNodeId[ready.order[ready.order.length - 1]!]!;

    const holes = pickHoles(ready.graph, ready.refs, ready.order, { count: 2 });

    expect(holes).not.toContain(last);
  });

  it('never puts two gaps next to each other in the build order', () => {
    // Two adjacent gaps read as one large hole with nothing in between to
    // anchor against; separated ones each test a distinct idea.
    const ready = prepare(chain(6));

    const positions = positionsOf(
      pickHoles(ready.graph, ready.refs, ready.order, { count: 4 }),
      ready,
    );

    for (let i = 1; i < positions.length; i += 1) {
      expect(positions[i]! - positions[i - 1]!).toBeGreaterThan(1);
    }
  });

  it('prefers a node that carries real wiring over the leaf beside it', () => {
    // More incident edges is more interesting than a dead end. Restoring a
    // node that other nodes depend on makes the student think about what
    // flows through it; restoring a leaf only asks where a box goes.
    const ready = prepare(leafBesideHub());

    // Only one gap can fit: 'leaf' and 'hub' are adjacent, 'sink' is last and
    // 'start' is the entry point. Both sit the same distance from the middle,
    // so the wiring is the only thing left to choose on.
    const holes = pickHoles(ready.graph, ready.refs, ready.order, { count: 2 });

    expect(holes).toEqual(['transform']);
  });

  it('gives the same gaps every time, whichever order the graph arrives in', () => {
    // A teacher regenerating a lesson has to get the same exercise back, and
    // the answer key is handed out separately from the starter graph: two runs
    // that disagreed would hand a class an answer key for a different graph.
    // Nothing here may depend on array order or on chance.
    //
    // An EVEN number of candidates, so an implementation that walked the node
    // array instead of the build order would answer differently depending on
    // which end it started from, rather than landing on the same alternating
    // set from both.
    const forwards = prepare(chain(5));
    const backwards = prepare(graph(
      [...forwards.graph.nodes].reverse(),
      [...forwards.graph.edges].reverse(),
    ));

    const first = pickHoles(forwards.graph, forwards.refs, forwards.order, { count: 2 });

    expect(pickHoles(forwards.graph, forwards.refs, forwards.order, { count: 2 })).toEqual(first);
    expect(pickHoles(backwards.graph, backwards.refs, backwards.order, { count: 2 })).toEqual(first);
    // In build order, so `punchHoles` can take it as the restore order.
    expect(positionsOf(first, forwards)).toEqual(
      [...positionsOf(first, forwards)].sort((a, b) => a - b),
    );
  });

  it('clamps the count to between two and four gaps', () => {
    // One gap is a fill-in-the-blank and five is a rebuild; `Exercise.removed`
    // says 2-4, and enforcing it here means a caller that derived its count
    // from somewhere else cannot widen the exercise by accident.
    const ready = prepare(chain(12));
    const ask = (count?: number) =>
      pickHoles(ready.graph, ready.refs, ready.order, count === undefined ? {} : { count });

    expect(ask(9)).toHaveLength(4);
    expect(ask(1)).toHaveLength(2);
    expect(ask(0)).toHaveLength(2);
    expect(ask()).toHaveLength(2);
  });

  it('refuses a node type the caller asked to protect', () => {
    // A lesson whose whole point is the optimizer should not have the
    // optimizer taken away; the caller knows that and this is how it says so.
    const ready = prepare(leafBesideHub());

    const holes = pickHoles(ready.graph, ready.refs, ready.order, {
      count: 2,
      protect: ['Transform'],
    });

    expect(holes).toEqual(['print']);
  });

  it('protects a plugin node whichever way the type is spelled', () => {
    // Which pack a node came from is an install detail the student never sees
    // - refs drop it already - so a caller writing 'Transform' means that node
    // whatever pack installed it, and one writing the qualified name means it
    // even on a build where the node is not namespaced.
    const namespaced = prepare(leafBesideHub('foundations:Transform'));
    const bare = prepare(leafBesideHub());

    expect(pickHoles(namespaced.graph, namespaced.refs, namespaced.order, {
      protect: ['Transform'],
    })).toEqual(['print']);
    expect(pickHoles(bare.graph, bare.refs, bare.order, {
      protect: ['foundations:Transform'],
    })).toEqual(['print']);
  });

  it('hands back what is legitimately available rather than failing', () => {
    // A three-node lesson cannot carry two gaps: one node is the entry point,
    // one is the end of the pipeline, and only the middle is left. That is a
    // small exercise, not an error - refusing to build one would block a whole
    // lesson over something the graph simply cannot offer.
    const ready = prepare(graph(
      [node('start', 'Start', 0), node('middle', 'Transform', 200), node('end', 'Visualize', 400)],
      [edge('t', 'start', 'middle', 'trigger'), edge('e1', 'middle', 'end')],
    ));

    expect(pickHoles(ready.graph, ready.refs, ready.order, { count: 4 })).toEqual(['transform']);
  });

  it('returns nothing at all when the graph has no legal gap in it', () => {
    // Start plus one node: the entry point is refused and so is the last node,
    // which leaves nothing. An empty answer is the honest one - the caller
    // decides whether a lesson this short gets an exercise at all.
    const ready = prepare(graph(
      [node('start', 'Start', 0), node('end', 'Visualize', 200)],
      [edge('t', 'start', 'end', 'trigger')],
    ));

    expect(pickHoles(ready.graph, ready.refs, ready.order)).toEqual([]);
    expect(pickHoles({ nodes: [], edges: [] }, { byNodeId: {}, byRef: {} }, [])).toEqual([]);
  });
});

describe('pickHoles on the graph a real lesson was built from', () => {
  const ready = prepare(MNIST);

  it('chooses the model and the training loop, and both choices are legal', () => {
    // The build order is start, dataset, dataloader, sequentialmodel, loss,
    // optimizer, trainingloop, visualize. 'sequentialmodel' sits in the middle
    // of it; 'trainingloop' is where four separate wires meet, which is more
    // wiring than anything else in the graph carries.
    const holes = pickHoles(ready.graph, ready.refs, ready.order);

    expect(holes).toEqual(['sequentialmodel', 'trainingloop']);

    const positions = positionsOf(holes, ready);
    expect(positions[0]).toBeGreaterThan(0);
    expect(positions[positions.length - 1]).toBeLessThan(ready.order.length - 1);
    expect(positions[1]! - positions[0]!).toBeGreaterThan(1);
  });

  it('would still be legal if a teacher asked for four gaps', () => {
    const positions = positionsOf(
      pickHoles(ready.graph, ready.refs, ready.order, { count: 4 }),
      ready,
    );

    expect(positions[0]).toBeGreaterThan(0);
    expect(positions[positions.length - 1]).toBeLessThan(ready.order.length - 1);
    for (let i = 1; i < positions.length; i += 1) {
      expect(positions[i]! - positions[i - 1]!).toBeGreaterThan(1);
    }
  });

  it('can be steered onto the gaps the lesson author chose by hand', () => {
    // The hand-written spec removes 'dataloader' and 'optimizer' - both
    // targeted at a named misconception rather than at the topology. Protecting
    // what the heuristic would otherwise take is how a teacher gets there, and
    // the result is still a legal, non-adjacent pair.
    const holes = pickHoles(ready.graph, ready.refs, ready.order, {
      protect: ['SequentialModel', 'TrainingLoop', 'Loss'],
    });

    expect(holes).toEqual(HAND_WRITTEN.removeRefs);
  });
});

describe('punchHoles', () => {
  const ready = prepare(MNIST);
  const HOLES = HAND_WRITTEN.removeRefs;

  it('cuts the chosen nodes out along with every edge that touched them', () => {
    // A starter graph that still held an edge to a node that is gone would not
    // just be wrong, it would be unopenable: the editor has nowhere to draw it.
    const { starterGraph } = punchHoles(ready.graph, ready.refs, HOLES, HAND_WRITTEN.rationales);

    expect(starterGraph.nodes.map((n) => n.id)).toEqual([
      'start', 'dataset', 'model', 'loss', 'train_loop', 'viz',
    ]);
    expect(starterGraph.edges.map((e) => e.id)).toEqual([
      'e_trigger', 'e_model', 'e_loss', 'e_losses',
    ]);

    const survivors = new Set(starterGraph.nodes.map((n) => n.id));
    for (const cut of starterGraph.edges) {
      expect(survivors.has(cut.source), `edge ${cut.id} dangles from ${cut.source}`).toBe(true);
      expect(survivors.has(cut.target), `edge ${cut.id} dangles into ${cut.target}`).toBe(true);
    }
  });

  it('leaves the rest of the canvas exactly as the lesson left it', () => {
    // The student opens the lesson's canvas minus the gaps. A node that had
    // drifted, or a parameter that had reset to its default, would read as
    // part of the puzzle, and they would spend the exercise on it.
    const { starterGraph } = punchHoles(ready.graph, ready.refs, HOLES, HAND_WRITTEN.rationales);
    const kept = new Map(starterGraph.nodes.map((n) => [n.id, n]));

    for (const original of MNIST.nodes) {
      if (HOLES.includes(ready.refs.byNodeId[original.id]!)) continue;
      expect(kept.get(original.id), `node ${original.id} was lost`).toEqual(original);
    }

    // And the document AROUND the nodes: a starter graph that lost the block
    // definitions under `subgraphs` would open with an empty SequentialModel.
    expect(starterGraph.name).toEqual(MNIST.name);
    expect(starterGraph.description).toEqual(MNIST.description);
    expect(starterGraph.subgraphs).toEqual(MNIST.subgraphs);
    expect(starterGraph.presets).toEqual(MNIST.presets);
  });

  it('never leaves the answer lying around in the starter graph', () => {
    // RemovedNode.params IS the answer. A starter graph that still carried it
    // anywhere - a leftover node, a placeholder note quoting the settings, a
    // stale copy under `presets` - hands the exercise away, and it would do so
    // invisibly, because the canvas would still LOOK like it had a gap in it.
    const { starterGraph, removed } = punchHoles(ready.graph, ready.refs, HOLES, HAND_WRITTEN.rationales);
    const serialized = JSON.stringify(starterGraph);

    // Distinctive values: no other node in this graph mentions Adam, a
    // learning rate of 0.001, or a batch size at all.
    expect(serialized).not.toContain('Adam');
    expect(serialized).not.toContain('0.001');
    expect(serialized).not.toContain('batch_size');
    expect(serialized).not.toContain('shuffle');
    expect(serialized).not.toContain('"lr"');

    // The answer is not lost, only moved: it lives in `removed`, which is what
    // the answer key is written from.
    expect(removed.map((r) => r.params)).toEqual([
      { batch_size: 64, shuffle: true, num_workers: 0 },
      { type: 'Adam', lr: 0.001 },
    ]);
  });

  it('writes down each cut edge, and which end the removed node was', () => {
    // Restoring a node means putting the box back AND re-drawing its wires, so
    // both ends of every cut edge are recorded. `outgoing` is what tells the
    // answer key whether the student drags out of this node or into it.
    const { removed } = punchHoles(ready.graph, ready.refs, HOLES, HAND_WRITTEN.rationales);
    const byRef = new Map(removed.map((r) => [r.ref, r]));

    expect(byRef.get('dataloader')!.edges).toEqual([
      {
        source: 'dataset', sourceHandle: 'dataset',
        target: 'dataloader', targetHandle: 'dataset', outgoing: false,
      },
      {
        source: 'dataloader', sourceHandle: 'dataloader',
        target: 'train_loop', targetHandle: 'dataloader', outgoing: true,
      },
    ]);
    expect(byRef.get('optimizer')!.edges).toEqual([
      {
        source: 'model', sourceHandle: 'model',
        target: 'optimizer', targetHandle: 'model', outgoing: false,
      },
      {
        source: 'optimizer', sourceHandle: 'optimizer',
        target: 'train_loop', targetHandle: 'optimizer', outgoing: true,
      },
    ]);
  });

  it('hands back a new document rather than a view onto the old one', () => {
    // The graph passed in is the lesson's own finalGraph, and it is still
    // needed afterwards - as the answer graph, and as what verifyHoles checks
    // against. If the starter shared objects with it, laying out the student's
    // canvas would quietly edit the answer.
    const untouched = JSON.stringify(MNIST);
    const { starterGraph, removed } = punchHoles(ready.graph, ready.refs, HOLES, HAND_WRITTEN.rationales);

    starterGraph.nodes[0]!.position.x = 9999;
    starterGraph.nodes[0]!.data.params.injected = true;
    starterGraph.edges.splice(0, 1);
    removed[0]!.params.injected = true;
    removed[0]!.position.y = 9999;

    expect(JSON.stringify(MNIST)).toEqual(untouched);
  });

  it('reads a rationale off the object itself, never off Object.prototype', () => {
    // A plugin is free to publish a node called Constructor, and refs.ts turns
    // that into the ref 'constructor'. On a plain object that key is already
    // truthy - it answers with a FUNCTION - so a lookup that did not ask for
    // an own property would write `[Function: Object]` into the answer key as
    // the reason this node matters, and no test of the happy path would see it.
    const trap = prepare(graph(
      [
        node('start', 'Start', 0),
        node('ctor', 'Constructor', 200),
        node('end', 'Visualize', 400),
      ],
      [edge('t', 'start', 'ctor', 'trigger'), edge('e1', 'ctor', 'end')],
    ));

    const { removed } = punchHoles(trap.graph, trap.refs, ['constructor'], {});

    expect(removed[0]!.ref).toBe('constructor');
    expect(removed[0]!.rationale).toBe('');
  });

  it('carries the reason the author gave for each gap into the answer key', () => {
    const { removed } = punchHoles(ready.graph, ready.refs, HOLES, HAND_WRITTEN.rationales);

    expect(removed.map((r) => r.rationale)).toEqual([
      HAND_WRITTEN.rationales.dataloader,
      HAND_WRITTEN.rationales.optimizer,
    ]);
    expect(removed[0]!.rationale).not.toBe('');
  });

  it('refuses a ref that names no node, rather than punching no hole', () => {
    // A mistyped ref would otherwise produce a starter graph identical to the
    // answer graph: an exercise with nothing missing from it. Worse, it would
    // pass verification - nothing was removed, so nothing fails to come back -
    // and the first person to notice would be a student with nothing to do.
    expect(() => punchHoles(
      ready.graph, ready.refs, ['dataloader', 'dataloadr'], HAND_WRITTEN.rationales,
    )).toThrow(/dataloadr/);
  });
});

describe('verifyHoles', () => {
  const ready = prepare(MNIST);
  const HOLES = HAND_WRITTEN.removeRefs;

  /** A fresh punch each time, so one test cannot corrupt the next one. */
  function punched() {
    return punchHoles(ready.graph, ready.refs, HOLES, HAND_WRITTEN.rationales);
  }

  it('accepts a starter graph whose answer key puts the graph back together', () => {
    // This is the property the module is FOR. An exercise nobody can complete
    // from the answer key is a broken exercise, and this is where we find that
    // out - before a class does.
    const { starterGraph, removed } = punched();

    expect(verifyHoles(starterGraph, removed, MNIST)).toEqual({ ok: true });
  });

  it('catches an edge that left the starter graph without being written down', () => {
    // The failure this stands against: a hole punched by hand, or a future
    // punchHoles that cut one edge too many. The student would be asked to
    // restore two nodes and would still be left with a graph that will not
    // run, for a reason no hint mentions.
    const { starterGraph, removed } = punched();
    starterGraph.edges = starterGraph.edges.filter((e) => e.id !== 'e_loss');

    expect(verifyHoles(starterGraph, removed, MNIST)).toEqual({
      ok: false,
      problems: [
        'the edge loss.loss_fn -> train_loop.loss_fn is in the original, but nothing restores it.',
      ],
    });
  });

  it('catches an answer whose parameters are not the answer', () => {
    // The quiet one. The starter graph looks right, the wiring is right, and
    // the answer key confidently tells the student a batch size the lesson
    // never used - so following the answer key exactly still does not
    // reproduce the graph the lesson ran.
    const { starterGraph, removed } = punched();
    removed.find((r) => r.ref === 'dataloader')!.params.batch_size = 32;

    expect(verifyHoles(starterGraph, removed, MNIST)).toEqual({
      ok: false,
      problems: [
        "node 'dataloader' (dataloader) comes back with "
          + '{"batch_size":32,"num_workers":0,"shuffle":true}, but the original has '
          + '{"batch_size":64,"num_workers":0,"shuffle":true}.',
      ],
    });
  });

  it('reports every difference at once, not just the first one it meets', () => {
    // Whoever reads this is deciding whether to hand the exercise to a class.
    // One fault at a time turns that into a guessing game, and these faults
    // arrive in families - a mis-cut hole usually breaks a node AND its wires.
    const { starterGraph, removed } = punched();

    starterGraph.nodes = starterGraph.nodes.filter((n) => n.id !== 'viz');
    starterGraph.edges = starterGraph.edges.filter((e) => e.id !== 'e_loss');
    starterGraph.edges.push({
      id: 'e_invented', source: 'start', sourceHandle: 'trigger',
      target: 'loss', targetHandle: '__trigger',
    });
    removed.find((r) => r.ref === 'dataloader')!.position.y = 999;
    removed.find((r) => r.ref === 'optimizer')!.params.lr = 0.5;

    const result = verifyHoles(starterGraph, removed, MNIST);

    expect(result.ok).toBe(false);
    const problems = result.ok ? [] : result.problems;
    expect(problems).toEqual(expect.arrayContaining([
      expect.stringContaining("node 'dataloader' (dataloader) comes back at (220, 999)"),
      expect.stringContaining("node 'optimizer' (optimizer) comes back with"),
      "node 'viz' (Visualize) is in neither the starter graph nor the answer key, "
        + 'so nothing can put it back.',
      'the edge loss.loss_fn -> train_loop.loss_fn is in the original, but nothing restores it.',
      'the edge start.trigger -> loss.__trigger comes back, but the original has no such edge.',
    ]));
    expect(problems).toHaveLength(5);
  });

  it('catches a gap that was never actually cut', () => {
    // Reassembling would otherwise HIDE this: the answer key's copy of the
    // node lands on top of the one still sitting in the starter graph, the two
    // agree, and the round trip comes back clean - while the student opens a
    // canvas with the answer already on it.
    const { starterGraph, removed } = punched();
    starterGraph.nodes.push(MNIST.nodes.find((n) => n.id === 'dataloader')!);

    expect(verifyHoles(starterGraph, removed, MNIST)).toEqual({
      ok: false,
      problems: [
        "node 'dataloader' (dataloader) is recorded as removed but is still in the starter "
          + 'graph, so the exercise hands the student its own answer.',
      ],
    });
  });

  it('catches an answer key that describes a node the lesson does not have', () => {
    // Two ways the key can drift from the graph: an entry that says the wrong
    // node type, and an entry for a node that is not in the lesson at all -
    // both of which send the student looking in the node palette for something
    // that was never there.
    const { starterGraph, removed } = punched();
    removed.find((r) => r.ref === 'dataloader')!.nodeType = 'Dataset';
    removed.push({
      ref: 'ghost', nodeId: 'ghost', nodeType: 'Print', params: {},
      position: { x: 0, y: 0 }, edges: [], rationale: '',
    });

    expect(verifyHoles(starterGraph, removed, MNIST)).toEqual({
      ok: false,
      problems: [
        "node 'dataloader' (dataloader) comes back as 'Dataset', "
          + "but the original has 'DataLoader'.",
        "node 'ghost' (ghost) is not in the original graph at all.",
      ],
    });
  });

  it('round-trips the gaps pickHoles chooses for itself, not just hand-picked ones', () => {
    // The three functions have to work as one. This is the whole pipeline on
    // the real graph, with nobody choosing the gaps by hand: whatever the
    // heuristic decides must cut cleanly and come back exactly.
    const holes = pickHoles(ready.graph, ready.refs, ready.order);
    const { starterGraph, removed } = punchHoles(ready.graph, ready.refs, holes, {});
    const serialized = JSON.stringify(starterGraph);

    expect(holes).toEqual(['sequentialmodel', 'trainingloop']);
    // The whole inner network of the model, and the loop's step budget, are
    // the answers here - and neither is anywhere on the student's canvas.
    expect(serialized).not.toContain('Conv2d');
    expect(serialized).not.toContain('max_steps');
    expect(verifyHoles(starterGraph, removed, MNIST)).toEqual({ ok: true });
  });

  it('quotes a huge parameter briefly, so the other problems stay readable', () => {
    // A SequentialModel carries its entire inner network as one parameter. Two
    // of those pasted into a message would be well over a kilobyte and would
    // bury every other problem in the list underneath them.
    const holes = pickHoles(ready.graph, ready.refs, ready.order);
    const { starterGraph, removed } = punchHoles(ready.graph, ready.refs, holes, {});
    removed.find((r) => r.ref === 'sequentialmodel')!.params.layers = 'wrong';

    const result = verifyHoles(starterGraph, removed, MNIST);
    const problems = result.ok ? [] : result.problems;

    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain("node 'sequentialmodel' (model) comes back with");
    expect(problems[0]).toContain('...');
    expect(problems[0]!.length).toBeLessThan(400);
  });

  it('puts an edge between two gaps back once, not twice', () => {
    // Two gaps can be non-adjacent in the build order and still be wired
    // directly to each other. That edge is written down under BOTH of them, so
    // that each entry in the answer key stands on its own - and reassembly has
    // to notice it is one wire, or every such exercise would fail its own
    // verification with an edge the original "does not have".
    const wired = prepare(graph(
      [
        node('start', 'Start', 0),
        node('a', 'Alpha', 200),
        node('b', 'Beta', 400),
        node('c', 'Gamma', 600),
        node('end', 'Visualize', 800),
      ],
      [
        edge('t', 'start', 'a', 'trigger'),
        edge('e_ab', 'a', 'b'),
        edge('e_ac', 'a', 'c'),
        edge('e_be', 'b', 'end'),
        edge('e_ce', 'c', 'end'),
      ],
    ));

    const { starterGraph, removed } = punchHoles(
      wired.graph, wired.refs, ['alpha', 'gamma'], {},
    );

    // Recorded under both, from each node's own point of view.
    expect(removed[0]!.edges).toContainEqual({
      source: 'a', sourceHandle: 'out', target: 'c', targetHandle: 'in', outgoing: true,
    });
    expect(removed[1]!.edges).toContainEqual({
      source: 'a', sourceHandle: 'out', target: 'c', targetHandle: 'in', outgoing: false,
    });
    expect(verifyHoles(starterGraph, removed, wired.graph)).toEqual({ ok: true });
  });
});
