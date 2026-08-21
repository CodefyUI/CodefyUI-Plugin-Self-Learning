import { describe, expect, it, vi } from 'vitest';
import { replayLesson, type ReplayStep } from './replayPhase';
import { BlockOpenError } from '../host/hostGraph';
import type { GraphPort, RunOutcome, RunPort, ValidatePort, ValidationResult } from '../host/ports';
import type { ApplyResult, GraphOp, SerializedGraph } from '../sdk/types';

/**
 * A fake canvas that behaves the way the host's reducer does in the two ways
 * that matter here: it mints a fresh id per added node, and it exposes those
 * ids ONLY through the per-call `refs` table. If the phase under test forgot
 * to carry bindings across batches, this fake would let it fail exactly the
 * way the real editor does.
 */
function fakeCanvas(overrides: Partial<GraphPort> = {}) {
  let counter = 0;
  const nodes: SerializedGraph['nodes'] = [];
  const edges: SerializedGraph['edges'] = [];
  const batches: GraphOp[][] = [];

  const apply = vi.fn((ops: GraphOp[]): ApplyResult => {
    batches.push(ops);
    const refs: Record<string, string> = {};
    const results = ops.map((op, index) => {
      if (op.op === 'clear_graph') {
        nodes.length = 0;
        edges.length = 0;
        return { index, ok: true };
      }
      if (op.op === 'add_node') {
        const id = `real-${++counter}`;
        nodes.push({ id, type: op.node_type, position: op.position ?? { x: 0, y: 0 }, data: { params: {} } });
        if (op.ref) refs[op.ref] = id;
        return { index, ok: true, node_id: id };
      }
      if (op.op === 'connect') {
        // The host resolves a ref declared EARLIER IN THE SAME CALL before
        // falling back to treating the string as a literal node id
        // (ops.ts resolveId). rewriteOps relies on that and deliberately
        // leaves same-batch refs alone, so a fake that skipped this step
        // would fail every multi-op step for a reason the editor never has.
        const known = new Set(nodes.map((n) => n.id));
        const resolve = (r: string) => refs[r] ?? r;
        const source = resolve(op.source);
        const target = resolve(op.target);
        if (!known.has(source) || !known.has(target)) {
          return { index, ok: false, error: `connect: unknown node '${op.source}' or '${op.target}'` };
        }
        // Stands in for the reducer's semantic refusals - no such port,
        // incompatible types, out-of-range param. Those resolve their node
        // references fine and are rejected anyway, which is the only way a
        // real refusal can reach the replay phase: an unbound ref is caught
        // by rewriteOps before the batch is sent.
        if (op.source_handle === '') {
          return { index, ok: false, error: `connect: '${op.source}' has no output ''; outputs: dataset` };
        }
        edges.push({
          id: `e-${edges.length}`, source, target,
          sourceHandle: op.source_handle, targetHandle: op.target_handle,
        });
        return { index, ok: true };
      }
      return { index, ok: true };
    });
    return { results, refs, node_count: nodes.length, edge_count: edges.length };
  });

  const port: GraphPort = {
    snapshot: () => ({ nodes: [...nodes], edges: [...edges] }),
    definitions: () => [],
    location: () => ({ atTopLevel: true, path: [] }),
    apply,
    ...overrides,
  };
  return { port, apply, batches, nodes, edges };
}

function fakeValidator(...verdicts: ValidationResult[]) {
  const calls: SerializedGraph[] = [];
  const queue = [...verdicts];
  const port: ValidatePort = {
    validate: async (graph) => {
      calls.push(graph);
      return queue.shift() ?? { valid: true, errors: [] };
    },
  };
  return { port, calls };
}

const CLEAN: ValidationResult = { valid: true, errors: [] };

/** Two steps where the second wires to a node the first created. */
function twoStepLesson(): ReplayStep[] {
  return [
    {
      id: 'step-01', index: 1,
      ops: [{ op: 'add_node', node_type: 'Start', ref: 'start', position: { x: 0, y: 0 } }],
      checkpoint: { kind: 'validate' },
    },
    {
      id: 'step-02', index: 2,
      ops: [
        { op: 'add_node', node_type: 'Dataset', ref: 'dataset', position: { x: 200, y: 0 } },
        { op: 'connect', source: 'start', source_handle: 'trigger', target: 'dataset', target_handle: '__trigger' },
      ],
      checkpoint: { kind: 'validate' },
    },
  ];
}

