import type { DoneEvent } from './wire';

/**
 * An incremental parser for the LLM proxy's Server-Sent Events.
 *
 * Push, not pull: the caller feeds it whatever pieces of text arrive and it
 * calls back with whole events. That split is the point. The network decides
 * where the chunk boundaries fall and it will eventually put one in the middle
 * of a JSON object, so the buffering has to happen somewhere — and here it
 * happens with no network in sight, which means every awkward case (a cut mid
 * object, CRLF, a malformed event, a stream that stops early) is a two-line
 * test rather than a live server behaving badly on cue.
 *
 * It takes STRINGS, not bytes. Decoding is the host's job, because a decoder
 * carrying partial multi-byte characters across chunks is exactly the kind of
 * stateful I/O concern `core/` is meant to stay out of.
 */

/**
 * Every handler is optional: a caller that only renders text does not need
 * three no-ops to say so.
 *
 * At most one of `onDone` and `onError` is ever called, and after it nothing
 * else is — including `onText`. `onError` also fires for a stream that stops
 * before `done`, which is a failure the wire itself never reports.
 */
export interface SseHandlers {
  onText?(text: string): void;
  onDone?(event: DoneEvent): void;
  onError?(message: string): void;
}

export interface SseParser {
  /** Hand over more text. Any size, any boundary, including none. */
  feed(chunk: string): void;
  /**
   * The stream is over. Flushes whatever is buffered, then — if no terminal
   * event ever arrived — reports that as a failure. Safe to call twice, which
   * matters because the natural place to call it is a `finally`.
   */
  end(): void;
}

export function createSseParser(handlers: SseHandlers): SseParser {
  let buffer = '';
  /**
   * Set once a `done` or an `error` has been seen. Both are terminal in the
   * proxy's contract, so anything after one is a leftover from an upstream
   * that had not noticed yet — and letting a stray `done` through after an
   * `error` would turn a failed turn into a successful-looking one.
   */
  let finished: 'done' | 'error' | null = null;

  const segment = (text: string): void => {
    for (const rawLine of text.split('\n')) {
      if (finished) return;
      // Everything that is not a `data:` line is framing: SSE comments
      // (`: keepalive`), `event:` names, and blank lines between events. None
      // of them carry a payload, so skipping them is the whole handling.
      if (!rawLine.startsWith('data:')) continue;
      const payload = rawLine.slice(5).trim();
      // `[DONE]` is the OpenAI sentinel. The proxy does not emit it, but an
      // OpenAI-compatible endpoint behind the `custom` provider might, and it
      // is not JSON.
      if (!payload || payload === '[DONE]') continue;

      let event: Record<string, unknown>;
      try {
        event = JSON.parse(payload) as Record<string, unknown>;
      } catch {
        // One unreadable event is not worth abandoning the rest of the answer
        // for, and a SyntaxError thrown from here would surface inside
        // whatever is pumping the stream, far from anything that could
        // explain it.
        continue;
      }

      if (event.type === 'text_delta') {
        handlers.onText?.(String(event.text));
      } else if (event.type === 'done') {
        finished = 'done';
        handlers.onDone?.(event as unknown as DoneEvent);
      } else if (event.type === 'error') {
        finished = 'error';
        handlers.onError?.(
          typeof event.message === 'string' && event.message.trim()
            ? event.message
            : 'the LLM proxy reported an error without a message',
        );
      }
    }
  };

  return {
    feed(chunk: string): void {
      // Nothing after a terminal event can change the outcome, so stop
      // buffering it rather than accumulating the tail of a stream whose
      // reader has not noticed yet.
      if (finished) return;
      // Normalise the whole buffer rather than each chunk, so a CRLF pair the
      // chunk boundary fell inside still becomes one newline. A lone trailing
      // "\r" does not match here and stays in the buffer, which is exactly
      // what makes that work: the "\n" that arrives next completes the pair.
      buffer = (buffer + chunk).replace(/\r\n/g, '\n');
      // Split on the event delimiter and keep the tail: the last piece is
      // only a complete event if the chunk happened to end on a delimiter,
      // and assuming it did is what turns a mid-JSON cut into a SyntaxError.
      const parts = buffer.split('\n\n');
      buffer = parts.pop() ?? '';
      for (const part of parts) segment(part);
    },
    end(): void {
      // A stream that closes on the last event rather than on a blank line
      // leaves a complete event sitting in the tail, so flush before judging.
      const tail = buffer;
      buffer = '';
      if (tail.trim()) segment(tail);

      if (finished) return;
      handlers.onError?.(
        'the LLM stream ended without a `done` event, so the answer is incomplete',
      );
      // Remember the failure, so an `end()` called again from a `finally`
      // does not report the same broken stream twice.
      finished = 'error';
    },
  };
}
