import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  produceLesson,
  WATCH_PACE_MS,
  type Produced,
  type ProduceHandlers,
  type ProduceInput,
  type ProducePorts,
  type StepState,
} from './produceLesson';
import graphJson from '../fixtures/mnist-cnn.graph.json';
import partitionJson from '../fixtures/mnist-cnn.partition.json';
import type { LessonPlanDraft } from '../core/lesson/types';
import type { CapturePort, Hidden, StepImage } from '../host/capture';
import type {
  GraphPort,
  RunOutcome,
  RunPort,
  ValidatePort,
  ValidationResult,
} from '../host/ports';
import type {
  ApplyResult,
  CodefyUIPluginAPI,
  GraphOp,
  SerializedGraph,
} from '../sdk/types';

const GRAPH = graphJson as unknown as SerializedGraph;
const DRAFT = partitionJson as unknown as LessonPlanDraft;
const AT = new Date('2026-08-21T13:50:32Z');

const CLEAN: ValidationResult = { valid: true, errors: [] };
const BROKEN: ValidationResult = { valid: false, errors: ['Graph has no entry points.'] };

/**
 * A fake canvas that behaves the way the host's reducer does in the two ways
 * that matter here: it mints a fresh id per added node, and it exposes those
 * ids ONLY through the per-call `refs` table.
 *
 * Copied from `pipeline/replayPhase.test.ts` rather than reinvented, because
 * the replay phase runs underneath everything this module does and a canvas
 * that scoped refs differently would let a real bug pass here while failing
 * there. `initial` is the one addition: this module has to decide whether
 * there is anything on the canvas worth backing up, so a test needs to be able
 * to put something there.
 */
function fakeCanvas(
  options: { initial?: SerializedGraph['nodes']; overrides?: Partial<GraphPort> } = {},
) {
  let counter = 0;
  const nodes: SerializedGraph['nodes'] = [...(options.initial ?? [])];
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
        nodes.push({
          id,
          type: op.node_type,
          position: op.position ?? { x: 0, y: 0 },
          data: { params: { ...(op.params ?? {}) } },
        });
        if (op.ref) refs[op.ref] = id;
        return { index, ok: true, node_id: id };
      }
      if (op.op === 'connect') {
        // The host resolves a ref declared EARLIER IN THE SAME CALL before
        // falling back to treating the string as a literal node id, and
        // rewriteOps relies on that, so a fake that skipped this step would
        // fail every multi-op step for a reason the editor never has.
        const known = new Set(nodes.map((n) => n.id));
        const resolve = (r: string) => refs[r] ?? r;
        const source = resolve(op.source);
        const target = resolve(op.target);
        if (!known.has(source) || !known.has(target)) {
          return { index, ok: false, error: `connect: unknown node '${op.source}' or '${op.target}'` };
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
    ...options.overrides,
  };
  return { port, apply, batches, nodes, edges };
}

function fakeValidator(...verdicts: ValidationResult[]) {
  const calls: SerializedGraph[] = [];
  const queue = [...verdicts];
  const port: ValidatePort = {
    validate: async (graph) => {
      calls.push(graph);
      return queue.shift() ?? CLEAN;
    },
  };
  return { port, calls };
}

function fakeRunner(...outcomes: Partial<RunOutcome>[]) {
  const submitted: SerializedGraph[] = [];
  const queue = [...outcomes];
  const port: RunPort = {
    run: async (graph) => {
      submitted.push(graph);
      const o = queue.shift() ?? {};
      return {
        runId: `run-${submitted.length}`, status: 'succeeded', durationMs: 1200,
        // In range for the fixture's expectations unless a test says otherwise.
        finalMetrics: { train_loss: 0.4 }, ...o,
      } as RunOutcome;
    },
    cancel: async () => {},
  };
  return { port, submitted };
}

/** One distinguishable PNG-shaped payload per step, so a mix-up is visible. */
function fakeImageFor(n: number): StepImage {
  return { bytes: new Uint8Array([0x89, 0x50, 0x4e, 0x47, n]), width: 800, height: 400 };
}

function fakeCamera(overrides: Partial<CapturePort> = {}) {
  const prepared: number[] = [];
  const shots: Hidden[] = [];
  const state = { released: 0 };
  const port: CapturePort = {
    prepare: async (expected) => { prepared.push(expected); },
    capture: async (hidden) => { shots.push(hidden); return fakeImageFor(shots.length); },
    release: () => { state.released += 1; },
    ...overrides,
  };
  return { port, prepared, shots, state };
}