describe('replay phase', () => {
  it('empties the canvas before the first step', async () => {
    const canvas = fakeCanvas();
    const validator = fakeValidator(CLEAN, CLEAN);

    await replayLesson(twoStepLesson(), { graph: canvas.port, validate: validator.port });

    expect(canvas.batches[0]).toEqual([{ op: 'clear_graph' }]);
  });

  it('carries refs across batches, so a later step can wire to an earlier node', async () => {
    // This is the whole reason refs.ts exists. The fake reproduces the host's
    // per-call ref scoping, so a phase that forwarded raw refs would produce
    // the editor's real failure here rather than a synthetic one.
    const canvas = fakeCanvas();
    const validator = fakeValidator(CLEAN, CLEAN);

    const report = await replayLesson(twoStepLesson(), { graph: canvas.port, validate: validator.port });

    expect(canvas.edges).toHaveLength(1);
    expect(canvas.edges[0]!.source).toBe('real-1');
    expect(report.every((s) => s.outcome === 'ok')).toBe(true);
  });

  it('uses one batch per step, because each batch costs an undo slot', async () => {
    // The editor keeps 50 undo snapshots and pushes exactly one per mutating
    // applyOperations call, so a chatty replay silently erases the user's own
    // history.
    const canvas = fakeCanvas();
    const validator = fakeValidator(CLEAN, CLEAN);

    await replayLesson(twoStepLesson(), { graph: canvas.port, validate: validator.port });

    expect(canvas.batches).toHaveLength(3); // clear + one per step
  });

  it('stops at a validate checkpoint that fails, and says which step', async () => {
    const canvas = fakeCanvas();
    const validator = fakeValidator({ valid: false, errors: ['Graph has no entry points.'] });

    const report = await replayLesson(twoStepLesson(), { graph: canvas.port, validate: validator.port });

    expect(report).toHaveLength(1);
    expect(report[0]!.outcome).toBe('hard-fail');
    expect(report[0]!.validate?.errors).toEqual(['Graph has no entry points.']);
  });

  it('records the errors of a may-fail checkpoint and keeps going', async () => {
    // A step that deliberately leaves the graph incomplete is teaching
    // material - the errors are the point, not a reason to stop.
    const steps = twoStepLesson();
    steps[0]!.checkpoint = { kind: 'may-fail', because: 'Start is not connected to anything yet' };
    const canvas = fakeCanvas();
    const validator = fakeValidator({ valid: false, errors: ['no entry points'] }, CLEAN);

    const report = await replayLesson(steps, { graph: canvas.port, validate: validator.port });

    expect(report).toHaveLength(2);
    expect(report[0]!.outcome).toBe('ok');
    expect(report[0]!.validate?.errors).toEqual(['no entry points']);
  });

  it('does not call the validator for a skip checkpoint', async () => {
    const steps = twoStepLesson();
    steps[0]!.checkpoint = { kind: 'skip' };
    const canvas = fakeCanvas();
    const validator = fakeValidator(CLEAN);

    await replayLesson(steps, { graph: canvas.port, validate: validator.port });

    expect(validator.calls).toHaveLength(1);
  });

  it('treats a refused operation as a hard failure and reports the host message', async () => {
    const steps: ReplayStep[] = [{
      id: 'step-01', index: 1,
      // The host skips a failing op and carries on with the rest of the batch,
      // which is right for an agent that can self-correct and wrong here: the
      // canvas would be neither the previous step nor the next one, and every
      // screenshot after it would show a graph no lesson describes.
      ops: [{ op: 'add_node', node_type: 'Dataset', ref: 'dataset' },
            { op: 'add_node', node_type: 'Print', ref: 'print' },
            { op: 'connect', source: 'dataset', source_handle: '', target: 'print', target_handle: 'value' }],
      checkpoint: { kind: 'skip' },
    }];
    const canvas = fakeCanvas();
    const validator = fakeValidator(CLEAN);

    const report = await replayLesson(steps, { graph: canvas.port, validate: validator.port });

    expect(report[0]!.outcome).toBe('hard-fail');
    expect(report[0]!.applied.ok).toBe(2);
    expect(report[0]!.applied.failed[0]!.error).toContain('has no output');
  });

  it('throws before touching the canvas when a step names a ref nothing introduced', async () => {
    // A dangling ref is a bug in the decomposition, and the kindest place to
    // find out is before any of the step has been applied: the alternative
    // leaves the student looking at half a step they now have to undo.
    const steps: ReplayStep[] = [{
      id: 'step-01', index: 1,
      ops: [{ op: 'add_node', node_type: 'Dataset', ref: 'dataset' },
            { op: 'connect', source: 'dataset', source_handle: 'dataset', target: 'ghost', target_handle: 'x' }],
      checkpoint: { kind: 'skip' },
    }];
    const canvas = fakeCanvas();
    const validator = fakeValidator(CLEAN);

    await expect(
      replayLesson(steps, { graph: canvas.port, validate: validator.port }),
    ).rejects.toThrow(/ghost/);
    // The clear is the only batch that reached the canvas.
    expect(canvas.batches).toHaveLength(1);
  });

  it('surfaces a block-open refusal instead of swallowing it', async () => {
    // Nothing the phase can do about this, and it must not look like a lesson
    // defect: the user simply has a block open and needs to step out.
    const canvas = fakeCanvas({
      apply: () => { throw new BlockOpenError(['Encoder']); },
    });
    const validator = fakeValidator(CLEAN);

    await expect(
      replayLesson(twoStepLesson(), { graph: canvas.port, validate: validator.port }),
    ).rejects.toBeInstanceOf(BlockOpenError);
  });

  it('reports progress for every step it attempts', async () => {
    const canvas = fakeCanvas();
    const validator = fakeValidator(CLEAN, CLEAN);
    const seen: string[] = [];

    await replayLesson(twoStepLesson(), {
      graph: canvas.port,
      validate: validator.port,
      onProgress: (e) => seen.push(`${e.phase}:${e.stepId ?? '-'}`),
    });

    expect(seen).toEqual([
      'clearing:-',
      'applying:step-01', 'checking:step-01', 'done:step-01',
      'applying:step-02', 'checking:step-02', 'done:step-02',
    ]);
  });

  it('stops between steps when the caller aborts', async () => {
    const canvas = fakeCanvas();
    const validator = fakeValidator(CLEAN, CLEAN);
    const controller = new AbortController();

    const report = await replayLesson(twoStepLesson(), {
      graph: canvas.port,
      validate: validator.port,
      signal: controller.signal,
      onProgress: (e) => { if (e.phase === 'done') controller.abort(); },
    });

    expect(report).toHaveLength(1);
  });
});

