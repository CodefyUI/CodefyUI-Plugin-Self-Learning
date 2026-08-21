import { describe, expect, it, vi } from 'vitest';
import { createRunPort } from './hostRun';
import type { CodefyUIPluginAPI, SerializedGraph } from '../sdk/types';
import type { RunOptions } from '../core/lesson/types';

const GRAPH: SerializedGraph = { nodes: [], edges: [] };
const OPTIONS: RunOptions = { device: 'cpu' };
const RUN_ID = 'run-7';

/**
 * A stand-in for the one API member this port touches. Faking the whole
 * `CodefyUIPluginAPI` would mostly be noise; the cast keeps the test honest
 * about how little of it the port is allowed to reach for.
 */
function fakeApi(handler: (url: string, init?: RequestInit) => Response) {
  const calls: { url: string; init?: RequestInit }[] = [];
  const api = {
    http: {
      fetch: async (url: string, init?: RequestInit) => {
        calls.push({ url, init });
        return handler(url, init);
      },
    },
  } as unknown as CodefyUIPluginAPI;
  return { api, calls };
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });

/** One published event, minus the fields this port has no use for. */
type Event = Record<string, unknown>;

const started = (cursor: number): Event => ({
  type: 'run_started',
  run_id: RUN_ID,
  cursor,
  seq: cursor,
});
const nodeStatus = (cursor: number, node_id: string, status: string): Event => ({
  type: 'node_status',
  run_id: RUN_ID,
  cursor,
  seq: cursor,
  node_id,
  status,
});
const metric = (
  cursor: number,
  points: { node_id: string; name: string; step: number; value: number | null }[],
): Event => ({ type: 'metric', run_id: RUN_ID, cursor, seq: cursor, points });
const finished = (cursor: number, status: string, error?: string): Event => ({
  type: 'run_finished',
  run_id: RUN_ID,
  cursor,
  seq: cursor,
  status,
  error: error ?? null,
});

interface Script {
  /** Overrides the submit response; the default accepts the run. */
  submit?: () => Response;
  /** One page per events poll, in order. Polls past the end see an empty tail. */
  pages?: Event[][];
  /** What `GET /api/runs/{id}` answers, given how many event polls it has served. */
  record?: (pollsServed: number) => Record<string, unknown>;
  /** Fires on each events poll, before the page is served. */
  onPoll?: (poll: number) => void;
}

const RUNNING = { status: 'running', error: null, final_metrics: {} };

/**
 * The four run endpoints, scripted.
 *
 * A run is followed over many round trips, so a single-response fake like the
 * validate port's would not exercise anything this port actually does — the
 * cursor walk, the record poll and the summary read all live between requests.
 */
function fakeServer(script: Script = {}) {
  const pages = script.pages ?? [];
  const eventUrls: string[] = [];
  const cancels: string[] = [];
  let polls = 0;

  const { api, calls } = fakeApi((url, init) => {
    if (url === '/api/runs' && init?.method === 'POST') {
      return script.submit?.() ?? json({ run_id: RUN_ID, status: 'running' });
    }
    if (url.endsWith('/cancel')) {
      cancels.push(url);
      return json({ run_id: RUN_ID, status: 'cancelled' });
    }
    if (url.includes('/events')) {
      eventUrls.push(url);
      script.onPoll?.(polls);
      const page = pages[polls] ?? [];
      polls += 1;
      return json({ run_id: RUN_ID, events: page });
    }
    return json(script.record?.(polls) ?? RUNNING);
  });

  return { api, calls, eventUrls, cancels };
}

/** Moves only when the port sleeps, so no test ever waits on real time. */
function fakeClock() {
  let t = 0;
  return {
    now: () => t,
    sleep: async (ms: number) => {
      t += ms;
      // Yield a real macrotask, not just a microtask. A port that failed to
      // terminate would otherwise spin the promise queue forever and starve
      // vitest's own timeout, turning a failing test into a hung run.
      await new Promise((resolve) => setTimeout(resolve, 0));
    },
  };
}

