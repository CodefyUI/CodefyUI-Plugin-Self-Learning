/**
 * The wire format of `/api/llm/chat`, written down once.
 *
 * The editor's LLM proxy is a streaming front end for five providers whose
 * native dialects have nothing in common, so it normalises them into one
 * request shape and one event shape. These declarations mirror
 * `backend/app/core/llm_proxy/schema.py` and `events.py` field for field —
 * including the snake_case, which is deliberate. Renaming the fields to camel
 * here would mean a translation layer in both directions, and every bug in it
 * would look like a provider bug.
 *
 * Types only. Nothing in this file performs I/O, so the whole conversation
 * layer above it can be built and tested without a server.
 */

/**
 * The five providers the proxy speaks.
 *
 * `openai-codex` is the odd one out and the reason it is the default
 * elsewhere in this plugin: it authenticates with a ChatGPT sign-in the
 * editor already manages, so it is the only provider a user can reach without
 * first pasting an API key somewhere.
 */
export type Provider =
  | 'openai'
  | 'openai-codex'
  | 'anthropic'
  | 'openrouter'
  | 'custom';

/**
 * A tool call, delivered COMPLETE in the terminal `done` event.
 *
 * Tool calls are deliberately not streamed. The four upstream dialects
 * disagree about how a partially-emitted call is framed, so the proxy
 * accumulates the fragments and emits one finished call rather than leaking
 * four incompatible fragment formats to the browser.
 *
 * `arguments` is always an object, never a raw string — but see
 * `isTruncatedToolArguments`, because "always an object" includes the object
 * the server substitutes when the arguments did not parse.
 */
export interface WireToolCall {
  id: string;
  name: string;
  arguments: Record<string, unknown>;
}

/** A tool offered to the model. `input_schema` is JSON Schema. */
export interface ToolSpec {
  name: string;
  description: string;
  input_schema: Record<string, unknown>;
}

/**
 * One message in the conversation.
 *
 * `content` may be a string or a list of multimodal parts; the proxy
 * normalises the list per provider, and text-only turns stay plain strings.
 */
export interface WireMessage {
  role: 'system' | 'user' | 'assistant' | 'tool';
  content: string | Record<string, unknown>[];
  tool_calls?: WireToolCall[];
  /** Set on a `tool` message to say which call it answers. */
  tool_call_id?: string;
}

export interface ChatBody {
  provider: Provider;
  model: string;
  messages: WireMessage[];
  tools?: ToolSpec[];
  /**
   * Rides along per request and is never persisted or logged server-side.
   * The browser is the only place it lives, which is why this plugin has to
   * store it — see `host/settingsStore.ts`.
   */
  api_key?: string;
  /** `custom` provider only; ignored for the other four. */
  base_url?: string;
  /**
   * The server defaults this to 4096 when it is absent. Send it anyway:
   * a cut-off answer is only detectable by comparing the tokens produced
   * against the cap, and that comparison needs a cap the client knows.
   */
  max_tokens?: number;
  temperature?: number;
  /** A provider-advertised slug — `low`, `medium`, `high`, `max`, ... */
  reasoning_effort?: string;
}

/**
 * The terminal `done` event: the finished assistant message, why it stopped,
 * and what it cost.
 *
 * `usage` is normalised by every adapter to `input_tokens` / `output_tokens`,
 * whatever the provider called them. It is typed loosely because it is a
 * report rather than a contract — a provider that adds a third counter should
 * not break the parse.
 */
export interface DoneEvent {
  message: { role: 'assistant'; content: string; tool_calls: WireToolCall[] };
  stop_reason: 'tool_use' | 'end';
  usage: Record<string, number>;
}

/**
 * A finished turn: the `done` event plus the two judgements a caller cannot
 * make for itself without knowing what was asked for.
 *
 * Both flags exist because the proxy reports a truncated answer as a
 * successful one, in two different places. See `host/hostLlm.ts` for how they
 * are computed.
 */
export interface ChatTurn {
  message: DoneEvent['message'];
  /** The same calls as `message.tool_calls`, hoisted for readability. */
  toolCalls: WireToolCall[];
  stopReason: DoneEvent['stop_reason'];
  usage: Record<string, number>;
  /**
   * The answer probably ran out of output tokens and stopped mid-thought.
   *
   * `stop_reason` cannot tell you this: both adapters collapse the provider's
   * length-limit reason into `"end"`, so a cut-off answer and a complete one
   * are indistinguishable there. Anything acting on the content — applying a
   * graph edit, marking a lesson step written — should refuse and say so
   * rather than act on half an answer.
   */
  truncated: boolean;
  /**
   * At least one tool call's arguments did not survive the trip, so the whole
   * call is unusable. Never dispatch a tool when this is true.
   */
  unparseableToolArguments: boolean;
}

/**
 * The key the server substitutes for tool-call arguments it could not parse.
 *
 * `parse_tool_args` in `backend/app/core/llm_proxy/_common.py` never raises;
 * when the accumulated JSON will not parse — which is exactly what a tool call
 * cut off by the token cap looks like — it returns `{"__parse_error__": raw}`
 * instead. That is a perfectly ordinary object, so a dispatcher reaching
 * straight for `args.node_type` gets `undefined` and fails much further
 * downstream, with an error naming neither the tool nor the truncation.
 */
export const TOOL_ARGS_PARSE_ERROR_KEY = '__parse_error__';

/**
 * True when a tool call's arguments are the server's parse-error sentinel
 * rather than the model's actual arguments.
 *
 * Check this BEFORE reading any argument. It is the only signal that a tool
 * call is unusable: the call itself has a valid id and name, and the turn's
 * stop reason is an unremarkable `tool_use`.
 */
export function isTruncatedToolArguments(
  args: Record<string, unknown> | undefined,
): boolean {
  return args !== undefined && args !== null && TOOL_ARGS_PARSE_ERROR_KEY in args;
}