describe('replay pacing', () => {
  it('pauses between steps so a person can watch the graph grow', async () => {
    // Without this the whole lesson lands in one frame and every row turns
    // green at once, which tells a viewer nothing about what each step did.
    const canvas = fakeCanvas();
    const validator = fakeValidator(CLEAN, CLEAN);
    const waits: number[] = [];

    await replayLesson(twoStepLesson(), {
      graph: canvas.port,
      validate: validator.port,
      paceMs: 700,
      pace: async (ms) => { waits.push(ms); },
    });

    // One pause, between the two steps - not a trailing one after the last.
    expect(waits).toEqual([700]);
  });

  it('does not pause at all when no pace is asked for', async () => {
    const canvas = fakeCanvas();
    const validator = fakeValidator(CLEAN, CLEAN);
    const waits: number[] = [];

    await replayLesson(twoStepLesson(), {
      graph: canvas.port,
      validate: validator.port,
      pace: async (ms) => { waits.push(ms); },
    });

    expect(waits).toEqual([]);
  });

  it('skips the pause after a step that failed, because the run is over', async () => {
    const canvas = fakeCanvas();
    const validator = fakeValidator({ valid: false, errors: ['no entry points'] });
    const waits: number[] = [];

    await replayLesson(twoStepLesson(), {
      graph: canvas.port,
      validate: validator.port,
      paceMs: 700,
      pace: async (ms) => { waits.push(ms); },
    });

    expect(waits).toEqual([]);
  });
});

describe('replay bindings', () => {
  it('fills a caller-supplied ref map, so the caller can find the nodes afterwards', async () => {
    // Everything downstream of the replay - the screenshots, the answer key,
    // the exercise - has to talk about the nodes that ended up on the canvas,
    // and their ids were minted during the replay. Handing the map in rather
    // than returning it lets the caller keep it across a retry.
    const canvas = fakeCanvas();
    const validator = fakeValidator(CLEAN, CLEAN);
    const bindings = new Map<string, string>();

    await replayLesson(twoStepLesson(), {
      graph: canvas.port, validate: validator.port, bindings,
    });

    expect(bindings.get('start')).toBe('real-1');
    expect(bindings.get('dataset')).toBe('real-2');
  });

  it('keeps working when the caller does not want the map', async () => {
    const canvas = fakeCanvas();
    const validator = fakeValidator(CLEAN, CLEAN);

    const report = await replayLesson(twoStepLesson(), {
      graph: canvas.port, validate: validator.port,
    });

    expect(report.every((s) => s.outcome === 'ok')).toBe(true);
  });
});

function fakeRunner(...outcomes: Partial<RunOutcome>[]) {
  const submitted: SerializedGraph[] = [];
  const queue = [...outcomes];
  const port: RunPort = {
    run: async (graph) => {
      submitted.push(graph);
      const o = queue.shift() ?? {};
      return {
        runId: 'run-1', status: 'succeeded', durationMs: 1200,
        finalMetrics: { train_loss: 0.95 }, ...o,
      } as RunOutcome;
    },
    cancel: async () => {},
  };
  return { port, submitted };
}