function fakeApi() {
  const toast = vi.fn();
  const saves: SerializedGraph[] = [];
  let save: () => Response = () => new Response('{}', { status: 200 });
  const api = {
    ui: { toast },
    http: {
      fetch: async (_url: string, init?: RequestInit) => {
        saves.push(JSON.parse(String(init?.body)) as SerializedGraph);
        return save();
      },
    },
  } as unknown as CodefyUIPluginAPI;
  return { api, toast, saves, refuseToSave: (r: () => Response) => { save = r; } };
}

/** Everything the module reports, in the order it reported it. */
function recorder() {
  const notes: string[] = [];
  const states: string[] = [];
  const shots = new Map<string, string>();
  const handlers: ProduceHandlers = {
    onNote: (text) => { notes.push(text); },
    onStepState: (stepId, state: StepState) => { states.push(`${stepId}:${state}`); },
    onShots: (urls) => { for (const [id, url] of urls) shots.set(id, url); },
    // Deliberately unlike the real strings: this module is supposed to
    // contribute no user-facing text of its own, so a hard-coded sentence
    // leaking out of it would show up here as an unrecognised note.
    say: {
      blocked: 'BLOCKED',
      backupFailed: (error) => `BACKUP-FAILED ${error}`,
      backedUp: (name) => `BACKED-UP ${name}`,
      compileFailed: (first) => `COMPILE-FAILED ${first}`,
      replayFinished: (ok, total) => `REPLAYED ${ok}/${total}`,
      shotTaking: (n, total) => `SHOT ${n}/${total}`,
      shotDone: (n) => `SHOTS ${n}`,
      shotFailed: (error) => `SHOTS-FAILED ${error}`,
      exportBuilding: 'PACKAGING',
      exportReady: (n) => `READY ${n}`,
      exportFailed: (error) => `EXPORT-FAILED ${error}`,
    },
  };
  return { handlers, notes, states, shots };
}

function input(over: Partial<ProduceInput> = {}): ProduceInput {
  return {
    problem: '用 MNIST 訓練一個小型卷積網路',
    locale: 'zh-TW',
    graph: GRAPH,
    draft: DRAFT,
    provenance: { provider: 'openai-codex', model: 'gpt-5.6-sol', toolRounds: 4, repairs: 0 },
    ...over,
  };
}

/**
 * Run a production and let its pauses elapse without waiting for them.
 *
 * The replay is paced at WATCH_PACE_MS so a person can watch the graph grow,
 * which across the fixture's six steps is four and a half real seconds per
 * test. The clock is faked rather than the pace shortened, because the pacing
 * is this module's own decision and a test that reached in to change it would
 * stop testing the module that ships.
 */
async function produce(
  api: CodefyUIPluginAPI,
  ports: ProducePorts,
  produceInput: ProduceInput,
  handlers: ProduceHandlers,
): Promise<Produced> {
  const finished = produceLesson(api, ports, produceInput, handlers);
  await vi.advanceTimersByTimeAsync(WATCH_PACE_MS * 20);
  return finished;
}

/**
 * The paths inside a finished archive, read back from its local file headers.
 *
 * zip.ts stores every entry uncompressed with both sizes in the header and no
 * data descriptor, so walking the entries is arithmetic rather than a search.
 * Reading the real bytes matters here: the question these tests ask is what a
 * teacher finds after extracting the file, not what the code meant to put in.
 */
function pathsIn(bytes: Uint8Array): string[] {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const decoder = new TextDecoder();
  const paths: string[] = [];
  let at = 0;
  while (at + 30 <= bytes.length && view.getUint32(at, true) === 0x04034b50) {
    const size = view.getUint32(at + 18, true);
    const nameLength = view.getUint16(at + 26, true);
    const extraLength = view.getUint16(at + 28, true);
    paths.push(decoder.decode(bytes.subarray(at + 30, at + 30 + nameLength)));
    at += 30 + nameLength + extraLength + size;
  }
  return paths;
}

/** A graph the plugin did not build, sitting on the canvas when it starts. */
const TEACHERS_WORK: SerializedGraph['nodes'] = [
  { id: 'theirs-1', type: 'Start', position: { x: -400, y: -400 }, data: { params: {} } },
];

