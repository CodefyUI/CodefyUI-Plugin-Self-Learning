import type { CodefyUIPluginAPI } from '../sdk/types';
import { createSseParser } from '../core/llm/sse';
import type { SseHandlers } from '../core/llm/sse';
import { isTruncatedToolArguments } from '../core/llm/wire';
import type { ChatBody, ChatTurn, DoneEvent } from '../core/llm/wire';

/**
 * Talking to a model: `POST /api/llm/chat`, `POST /api/llm/models`,
 * `GET /api/llm/codex/status`.
 *
 * Like the other ports, this one is deliberately thin — the parsing that is
 * worth testing lives in `core/llm/sse.ts`, and what is left here is the part
 * that cannot be tested without a network: opening the request, pumping the
 * body, and deciding what a finished turn is.
 *
 * TODO: this interface belongs in `host/ports.ts` next to `GraphPort`,
 * `ValidatePort` and `RunPort`, where the rest of the seam between
 * orchestration and the world is declared. It is here only because that file
 * was off limits while this was written; move it across and delete this note.
 */
export interface LlmPort {
  chat(body: ChatBody, handlers: SseHandlers, signal?: AbortSignal): Promise<ChatTurn>;
  listModels(provider: string, apiKey?: string, baseUrl?: string): Promise<string[]>;
  codexStatus(): Promise<{ signedIn: boolean; account?: string }>;
}

/**
 * The server's own default, restated here so the client knows the number.
 *
 * The cap has to be known locally to be compared against, and see
 * `isTruncated` for why the comparison is the only truncation signal there is.
 */
export const DEFAULT_MAX_TOKENS = 4096;

/**
 * How close to the cap counts as "ran out".
 *
 * Providers do not reliably stop exactly on the cap — the token that would
 * have crossed it is dropped rather than emitted — so an equality check misses
 * real truncations by a handful of tokens. Two percent is wide enough to catch
 * those and narrow enough that an answer which merely happened to be long is
 * not accused: at the 4096 default it only fires from 4015 tokens up.
 */
const TRUNCATION_BAND = 0.02;