function milestoneLesson(metrics?: { name: string; min?: number; max?: number }[]): ReplayStep[] {
  const steps = twoStepLesson();
  steps[1]!.checkpoint = {
    kind: 'run',
    options: { device: 'cpu', seed: 7 },
    timeoutMs: 60_000,
  };
  if (metrics) steps[1]!.expected = { canvas: '', metrics };
  return steps;
}

describe('milestone runs', () => {
  it('submits the graph as it stands at that step, and records the result', async () => {
    const canvas = fakeCanvas();
    const validator = fakeValidator(CLEAN, CLEAN);
    const runner = fakeRunner();

    const report = await replayLesson(milestoneLesson(), {
      graph: canvas.port, validate: validator.port, run: runner.port,
    });

    expect(runner.submitted).toHaveLength(1);
    expect(runner.submitted[0]!.nodes).toHaveLength(2);
    expect(report[1]!.run).toMatchObject({
      runId: 'run-1', status: 'succeeded', finalMetrics: { train_loss: 0.95 },
    });
    expect(report[1]!.outcome).toBe('ok');
  });

  it('validates before running, because a graph that will not validate cannot run', async () => {
    const canvas = fakeCanvas();
    const validator = fakeValidator(CLEAN, { valid: false, errors: ['no entry points'] });
    const runner = fakeRunner();

    const report = await replayLesson(milestoneLesson(), {
      graph: canvas.port, validate: validator.port, run: runner.port,
    });

    expect(runner.submitted).toHaveLength(0);
    expect(report[1]!.outcome).toBe('hard-fail');
  });

  it('treats a failed run as a hard failure of the lesson', async () => {
    // A milestone is the lesson's claim that a student can press Run here and
    // see it work. Shipping one that does not is worse than shipping no lesson.
    const canvas = fakeCanvas();
    const validator = fakeValidator(CLEAN, CLEAN);
    const runner = fakeRunner({ status: 'failed', error: 'Conv2d: expected 4D input' });

    const report = await replayLesson(milestoneLesson(), {
      graph: canvas.port, validate: validator.port, run: runner.port,
    });

    expect(report[1]!.outcome).toBe('hard-fail');
    expect(report[1]!.run!.status).toBe('failed');
  });

  it('records a metric expectation that did not hold, without failing the step', async () => {
    // The graph ran, so the lesson is buildable; the number being off is
    // something a teacher needs told, not a reason to throw the lesson away.
    const canvas = fakeCanvas();
    const validator = fakeValidator(CLEAN, CLEAN);
    const runner = fakeRunner({ finalMetrics: { train_loss: 2.4 } });

    const report = await replayLesson(milestoneLesson([{ name: 'train_loss', max: 2.0 }]), {
      graph: canvas.port, validate: validator.port, run: runner.port,
    });

    expect(report[1]!.outcome).toBe('soft-fail');
    expect(report[1]!.run!.unmet[0]).toContain('train_loss');
  });

  it('reports a metric the run never produced', async () => {
    const canvas = fakeCanvas();
    const validator = fakeValidator(CLEAN, CLEAN);
    const runner = fakeRunner({ finalMetrics: {} });

    const report = await replayLesson(milestoneLesson([{ name: 'accuracy', min: 0.9 }]), {
      graph: canvas.port, validate: validator.port, run: runner.port,
    });

    expect(report[1]!.run!.unmet[0]).toContain('accuracy');
  });

  it('holds its expectations satisfied when the numbers are in range', async () => {
    const canvas = fakeCanvas();
    const validator = fakeValidator(CLEAN, CLEAN);
    const runner = fakeRunner({ finalMetrics: { train_loss: 0.95 } });

    const report = await replayLesson(milestoneLesson([{ name: 'train_loss', max: 2.0 }]), {
      graph: canvas.port, validate: validator.port, run: runner.port,
    });

    expect(report[1]!.run!.unmet).toEqual([]);
    expect(report[1]!.outcome).toBe('ok');
  });

  it('falls back to checking the graph when no runner was supplied', async () => {
    // The screenshot pass replays the same lesson without wanting to spend
    // minutes retraining it.
    const canvas = fakeCanvas();
    const validator = fakeValidator(CLEAN, CLEAN);

    const report = await replayLesson(milestoneLesson(), {
      graph: canvas.port, validate: validator.port,
    });

    expect(report[1]!.outcome).toBe('ok');
    expect(report[1]!.run).toBeUndefined();
    expect(report[1]!.validate).toEqual(CLEAN);
  });
});

