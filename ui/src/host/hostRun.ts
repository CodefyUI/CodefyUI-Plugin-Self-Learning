import type { CodefyUIPluginAPI, SerializedGraph } from '../sdk/types';
import type { RunOptions } from '../core/lesson/types';
import type { RunOutcome, RunPort, RunProgress, RunStatus } from './ports';

/**
 * `POST /api/runs`, then follow it to the end.
 *
 * The graph travels INLINE in the submit body, so a milestone is never saved,
 * named or put on the canvas first — which is what keeps verification off the
 * user's editor entirely.
 *
 * Nothing here throws for a server-side failure. A milestone that fails, times
 * out or is cancelled is a recorded fact about the lesson, not an exception:
 * the pipeline writes it into the step's report and carries on building. The
 * one exception is an aborted signal, which is the caller withdrawing the
 * request rather than the server answering it — and even then the run is
 * cancelled before the rejection.
 *
 * FOLLOWING A RUN TAKES TWO SOURCES, NOT ONE. The events stream is the
 * detailed one, but it can be missed: a fast run finishes before the first
 * long poll even returns, and `run_finished` is then never seen. So the run
 * record is polled alongside it as the backstop, and the final metrics are
 * read off the record at the end rather than added up from the metric events.
 */

/** Injected so a test can drive the whole follow loop without waiting on it. */
export interface RunPortDeps {
  now?: () => number;
  sleep?: (ms: number) => Promise<void>;
  /** Seconds the server is asked to park an empty events poll for. */
  waitSeconds?: number;
  /** Gap between polls. */
  pollIntervalMs?: number;
}

/**
 * Long enough that an idle training run costs almost no requests, short enough
 * that an abort is acted on promptly: the poll is parked server-side and
 * cannot be interrupted, so this is also the worst-case delay between the
 * caller withdrawing and the run being cancelled. The server caps `wait` at 60.
 */
const DEFAULT_WAIT_SECONDS = 2;

/**
 * The gap AFTER a poll returns. It only matters when the server answers
 * immediately — a finished run, or a page that hit its byte budget — where
 * without it the follow would spin.
 */
const DEFAULT_POLL_MS = 250;