const POLL_MS = 250;

describe('run port', () => {
  it('resolves failed when the submit is rejected, naming the HTTP status', async () => {
    // The server rejects an unknown option key, an unknown device and an
    // oversized name with a 400. None of those is an exception as far as a
    // lesson is concerned: the milestone did not verify, the report says why,
    // and generation carries on.
    const { api } = fakeApi(() =>
      json({ detail: "unknown option(s) ['epochs']" }, 400),
    );

    const outcome = await createRunPort(api).run(GRAPH, OPTIONS, { timeoutMs: 1000 });

    expect(outcome.status).toBe('failed');
    expect(outcome.error).toContain('400');
    expect(outcome.error).toContain('epochs');
    expect(outcome.finalMetrics).toEqual({});
  });

  it('follows the run to succeeded and takes its metrics from the run record', async () => {
    const clock = fakeClock();
    const { api } = fakeServer({
      pages: [[started(1)], [finished(2, 'succeeded')]],
      // Still running while the first page is all we have seen; the summary
      // only becomes true once the run is over.
      record: (polls) =>
        polls < 2
          ? RUNNING
          : { status: 'succeeded', error: null, final_metrics: { train_loss: 0.31 } },
    });

    const port = createRunPort(api, { ...clock, pollIntervalMs: POLL_MS });
    const outcome = await port.run(GRAPH, OPTIONS, { timeoutMs: 60_000 });

    expect(outcome.runId).toBe(RUN_ID);
    expect(outcome.status).toBe('succeeded');
    expect(outcome.finalMetrics).toEqual({ train_loss: 0.31 });
    // One pause between the two polls, and nothing else: the port times the
    // whole call off the injected clock rather than the wall.
    expect(outcome.durationMs).toBe(POLL_MS);
  });

  it('submits the graph inline, carrying only the option keys that are set', async () => {
    const milestone: SerializedGraph = {
      nodes: [{ id: 'n1', type: 'Start', position: { x: 0, y: 0 }, data: { params: {} } }],
      edges: [],
    };
    const clock = fakeClock();
    const { api, calls } = fakeServer({ pages: [[finished(1, 'succeeded')]] });

    await createRunPort(api, { ...clock, pollIntervalMs: POLL_MS }).run(
      milestone,
      { device: 'cuda:0', seed: null, deterministic: true, verbose: undefined },
      { timeoutMs: 60_000 },
    );

    const submit = calls[0]!;
    expect(submit.url).toBe('/api/runs');
    expect(submit.init?.method).toBe('POST');

    const body = JSON.parse(String(submit.init?.body)) as Record<string, unknown>;
    // Inline, not a reference: a milestone is never saved, named or put on the
    // canvas, which is what keeps verification off the user's editor.
    expect(body.graph).toEqual(milestone);
    // An unknown or unset key is a 400 from the server, not something it
    // ignores, so an absent seed is absent rather than sent as null.
    expect(body.options).toEqual({ device: 'cuda:0', deterministic: true });
    expect(typeof body.name).toBe('string');
    expect(String(body.name).length).toBeGreaterThan(0);
    // The server caps a run name at 64 characters and 400s a longer one.
    expect(String(body.name).length).toBeLessThanOrEqual(64);
  });

  it('resolves failed and carries the server error text verbatim', async () => {
    // This string is the entire value of a failed milestone: it is what the
    // repair turn reads and what the lesson report prints. Rewording it here
    // would destroy exactly the detail that makes it useful.
    const error =
      'node conv1 (Conv2d): expected input[64, 3, 28, 28] to have 1 channels, but got 3';
    const clock = fakeClock();
    const { api } = fakeServer({
      pages: [[started(1), finished(2, 'failed', error)]],
      record: () => ({ status: 'failed', error: null, final_metrics: {} }),
    });

    const outcome = await createRunPort(api, { ...clock, pollIntervalMs: POLL_MS }).run(
      GRAPH,
      OPTIONS,
      { timeoutMs: 60_000 },
    );

    expect(outcome.status).toBe('failed');
    expect(outcome.error).toBe(error);
  });

  it('resumes each poll from the highest cursor seen, gaps and all', async () => {
    // The run log holds entries this stream does not publish, so the cursors
    // that do arrive have holes in them. Treating a jump as lost events - by
    // rewinding, or by refusing to move past it - would replay the whole run
    // on every poll.
    const clock = fakeClock();
    const { api, eventUrls } = fakeServer({
      pages: [
        [started(1), nodeStatus(4, 'n1', 'running')],
        [nodeStatus(9, 'n1', 'completed')],
        [finished(31, 'succeeded')],
      ],
    });

    await createRunPort(api, {
      ...clock,
      pollIntervalMs: POLL_MS,
      waitSeconds: 2,
    }).run(GRAPH, OPTIONS, { timeoutMs: 60_000 });

    expect(eventUrls).toEqual([
      `/api/runs/${RUN_ID}/events?cursor=0&wait=2`,
      `/api/runs/${RUN_ID}/events?cursor=4&wait=2`,
      `/api/runs/${RUN_ID}/events?cursor=9&wait=2`,
    ]);
  });

  it('reports node status and the latest value of every metric series', async () => {
    const clock = fakeClock();
    const { api } = fakeServer({
      pages: [
        [
          nodeStatus(1, 'train', 'running'),
          metric(2, [{ node_id: 'train', name: 'train_loss', step: 0, value: 2.3 }]),
        ],
        [
          metric(3, [
            { node_id: 'train', name: 'train_loss', step: 1, value: 0.94 },
            { node_id: 'train', name: 'train_acc', step: 1, value: 0.71 },
          ]),
        ],
        [nodeStatus(4, 'train', 'completed'), finished(5, 'succeeded')],
      ],
    });
    const onProgress = vi.fn();

    await createRunPort(api, { ...clock, pollIntervalMs: POLL_MS }).run(
      GRAPH,
      OPTIONS,
      { timeoutMs: 60_000, onProgress },
    );

    // One report per event that carries news, and none for the lifecycle
    // events: `run_finished` is the outcome, not progress towards it.
    expect(onProgress.mock.calls.map(([p]) => p)).toEqual([
      { nodeId: 'train', status: 'running', metrics: {} },
      { metrics: { train_loss: 2.3 } },
      { metrics: { train_loss: 0.94, train_acc: 0.71 } },
      { nodeId: 'train', status: 'completed', metrics: { train_loss: 0.94, train_acc: 0.71 } },
    ]);

    // A fresh object each time. Handing the caller the port's own accumulator
    // would give a React consumer a value that is `===` its previous state on
    // every report, so the panel would never redraw.
    const [, second, third] = onProgress.mock.calls.map(([p]) => p.metrics);
    expect(second).not.toBe(third);
  });

  it('treats a null metric value as a gap in the series, never as zero', async () => {
    // The server writes null for a non-finite number, which in practice means
    // a diverged loss. Recording it as 0 would draw the single most misleading
    // chart this product can draw: training that blew up, rendered as
    // training that reached zero loss.
    const clock = fakeClock();
    const { api } = fakeServer({
      pages: [
        [
          metric(1, [
            { node_id: 'train', name: 'train_loss', step: 0, value: 0.94 },
            { node_id: 'train', name: 'val_loss', step: 0, value: null },
          ]),
        ],
        [metric(2, [{ node_id: 'train', name: 'train_loss', step: 1, value: null }])],
        [finished(3, 'succeeded')],
      ],
    });
    const onProgress = vi.fn();

    await createRunPort(api, { ...clock, pollIntervalMs: POLL_MS }).run(
      GRAPH,
      OPTIONS,
      { timeoutMs: 60_000, onProgress },
    );

    const snapshots = onProgress.mock.calls.map(([p]) => p.metrics);
    // A series whose only point is null never appears at all.
    expect(snapshots[0]).toEqual({ train_loss: 0.94 });
    // A null after a real value leaves the real value standing: the point is
    // missing, the series is not.
    expect(snapshots[1]).toEqual({ train_loss: 0.94 });
  });

  it('notices a run that finished without the stream ever saying so', async () => {
    // A fast run beats the first long poll: an eight-node MNIST graph
    // finishes in about two seconds, and the events loop can miss
    // `run_finished` entirely. Following only the stream would hang here
    // until the timeout and report a run that actually succeeded as one that
    // never ended.
    const clock = fakeClock();
    const { api, eventUrls } = fakeServer({
      pages: [[started(1)]],
      record: (polls) =>
        polls < 2
          ? RUNNING
          : { status: 'succeeded', error: null, final_metrics: { train_loss: 0.08 } },
    });

    const outcome = await createRunPort(api, { ...clock, pollIntervalMs: POLL_MS }).run(
      GRAPH,
      OPTIONS,
      { timeoutMs: 60_000 },
    );

    expect(outcome.status).toBe('succeeded');
    // Read off the record rather than added up from the metric events, which
    // is what makes this work at all: the events were never seen.
    expect(outcome.finalMetrics).toEqual({ train_loss: 0.08 });
    expect(eventUrls).toHaveLength(2);
  });

  it('takes the error off the record when the stream never delivered one', async () => {
    const clock = fakeClock();
    const { api } = fakeServer({
      pages: [],
      record: () => ({
        status: 'failed',
        error: 'CUDA out of memory. Tried to allocate 2.00 GiB',
        final_metrics: {},
      }),
    });

    const outcome = await createRunPort(api, { ...clock, pollIntervalMs: POLL_MS }).run(
      GRAPH,
      OPTIONS,
      { timeoutMs: 60_000 },
    );

    expect(outcome.status).toBe('failed');
    expect(outcome.error).toContain('CUDA out of memory');
  });

  it('cancels the run when the deadline passes, and resolves timeout', async () => {
    // Giving up without cancelling would leave the run holding the user's GPU
    // for as long as it likes, with nothing left watching it - and the next
    // milestone would then queue behind a run nobody wants the results of.
    const clock = fakeClock();
    const { api, cancels, eventUrls } = fakeServer({ record: () => RUNNING });

    const outcome = await createRunPort(api, {
      ...clock,
      pollIntervalMs: 400,
      waitSeconds: 2,
    }).run(GRAPH, OPTIONS, { timeoutMs: 1000 });

    expect(outcome.status).toBe('timeout');
    expect(outcome.error).toContain('1000');
    expect(cancels).toEqual([`/api/runs/${RUN_ID}/cancel`]);
    expect(outcome.durationMs).toBe(1200);

    // The long poll never parks past the deadline it is waiting inside of.
    // Asking for the full two seconds with 200ms of budget left would hand the
    // run another 1.8 seconds of GPU after the plugin had already given up.
    expect(eventUrls).toEqual([
      `/api/runs/${RUN_ID}/events?cursor=0&wait=1`,
      `/api/runs/${RUN_ID}/events?cursor=0&wait=0.6`,
      `/api/runs/${RUN_ID}/events?cursor=0&wait=0.2`,
    ]);
  });

  it('cancels the run before it rejects on an aborted signal', async () => {
    // The one case this port is allowed to throw for. Abandoning the run
    // without stopping it would be the same GPU leak as an uncancelled
    // timeout, only with nothing left to report it either.
    const controller = new AbortController();
    const clock = fakeClock();
    const { api, cancels } = fakeServer({
      record: () => RUNNING,
      onPoll: (poll) => {
        if (poll === 0) controller.abort();
      },
    });

    const port = createRunPort(api, { ...clock, pollIntervalMs: POLL_MS });
    const failure = await port
      .run(GRAPH, OPTIONS, { timeoutMs: 60_000, signal: controller.signal })
      .then(() => 'resolved', (err: unknown) => err);

    expect(failure).not.toBe('resolved');
    expect(failure).toBe(controller.signal.reason);
    expect(cancels).toEqual([`/api/runs/${RUN_ID}/cancel`]);
  });

  it('never submits a run at all when the signal is already aborted', async () => {
    // Submitting and then immediately cancelling would still charge the queue
    // for a run nobody ever wanted, and on a busy device it would take a slot
    // from one somebody did.
    const controller = new AbortController();
    controller.abort();
    const { api, calls } = fakeServer();

    await expect(
      createRunPort(api).run(GRAPH, OPTIONS, {
        timeoutMs: 60_000,
        signal: controller.signal,
      }),
    ).rejects.toBeDefined();

    expect(calls).toEqual([]);
  });

  it('swallows a refused cancel, because cancelling a finished run is normal', async () => {
    // The deadline and the last epoch race every time, so a cancel arriving
    // just after the run ended is the ordinary case and the server answers
    // 409. There is nothing a caller could do about it either: the only
    // alternative to a cancel that did not land is a run that keeps going.
    const refused = fakeApi(() => json({ detail: "run 'run-7' is not active" }, 409));

    await expect(createRunPort(refused.api).cancel(RUN_ID)).resolves.toBeUndefined();

    expect(refused.calls).toHaveLength(1);
    expect(refused.calls[0]!.url).toBe(`/api/runs/${RUN_ID}/cancel`);
    expect(refused.calls[0]!.init?.method).toBe('POST');

    // Same answer when the request cannot be made at all - a stopped server,
    // or a session token that rotated when it restarted.
    const offline = fakeApi(() => {
      throw new TypeError('Failed to fetch');
    });

    await expect(createRunPort(offline.api).cancel(RUN_ID)).resolves.toBeUndefined();
  });

  it('resolves failed rather than throwing when the submit is not JSON', async () => {
    // A proxy's error page, served with a 200. Whatever it is, it is not a
    // run, and the milestone has to be able to record that and move on.
    const clock = fakeClock();
    const { api } = fakeApi(() => new Response('<html>gateway</html>', { status: 200 }));

    const outcome = await createRunPort(api, { ...clock }).run(GRAPH, OPTIONS, {
      timeoutMs: 1000,
    });

    expect(outcome.status).toBe('failed');
    expect(outcome.error).toBeTruthy();
    expect(outcome.runId).toBe('');
  });

  it('resolves failed when the submit cannot be made at all', async () => {
    // The editor's server was stopped mid-generation. Losing a half-built
    // lesson to that would be a far worse outcome than one unverified step.
    const clock = fakeClock();
    const { api } = fakeApi(() => {
      throw new TypeError('Failed to fetch');
    });

    const outcome = await createRunPort(api, { ...clock }).run(GRAPH, OPTIONS, {
      timeoutMs: 1000,
    });

    expect(outcome.status).toBe('failed');
    expect(outcome.error).toContain('Failed to fetch');
  });

  it('keeps following the run when one events poll fails', async () => {
    // A dropped poll is not a dropped run: the run is still on the GPU, and
    // the cursor means the next poll picks up exactly where this one failed.
    // Giving up here would report a run that went on to succeed as a failure.
    const clock = fakeClock();
    let dropped = false;
    const { api } = fakeServer({
      pages: [[started(1)], [finished(2, 'succeeded')]],
      record: (polls) =>
        polls < 2
          ? RUNNING
          : { status: 'succeeded', error: null, final_metrics: { train_loss: 0.2 } },
      onPoll: () => {
        if (dropped) return;
        dropped = true;
        throw new TypeError('Failed to fetch');
      },
    });

    const outcome = await createRunPort(api, { ...clock, pollIntervalMs: POLL_MS }).run(
      GRAPH,
      OPTIONS,
      { timeoutMs: 60_000 },
    );

    expect(outcome.status).toBe('succeeded');
    expect(outcome.finalMetrics).toEqual({ train_loss: 0.2 });
  });
});
