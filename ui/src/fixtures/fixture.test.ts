import { describe, expect, it } from 'vitest';
import graphJson from './mnist-cnn.graph.json';
import partitionJson from './mnist-cnn.partition.json';
import { compileLesson } from '../core/lesson/compile';
import type { LessonPlanDraft } from '../core/lesson/types';
import type { GraphOp, SerializedGraph } from '../sdk/types';

const GRAPH = graphJson as unknown as SerializedGraph;
const DRAFT = partitionJson as unknown as LessonPlanDraft;

/**
 * Replay the derived operations in ref-space and report what the canvas would
 * hold afterwards.
 *
 * This is the property the whole design rests on: a lesson is built by
 * deriving operations from a graph that already ran, so replaying every step
 * must land back on exactly that graph. Checking it here means a change to
 * `derive.ts`, `refs.ts` or the fixture that quietly drops a node or an edge
 * fails in CI instead of showing up as a lesson whose last screenshot does not
 * match the file the student downloads.
 */
function replayInRefSpace(steps: { ops: GraphOp[] }[]) {
  const nodes = new Map<string, { type: string; x: number; y: number; params: Record<string, unknown> }>();
  const edges = new Set<string>();

  for (const step of steps) {
    for (const op of step.ops) {
      if (op.op === 'add_node') {
        nodes.set(op.ref!, {
          type: op.node_type,
          x: op.position!.x,
          y: op.position!.y,
          params: { ...(op.params ?? {}) },
        });
      } else if (op.op === 'set_params') {
        Object.assign(nodes.get(op.node_id)!.params, op.params);
      } else if (op.op === 'connect') {
        edges.add(`${op.source}.${op.source_handle} -> ${op.target}.${op.target_handle}`);
      }
    }
  }
  return { nodes, edges };
}

describe('the MNIST fixture', () => {
  const compiled = compileLesson({ graph: GRAPH, draft: DRAFT });

  it('passes every mechanical check, so it is a usable green baseline', () => {
    expect(compiled.issues).toEqual([]);
  });

  it('reads in the order a teacher would explain it', () => {
    // The fixture's coordinates are chosen so the derived order IS the
    // teaching order. If someone moves a node and breaks that, the lesson
    // would still compile but would introduce the model before the batching,
    // which reads as nonsense.
    const asRefs = compiled.order.order.map((id) => compiled.refs.byNodeId[id]);

    expect(asRefs).toEqual([
      'start', 'dataset', 'dataloader', 'sequentialmodel',
      'loss', 'optimizer', 'trainingloop', 'visualize',
    ]);
    expect(compiled.order.usedFallback).toBe(false);
  });

  it('has one step per teaching beat, with two milestones that really run', () => {
    expect(compiled.steps.map((s) => s.id)).toEqual([
      'step-01-data', 'step-02-batching', 'step-03-model',
      'step-04-objective', 'step-05-training', 'step-06-visualise',
    ]);
    expect(compiled.steps.filter((s) => s.checkpoint.kind === 'run')).toHaveLength(2);
  });

  it('replays back to exactly the graph it was derived from', () => {
    const replayed = replayInRefSpace(compiled.steps);

    expect(replayed.nodes.size).toBe(GRAPH.nodes.length);
    for (const node of GRAPH.nodes) {
      const ref = compiled.refs.byNodeId[node.id]!;
      const got = replayed.nodes.get(ref);
      expect(got, `node ${ref} was never added`).toBeDefined();
      expect(got!.type).toBe(node.type);
      expect(got!.x).toBe(node.position.x);
      expect(got!.y).toBe(node.position.y);
      expect(got!.params).toEqual(node.data.params);
    }

    expect(replayed.edges.size).toBe(GRAPH.edges.length);
    for (const edge of GRAPH.edges) {
      const source = compiled.refs.byNodeId[edge.source]!;
      const target = compiled.refs.byNodeId[edge.target]!;
      const handle = edge.sourceHandle === 'trigger' ? '__trigger' : edge.targetHandle;
      expect(replayed.edges).toContain(`${source}.${edge.sourceHandle} -> ${target}.${handle}`);
    }
  });

  it('never introduces a node before something it reads from', () => {
    // Prefix closure, asserted directly on the compiled ops rather than
    // through the checker, so a bug in the checker cannot hide a bug here.
    const introducedBy = new Map<string, number>();
    compiled.steps.forEach((s, i) => s.introduces.forEach((ref) => introducedBy.set(ref, i)));

    compiled.steps.forEach((s, i) => {
      for (const op of s.ops) {
        if (op.op !== 'connect') continue;
        expect(introducedBy.get(op.source), `${op.source} in step ${i + 1}`).toBeLessThanOrEqual(i);
        expect(introducedBy.get(op.target), `${op.target} in step ${i + 1}`).toBeLessThanOrEqual(i);
      }
    });
  });

  it('marks the exercise gaps on nodes that are not adjacent in the build order', () => {
    // Two adjacent gaps read as one big hole and give the student nothing to
    // anchor against; separated ones each test a distinct idea.
    const order = compiled.order.order.map((id) => compiled.refs.byNodeId[id]!);
    const positions = DRAFT.exercise.removeRefs.map((ref) => order.indexOf(ref));

    expect(positions.every((p) => p > 0), 'Start must never be a gap').toBe(true);
    positions.sort((a, b) => a - b);
    for (let i = 1; i < positions.length; i += 1) {
      expect(positions[i]! - positions[i - 1]!).toBeGreaterThan(1);
    }
  });
});