export function createRunPort(
  api: CodefyUIPluginAPI,
  deps: RunPortDeps = {},
): RunPort {
  const now = deps.now ?? (() => Date.now());
  const sleep = deps.sleep ?? ((ms: number) => new Promise<void>((r) => setTimeout(r, ms)));
  const waitSeconds = deps.waitSeconds ?? DEFAULT_WAIT_SECONDS;
  const pollIntervalMs = deps.pollIntervalMs ?? DEFAULT_POLL_MS;

  const runUrl = (runId: string) => `/api/runs/${encodeURIComponent(runId)}`;

  /**
   * Stop a run, and never mind whether it worked.
   *
   * Cancelling a run that has already finished is the ordinary case, not an
   * error — the deadline and the last epoch race every time — and the server
   * answers a 404 or a 409 for it. There is also nothing a caller could do
   * with the failure: the alternative to a cancel that did not land is a run
   * that keeps going, and reporting that would only replace a milestone
   * result with an exception.
   */
  async function cancelRun(runId: string): Promise<void> {
    try {
      await api.http.fetch(`${runUrl(runId)}/cancel`, { method: 'POST' });
    } catch {
      // Unreachable server, rotated session token: same answer either way.
    }
  }

  /**
   * One page of events, or none.
   *
   * A dropped poll is not a dropped run: the run is still on the GPU, and the
   * cursor means the next poll resumes exactly where this one failed. Giving
   * up here would report a run that went on to succeed as a failure — so the
   * deadline, not a single bad response, is what ends the follow.
   */
  async function readEvents(runId: string, cursor: number, wait: string): Promise<RunEvent[]> {
    try {
      const response = await api.http.fetch(
        `${runUrl(runId)}/events?cursor=${cursor}&wait=${wait}`,
      );
      if (!response.ok) return [];
      const body = await readJson<{ events?: unknown }>(response);
      return Array.isArray(body?.events) ? (body.events as RunEvent[]) : [];
    } catch {
      return [];
    }
  }

  async function readRecord(runId: string): Promise<RunRecord | undefined> {
    try {
      const response = await api.http.fetch(runUrl(runId));
      if (!response.ok) return undefined;
      return await readJson<RunRecord>(response);
    } catch {
      return undefined;
    }
  }

  return {
    async run(
      graph: SerializedGraph,
      options: RunOptions,
      opts: {
        timeoutMs: number;
        signal?: AbortSignal;
        onProgress?: (p: RunProgress) => void;
      },
    ): Promise<RunOutcome> {
      const startedAt = now();
      const elapsed = () => now() - startedAt;

      /** Latest value per series, keyed the way the server's summary is. */
      const metrics: Record<string, number> = {};
      // A fresh snapshot on every report. Handing the caller this accumulator
      // would give a React consumer a value identical (`===`) to its previous
      // state on every report, and the panel would never redraw.
      const report = (news: { nodeId?: string; status?: string }) =>
        opts.onProgress?.({ ...news, metrics: { ...metrics } });

      // Before the submit, not after. Submitting and then cancelling would
      // still charge the per-device queue for a run nobody ever wanted, and
      // on a busy device it would take the slot from one somebody did.
      if (opts.signal?.aborted) throw abortReason(opts.signal);

      /** Nothing was run, and that is a fact about the lesson, not an error. */
      const failure = (error: string): RunOutcome => ({
        runId: '',
        status: 'failed',
        durationMs: elapsed(),
        finalMetrics: {},
        error,
      });

      let response: Response;
      try {
        response = await api.http.fetch('/api/runs', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            graph,
            options: submitOptions(options),
            name: runName(graph),
          }),
        });
      } catch (err) {
        // The editor's server was stopped mid-generation. Losing the lesson
        // built so far to that would be far worse than one unverified step.
        return failure(`run submit failed: ${describe(err)}`);
      }

      if (!response.ok) {
        return failure(
          `run submit returned HTTP ${response.status}: ${await peek(response)}`,
        );
      }

      const submitted = await readJson<{ run_id?: unknown }>(response);
      const runId = text(submitted?.run_id);
      if (!runId) {
        // A 200 that is not a run: a proxy's error page, or a body whose shape
        // this plugin does not recognise. Following it would mean polling
        // `/api/runs//events` until the deadline.
        return failure('run submit returned no run_id');
      }

      let cursor = 0;
      let terminal: { status: RunStatus; error?: string } | undefined;
      /** The record that ended the follow, when one did. */
      let summary: RunRecord | undefined;

      while (!terminal) {
        // The one case this port is allowed to throw for — and it still stops
        // the run first. Walking away from a live run is the same GPU leak as
        // an uncancelled timeout, with nothing left to report it either.
        if (opts.signal?.aborted) {
          await cancelRun(runId);
          throw abortReason(opts.signal);
        }

        const remainingMs = opts.timeoutMs - elapsed();
        if (remainingMs <= 0) {
          // Give up, but not silently. A run nobody is watching any more still
          // holds the GPU for as long as it likes, and the next milestone then
          // queues behind results nobody wants.
          await cancelRun(runId);
          terminal = {
            status: 'timeout',
            error: `run did not finish within ${opts.timeoutMs}ms; cancelled`,
          };
          break;
        }

        // `wait` is what makes this a long poll rather than a busy loop: the
        // request parks server-side until an event lands or the seconds run
        // out, so an idle run costs one request every few seconds, not one
        // every few milliseconds. Never past the deadline it is waiting
        // inside of, though — parking for the full interval with a fraction
        // of the budget left would hand the run the difference in free GPU
        // time after the plugin had already given up on it.
        const events = await readEvents(
          runId,
          cursor,
          seconds(Math.min(waitSeconds, remainingMs / 1000)),
        );
        for (const event of events) {
          // Resume from the HIGHEST cursor seen. The run log also holds
          // entries this stream does not publish, so the cursors that do
          // arrive have holes in them; treating a jump as lost events would
          // replay the whole run on every poll.
          if (typeof event.cursor === 'number') cursor = Math.max(cursor, event.cursor);

          if (event.type === 'node_status') {
            report({ nodeId: text(event.node_id), status: text(event.status) });
          } else if (event.type === 'metric') {
            for (const point of asArray(event.points)) {
              const name = text(point.name);
              // `value` is null when the number was not finite, which in
              // practice means a diverged loss. That is a GAP in the series,
              // never a zero: `Number(null)` is 0, and charting training that
              // blew up as training that reached zero loss is the single most
              // misleading thing this port could do. The previous point stays
              // as it was — the point is missing, not the series.
              if (name && typeof point.value === 'number' && Number.isFinite(point.value)) {
                metrics[name] = point.value;
              }
            }
            report({});
          } else if (event.type === 'run_finished') {
            terminal = {
              status: asRunStatus(String(event.status ?? 'failed')),
              error: text(event.error),
            };
          }
        }
        if (terminal) break;

        // The stream alone is not enough. A fast run can be over before the
        // first long poll comes back — an eight-node MNIST graph finishes in
        // about two seconds — and `run_finished` is then never seen at all.
        // The record cannot be missed, so it is the backstop.
        const record = await readRecord(runId);
        if (record && !isPending(record.status)) {
          terminal = { status: asRunStatus(String(record.status)), error: text(record.error) };
          summary = record;
          break;
        }

        await sleep(pollIntervalMs);
      }

      // Final metrics come off the record, never from adding up the metric
      // events: a page can be missed, and the summary cannot.
      summary ??= await readRecord(runId);

      return {
        runId,
        status: terminal.status,
        durationMs: elapsed(),
        finalMetrics: summary ? numericMetrics(summary.final_metrics) : { ...metrics },
        ...(terminal.error ? { error: terminal.error } : {}),
      };
    },
    cancel: cancelRun,
  };
}