export function createLlmPort(api: CodefyUIPluginAPI): LlmPort {
  return {
    /**
     * Stream one turn, and resolve only when it actually finished.
     *
     * Both channels are used, and they are for different readers: `handlers`
     * is for whatever is rendering the answer as it arrives, and the returned
     * promise is for control flow. A failure therefore reaches `onError` AND
     * rejects — the half-written bubble on screen needs marking failed, and
     * the caller awaiting the turn needs to not continue.
     */
    async chat(
      body: ChatBody,
      handlers: SseHandlers,
      signal?: AbortSignal,
    ): Promise<ChatTurn> {
      const maxTokens = body.max_tokens ?? DEFAULT_MAX_TOKENS;
      // `api.http.fetch` forwards `init` to the browser unchanged, so the
      // signal really does cancel the request rather than merely stopping us
      // from reading it. Without it the model keeps generating, and on a
      // metered key the user pays for an answer nobody will see.
      const response = await api.http.fetch('/api/llm/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...body, max_tokens: maxTokens }),
        signal,
      });

      if (!response.ok) {
        return fail(
          handlers,
          `the LLM proxy returned HTTP ${response.status}: ${await peek(response)}`,
        );
      }
      if (!response.body) {
        return fail(handlers, 'the LLM proxy returned no body to stream');
      }

      let turn: ChatTurn | undefined;
      let failure: string | undefined;
      const parser = createSseParser({
        onText: (text) => handlers.onText?.(text),
        onDone: (event) => {
          turn = toTurn(event, maxTokens);
          handlers.onDone?.(event);
        },
        onError: (message) => {
          // Keep the FIRST message: it is the one that describes the actual
          // failure, and anything after it is downstream noise.
          failure ??= message;
          handlers.onError?.(message);
        },
      });

      const reader = response.body.getReader();
      // A decoder per call, never shared: `{ stream: true }` carries partial
      // multi-byte characters across chunk boundaries, and two concurrent
      // turns sharing that state would corrupt each other's text.
      const decoder = new TextDecoder();
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          parser.feed(decoder.decode(value, { stream: true }));
        }
      } finally {
        reader.releaseLock();
      }

      // Deliberately not in the `finally`: an abort should surface as the
      // AbortError the caller is expecting, not be reported a second time as
      // an incomplete stream.
      parser.end();

      if (turn) return turn;
      // The parser has already told `handlers` about this; the throw is for
      // the caller awaiting a turn that never came.
      throw new Error(failure ?? 'the LLM stream ended without a `done` event');
    },

    /**
     * `POST /api/llm/models` — what this provider will answer to today.
     *
     * This one throws rather than degrading to an empty list. There is nothing
     * partial to salvage, and "this provider has no models" is a far more
     * confusing thing to show a user than the 502 that actually happened.
     */
    async listModels(
      provider: string,
      apiKey?: string,
      baseUrl?: string,
    ): Promise<string[]> {
      const response = await api.http.fetch('/api/llm/models', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        // Omitted rather than sent as null: the request schema treats an
        // absent key and an empty one differently for the codex provider,
        // which is meant to have none at all.
        body: JSON.stringify({
          provider,
          ...(apiKey ? { api_key: apiKey } : {}),
          ...(baseUrl ? { base_url: baseUrl } : {}),
        }),
      });

      if (!response.ok) {
        throw new Error(
          `the LLM proxy returned HTTP ${response.status}: ${await peek(response)}`,
        );
      }

      const body = (await response.json()) as { models?: unknown };
      // The proxy answers `{models: [{id}]}`, but the `custom` provider is
      // whatever the user pointed it at — a local server that answers with
      // bare strings, or with no `models` key, should cost us a shorter list
      // rather than a crashed settings panel.
      const models = Array.isArray(body?.models) ? body.models : [];
      return models.flatMap((entry): string[] => {
        if (typeof entry === 'string') return entry ? [entry] : [];
        const id = (entry as { id?: unknown } | null)?.id;
        return typeof id === 'string' && id ? [id] : [];
      });
    },

    /**
     * `GET /api/llm/codex/status` — is the ChatGPT sign-in live?
     *
     * Never rejects. This drives a sign-in affordance, and an unreachable or
     * unhappy server means the same thing to that affordance as a signed-out
     * one does: the user cannot send anything yet. A rejection here would take
     * out whatever panel is rendering the answer, over a question that always
     * has a usable answer.
     */
    async codexStatus(): Promise<{ signedIn: boolean; account?: string }> {
      try {
        const response = await api.http.fetch('/api/llm/codex/status');
        if (!response.ok) return { signedIn: false };
        const body = (await response.json()) as { status?: unknown; email?: unknown };
        // `pending` means the consent screen is open in another tab. Nothing
        // can be sent yet, so for every caller's purposes it is a no.
        if (body?.status !== 'logged_in') return { signedIn: false };
        return typeof body.email === 'string' && body.email
          ? { signedIn: true, account: body.email }
          : { signedIn: true };
      } catch {
        return { signedIn: false };
      }
    },
  };
}

function toTurn(event: DoneEvent, maxTokens: number): ChatTurn {
  const usage = event.usage ?? {};
  const toolCalls = event.message?.tool_calls ?? [];
  return {
    message: event.message,
    // Handed over verbatim, sentinel and all: the caller has to be able to say
    // WHICH call broke, and to send the assistant message back to the provider
    // unchanged on the next turn.
    toolCalls,
    stopReason: event.stop_reason,
    usage,
    truncated: isTruncated(usage, maxTokens),
    unparseableToolArguments: toolCalls.some((call) =>
      isTruncatedToolArguments(call?.arguments),
    ),
  };
}

/**
 * Whether the answer stopped because it ran out of room rather than because it
 * was finished.
 *
 * There is no honest signal for this on the wire. `anthropic.py` maps every
 * stop reason that is not `tool_use` to `"end"`, and `openai_like.py` derives
 * the same `"end"` from a `finish_reason` of `"length"` — so a truncated turn
 * and a complete one are byte-identical apart from the token count. Comparing
 * the tokens produced against the cap we sent is what is left.
 *
 * A provider that reports no `output_tokens` gets the benefit of the doubt:
 * absent evidence is not evidence, and flagging every one of its turns would
 * make the provider unusable rather than safe.
 */
function isTruncated(usage: Record<string, number>, maxTokens: number): boolean {
  const output = usage.output_tokens;
  if (typeof output !== 'number' || !Number.isFinite(output)) return false;
  if (!Number.isFinite(maxTokens) || maxTokens <= 0) return false;
  return output >= maxTokens * (1 - TRUNCATION_BAND);
}

/** Report on both channels at once: once to the UI, once to the caller. */
function fail(handlers: SseHandlers, message: string): never {
  handlers.onError?.(message);
  throw new Error(message);
}

/** A short excerpt of an error body — enough to recognise, short enough to log. */
async function peek(response: Response): Promise<string> {
  try {
    return (await response.text()).slice(0, 200);
  } catch {
    return '(no body)';
  }
}