const realCreateObjectURL = URL.createObjectURL;
const realRevokeObjectURL = URL.revokeObjectURL;

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(AT);
  // jsdom implements neither, and this module hands the panel one object URL
  // per screenshot so the thumbnails can be opened.
  let issued = 0;
  URL.createObjectURL = vi.fn(() => `blob:fake/${++issued}`);
  URL.revokeObjectURL = vi.fn();
});

afterEach(() => {
  vi.useRealTimers();
  URL.createObjectURL = realCreateObjectURL;
  URL.revokeObjectURL = realRevokeObjectURL;
});

describe('producing a lesson', () => {
  it('stops before touching the canvas when the grouping fails its checks', async () => {
    // Half a lesson is worse than none because it looks finished, and the
    // caller's answer to a failed check is a repair turn - which it cannot
    // take if the canvas has already been emptied to make room for the lesson
    // that is not going to be built.
    const canvas = fakeCanvas();
    const { api, toast } = fakeApi();
    const { handlers } = recorder();

    const produced = await produce(
      api,
      { graph: canvas.port, validate: fakeValidator().port, run: fakeRunner().port, capture: fakeCamera().port },
      // Two steps' worth of a six-step graph: the checker reports the nodes
      // nobody accounted for.
      input({ draft: { ...DRAFT, steps: DRAFT.steps.slice(0, 2) } }),
      handlers,
    );

    expect(produced.stoppedBecause).toBe('checks');
    expect(produced.compiled.issues.length).toBeGreaterThan(0);
    expect(produced.lesson).toBeUndefined();
    expect(produced.archive).toBeUndefined();
    expect(canvas.apply).not.toHaveBeenCalled();
    expect(toast).toHaveBeenCalledWith(expect.stringContaining('COMPILE-FAILED'), 'error');
  });

  it('refuses while a block is open, and writes nothing', async () => {
    // Reads answer with the whole graph and writes land in whatever canvas is
    // open, so building here would bury the lesson inside somebody's block and
    // empty that block to do it.
    const canvas = fakeCanvas({
      overrides: { location: () => ({ atTopLevel: false, path: ['Encoder'] }) },
    });
    const { api, toast } = fakeApi();
    const { handlers } = recorder();

    const produced = await produce(
      api,
      { graph: canvas.port, validate: fakeValidator().port, run: fakeRunner().port, capture: fakeCamera().port },
      input(),
      handlers,
    );

    expect(produced.stoppedBecause).toBe('block-open');
    expect(canvas.apply).not.toHaveBeenCalled();
    expect(toast).toHaveBeenCalledWith('BLOCKED', 'warning');
  });

  it('does not back the canvas up again when the caller already handed it over', async () => {
    // The generator clears the canvas BEFORE the build phase, or the model
    // wires its nodes in among the teacher's. By the time the lesson is
    // produced the only thing on the canvas is the graph that was just
    // generated, so a second backup would leave a copy of it in the graph list
    // for the user to wade past next time they open File > Load.
    const canvas = fakeCanvas({ initial: TEACHERS_WORK });
    const { api, saves } = fakeApi();
    const { handlers } = recorder();

    const produced = await produce(
      api,
      { graph: canvas.port, validate: fakeValidator().port, run: fakeRunner().port, capture: fakeCamera().port },
      input({ alreadyPrepared: true }),
      handlers,
    );

    expect(saves).toEqual([]);
    expect(produced.archive).toBeDefined();
  });

  it('stops before the canvas is cleared when the backup failed', async () => {
    // The other half of the same decision: when the caller has NOT already
    // taken the canvas over, a generation that proceeds past a failed backup
    // destroys work with nothing to restore it from. The operation vocabulary
    // cannot recreate a note, a block or a renamed node, so only a file the
    // editor can re-open can.
    const canvas = fakeCanvas({ initial: TEACHERS_WORK });
    const { api, toast, saves, refuseToSave } = fakeApi();
    refuseToSave(() => new Response('{"detail":"read-only"}', { status: 500 }));
    const { handlers } = recorder();

    const produced = await produce(
      api,
      { graph: canvas.port, validate: fakeValidator().port, run: fakeRunner().port, capture: fakeCamera().port },
      input(),
      handlers,
    );

    expect(produced.stoppedBecause).toBe('backup');
    expect(saves).toHaveLength(1);
    expect(canvas.apply).not.toHaveBeenCalled();
    expect(canvas.nodes).toEqual(TEACHERS_WORK);
    expect(toast).toHaveBeenCalledWith(expect.stringContaining('BACKUP-FAILED'), 'error');
  });

  it('says where a backed-up canvas went before it builds over it', async () => {
    // The name is the whole value of the backup. The user is about to watch
    // their graph be replaced by somebody else's lesson, and what makes that
    // recoverable is knowing what to type into File > Load - a plugin that
    // saved silently would be no more comfort than one that did not save.
    const canvas = fakeCanvas({ initial: TEACHERS_WORK });
    const { api, toast, saves } = fakeApi();
    const { handlers } = recorder();

    const produced = await produce(
      api,
      { graph: canvas.port, validate: fakeValidator().port, run: fakeRunner().port, capture: fakeCamera().port },
      input(),
      handlers,
    );

    expect(saves).toHaveLength(1);
    expect(toast).toHaveBeenCalledWith(
      `BACKED-UP ${saves[0]!.name as string}`,
      'info',
    );
    expect(saves[0]!.name).toMatch(/^__selflearn_backup_/);
    expect(produced.archive).toBeDefined();
  });

  it('takes no screenshots of a lesson that did not finish building', async () => {
    // A picture of a half-applied canvas is worse than no picture: it looks
    // finished, and a teacher who hands it out has published a graph that
    // stops at step four with nothing saying so.
    const canvas = fakeCanvas();
    const camera = fakeCamera();
    const { api } = fakeApi();
    const { handlers, notes, states } = recorder();

    const produced = await produce(
      api,
      {
        graph: canvas.port,
        validate: fakeValidator(CLEAN, CLEAN, CLEAN, BROKEN).port,
        run: fakeRunner().port,
        capture: camera.port,
      },
      input(),
      handlers,
    );

    expect(produced.stoppedBecause).toBe('replay');
    expect(camera.prepared).toEqual([]);
    expect(camera.shots).toEqual([]);
    expect(produced.archive).toBeUndefined();
    expect(states).toContain('step-04-objective:failed');
    expect(notes).toContain('REPLAYED 3/6');
  });

  it('photographs and packages a lesson whose milestone missed its number', async () => {
    // A metric out of range is a number worth telling the teacher about, not a
    // reason to throw away a graph that demonstrably ran: the lesson still
    // builds, the milestone still executes, and the note in the report is what
    // the teacher acts on.
    const canvas = fakeCanvas();
    const camera = fakeCamera();
    const { api } = fakeApi();
    const { handlers } = recorder();

    const produced = await produce(
      api,
      {
        graph: canvas.port,
        validate: fakeValidator().port,
        // The fixture's first milestone claims train_loss lands under 2.0.
        run: fakeRunner({ finalMetrics: { train_loss: 9.9 } }).port,
        capture: camera.port,
      },
      input(),
      handlers,
    );

    expect(produced.stoppedBecause).toBeUndefined();
    expect(produced.lesson!.steps[4]!.verification!.outcome).toBe('soft-fail');
    expect(produced.lesson!.steps[4]!.verification!.run!.unmet[0]).toContain('train_loss');
    expect(produced.lesson!.steps[5]!.verification!.outcome).toBe('ok');
    expect(camera.shots).toHaveLength(6);
    expect(produced.archive).toBeDefined();
  });

  it('cuts the exercise out of the graph its refs were planned against', async () => {
    // The replay mints a brand-new id for every node it adds, so the canvas a
    // lesson is photographed from shares no node id with the graph the lesson
    // was compiled from - the fixture calls its nodes `dataloader` and `viz`,
    // the canvas calls them whatever the editor minted this time. The exercise
    // is cut by ref, and those refs were planned against the compiled graph, so
    // handing the packager the canvas's graph instead resolves every hole to an
    // id that is not in it and the whole production ends in "could not package
    // the lesson" - after the replay has run, the milestones have executed and
    // the screenshots have been taken.
    const canvas = fakeCanvas();
    const { api } = fakeApi();
    const { handlers } = recorder();

    const produced = await produce(
      api,
      { graph: canvas.port, validate: fakeValidator().port, run: fakeRunner().port, capture: fakeCamera().port },
      input(),
      handlers,
    );

    expect(produced.stoppedBecause).toBeUndefined();
    expect(produced.lesson!.exercise.removed.map((r) => r.ref)).toEqual(['dataloader', 'optimizer']);
    expect(produced.lesson!.exercise.starterGraph.nodes).toHaveLength(GRAPH.nodes.length - 2);
    expect(produced.lesson!.exercise.answerGraph.nodes).toHaveLength(GRAPH.nodes.length);
    // The premise, asserted rather than assumed: these two id sets really are
    // disjoint, so the test above is not passing by coincidence.
    const onCanvas = new Set(canvas.nodes.map((n) => n.id));
    expect(produced.lesson!.finalGraph.nodes.every((n) => !onCanvas.has(n.id))).toBe(true);
  });

  it('files each screenshot under the asset path the lesson chose, not its step id', async () => {
    // The Markdown links to `images/step-01.png` and the archive lays the files
    // out under the same names, so an archive keyed by step id would extract to
    // a folder of pictures that no page in the lesson points at - or, since a
    // missing asset is skipped rather than written empty, to no pictures at all.
    const canvas = fakeCanvas();
    const { api } = fakeApi();
    const { handlers } = recorder();

    const produced = await produce(
      api,
      { graph: canvas.port, validate: fakeValidator().port, run: fakeRunner().port, capture: fakeCamera().port },
      input(),
      handlers,
    );

    const paths = pathsIn(produced.archive!.bytes);
    expect(produced.lesson!.steps[0]!.screenshot!.asset).toBe('images/step-01.png');
    expect(paths).toEqual(expect.arrayContaining([
      'images/step-01.png', 'images/step-02.png', 'images/step-03.png',
      'images/step-04.png', 'images/step-05.png', 'images/step-06.png',
    ]));
    expect(paths.some((p) => p.includes('step-01-data'))).toBe(false);
  });

  it('takes the mask off a canvas whose screenshots failed', async () => {
    // The mask hides the nodes a step has not introduced yet. Left on the live
    // canvas after a failure it hides the user's own graph, which reads as the
    // plugin having deleted their work rather than as a picture not taken.
    const canvas = fakeCanvas();
    const camera = fakeCamera({
      capture: async () => { throw new Error('the canvas produced no image'); },
    });
    const { api, toast } = fakeApi();
    const { handlers } = recorder();

    const produced = await produce(
      api,
      { graph: canvas.port, validate: fakeValidator().port, run: fakeRunner().port, capture: camera.port },
      input(),
      handlers,
    );

    expect(produced.stoppedBecause).toBe('screenshots');
    expect(produced.archive).toBeUndefined();
    expect(camera.state.released).toBeGreaterThan(0);
    expect(toast).toHaveBeenCalledWith(
      expect.stringContaining('SHOTS-FAILED the canvas produced no image'),
      'error',
    );
  });

  it('takes the mask off even when the canvas never came into view', async () => {
    // The capture phase releases the mask in its own `finally`, but that
    // `finally` starts AFTER prepare() has returned - so when the canvas
    // cannot be fitted into view at all, this module's release is the only one
    // that runs. Without it a run that failed on the very first thing it did
    // would be the one that left a stylesheet hiding the user's nodes.
    const canvas = fakeCanvas();
    const camera = fakeCamera({
      prepare: async () => { throw new Error('could not get all 8 nodes on screen'); },
    });
    const { api, toast } = fakeApi();
    const { handlers } = recorder();

    const produced = await produce(
      api,
      { graph: canvas.port, validate: fakeValidator().port, run: fakeRunner().port, capture: camera.port },
      input(),
      handlers,
    );

    expect(produced.stoppedBecause).toBe('screenshots');
    expect(camera.state.released).toBe(1);
    expect(toast).toHaveBeenCalledWith(
      expect.stringContaining('SHOTS-FAILED could not get all 8 nodes on screen'),
      'error',
    );
  });

  it('names the archive after the lesson and counts every file in it', async () => {
    // The count is what the panel tells the teacher they are about to
    // download, so it has to be the number of files the zip really holds
    // rather than an estimate that drifts as the archive gains a file.
    const canvas = fakeCanvas();
    const { api } = fakeApi();
    const { handlers, notes } = recorder();

    const produced = await produce(
      api,
      { graph: canvas.port, validate: fakeValidator().port, run: fakeRunner().port, capture: fakeCamera().port },
      input(),
      handlers,
    );

    expect(produced.archive!.name).toBe('lesson-mnist-20260821-20260821.zip');
    expect(produced.archive!.fileCount).toBe(14);
    expect(pathsIn(produced.archive!.bytes)).toHaveLength(14);
    expect(notes).toContain('READY 14');
  });
});