/**
 * The submit options, built key by key.
 *
 * The server REJECTS an unknown option key with a 400 rather than ignoring it
 * — `{"devcie": "cuda"}` quietly training on the CPU for forty minutes is the
 * failure that rule closes — so spreading the caller's object would turn the
 * next field added to `RunOptions` into a run that never starts. An unset seed
 * is omitted rather than sent as null so the stored `exec_runs.options` row
 * says "no seed was asked for" rather than "a seed was asked for, and it was
 * nothing".
 */
function submitOptions(options: RunOptions): Record<string, unknown> {
  const body: Record<string, unknown> = { device: options.device };
  if (typeof options.seed === 'number') body.seed = options.seed;
  if (typeof options.deterministic === 'boolean') body.deterministic = options.deterministic;
  if (typeof options.verbose === 'boolean') body.verbose = options.verbose;
  return body;
}

/** The server's cap. A longer name is a 400, not a truncation. */
const MAX_NAME_LENGTH = 64;

/**
 * What the run is called in the editor's Runs panel.
 *
 * A milestone run lands in the same list as the user's own, so it says where
 * it came from; an unnamed row next to a teacher's real training job is a
 * puzzle nobody should have to solve.
 */
function runName(graph: SerializedGraph): string {
  const given = typeof graph.name === 'string' ? graph.name.trim() : '';
  return `self-learning: ${given || 'milestone'}`.slice(0, MAX_NAME_LENGTH);
}

interface RunRecord {
  status?: unknown;
  error?: unknown;
  final_metrics?: unknown;
}

interface RunEvent {
  type?: unknown;
  cursor?: unknown;
  status?: unknown;
  error?: unknown;
  node_id?: unknown;
  points?: unknown;
}

interface MetricPoint {
  name?: unknown;
  value?: unknown;
}

function asArray(raw: unknown): MetricPoint[] {
  return Array.isArray(raw) ? (raw as MetricPoint[]) : [];
}

/**
 * Whatever the caller passed to `abort()`, so their own reason reaches them
 * intact rather than being replaced by one of this port's invention.
 */
function abortReason(signal: AbortSignal): unknown {
  return signal.reason ?? new Error('run aborted');
}

/** Trimmed to three decimals, so a divided budget reads as `0.6`, not `0.6000000000000001`. */
function seconds(value: number): string {
  return String(Math.round(Math.max(0, value) * 1000) / 1000);
}

/** A non-empty string, or nothing. The server sends `null` for "no error". */
function text(raw: unknown): string | undefined {
  return typeof raw === 'string' && raw.trim() ? raw : undefined;
}

const TERMINAL_STATUSES: readonly string[] = [
  'succeeded',
  'failed',
  'cancelled',
  'interrupted',
];

/** Anything the server invents that this plugin does not know is a failure. */
function asRunStatus(status: string): RunStatus {
  return TERMINAL_STATUSES.includes(status) ? (status as RunStatus) : 'failed';
}

/**
 * Is the run still going?
 *
 * Deliberately a deny-list rather than the terminal allow-list above: a status
 * this plugin has never heard of is a run that has STOPPED being one of the
 * two it knows to wait on, and treating it as still pending would follow it
 * until the deadline.
 */
function isPending(status: unknown): boolean {
  return status === 'running' || status === 'queued';
}

function numericMetrics(raw: unknown): Record<string, number> {
  const out: Record<string, number> = {};
  if (raw && typeof raw === 'object') {
    for (const [name, value] of Object.entries(raw as Record<string, unknown>)) {
      if (typeof value === 'number' && Number.isFinite(value)) out[name] = value;
    }
  }
  return out;
}

/**
 * The parsed body, or nothing.
 *
 * A gateway's HTML error page served with a 200 must not reach the caller as a
 * SyntaxError: the pipeline's answer to an unreadable response is to record
 * the milestone as unverified and keep building the lesson.
 */
async function readJson<T>(response: Response): Promise<T | undefined> {
  try {
    return (await response.json()) as T;
  } catch {
    return undefined;
  }
}

function describe(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

/** A short excerpt of an error body — enough to recognise, short enough to log. */
async function peek(response: Response): Promise<string> {
  try {
    return (await response.text()).slice(0, 200);
  } catch {
    return '(no body)';
  }
}
