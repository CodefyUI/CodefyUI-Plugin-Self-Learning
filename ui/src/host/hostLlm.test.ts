import { describe, expect, it } from 'vitest';
import { createLlmPort } from './hostLlm';
import type { CodefyUIPluginAPI } from '../sdk/types';
import type { ChatBody } from '../core/llm/wire';

const BODY: ChatBody = {
  provider: 'openai-codex',
  model: 'gpt-5.6-sol',
  messages: [{ role: 'user', content: 'build me a CNN' }],
};

const line = (event: unknown) => `data: ${JSON.stringify(event)}\n\n`;
const text = (t: string) => line({ type: 'text_delta', text: t });
const done = (over: Record<string, unknown> = {}) =>
  line({
    type: 'done',
    message: { role: 'assistant', content: 'here you go', tool_calls: [] },
    stop_reason: 'end',
    usage: { input_tokens: 100, output_tokens: 20 },
    ...over,
  });

const encoder = new TextEncoder();

/**
 * A streaming response, delivered in whatever pieces the test asks for.
 *
 * Built by hand rather than with `new Response(...)` because the point of
 * these tests is the reader loop, and a hand-built body is the only way to
 * control where the chunk boundaries fall.
 */
function sseResponse(chunks: string[]): Response {
  return {
    ok: true,
    status: 200,
    body: new ReadableStream<Uint8Array>({
      start(controller) {
        for (const chunk of chunks) controller.enqueue(encoder.encode(chunk));
        controller.close();
      },
    }),
  } as unknown as Response;
}

/** A stand-in for the one API member these ports touch. */
function fakeApi(handler: (url: string, init?: RequestInit) => Response | Promise<Response>) {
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

describe('llm port: chat', () => {
  it('posts to the chat endpoint and resolves with the finished turn', async () => {
    const seen: string[] = [];
    const { api, calls } = fakeApi(() => sseResponse([text('here '), text('you go'), done()]));

    const turn = await createLlmPort(api).chat(BODY, {
      onText: (t) => seen.push(t),
    });

    expect(calls).toHaveLength(1);
    expect(calls[0]!.url).toBe('/api/llm/chat');
    expect(calls[0]!.init?.method).toBe('POST');
    expect(seen).toEqual(['here ', 'you go']);
    expect(turn.message.content).toBe('here you go');
    expect(turn.stopReason).toBe('end');
    expect(turn.toolCalls).toEqual([]);
    expect(turn.usage).toEqual({ input_tokens: 100, output_tokens: 20 });
  });

  it('sends max_tokens explicitly even when the caller left it out', async () => {
    // The server would default it to 4096 anyway, but a default the client
    // cannot see is a cap it cannot compare against — and comparing is the
    // only way to notice the answer was cut off.
    const { api } = fakeApi(() => sseResponse([done()]));

    await createLlmPort(api).chat(BODY, {});

    const { api: api2, calls } = fakeApi(() => sseResponse([done()]));
    await createLlmPort(api2).chat(BODY, {});
    expect(JSON.parse(String(calls[0]!.init?.body)).max_tokens).toBe(4096);
  });

  it('keeps the caller’s own max_tokens', async () => {
    const { api, calls } = fakeApi(() => sseResponse([done()]));

    await createLlmPort(api).chat({ ...BODY, max_tokens: 32000 }, {});

    expect(JSON.parse(String(calls[0]!.init?.body)).max_tokens).toBe(32000);
  });

  it('flags a turn that spent its whole output budget as truncated', async () => {
    // The trap: `anthropic.py` collapses the provider's max_tokens stop reason
    // into "end", and `openai_like.py` does the same with finish_reason
    // "length", so a cut-off answer arrives looking exactly like a complete
    // one. The token count is the only remaining evidence.
    const { api } = fakeApi(() =>
      sseResponse([done({ usage: { input_tokens: 100, output_tokens: 4090 } })]),
    );

    const turn = await createLlmPort(api).chat(BODY, {});

    expect(turn.stopReason).toBe('end'); // as the server reports it: no help
    expect(turn.truncated).toBe(true);
  });

  it('flags a turn that came within about two percent of the cap', async () => {
    // Providers do not always stop exactly on the cap — the last token that
    // would have fitted may not be emitted — so the check has to be a band
    // rather than an equality.
    const { api } = fakeApi(() =>
      sseResponse([done({ usage: { input_tokens: 10, output_tokens: 3999 } })]),
    );

    const turn = await createLlmPort(api).chat({ ...BODY, max_tokens: 4000 }, {});

    expect(turn.truncated).toBe(true);
  });

  it('leaves a comfortably short answer alone', async () => {
    const { api } = fakeApi(() =>
      sseResponse([done({ usage: { input_tokens: 100, output_tokens: 3000 } })]),
    );

    const turn = await createLlmPort(api).chat(BODY, {});

    expect(turn.truncated).toBe(false);
  });

  it('does not guess at truncation when the provider reported no token count', async () => {
    // No evidence is not evidence of a problem. Claiming truncation here
    // would make every turn from a provider that omits usage unusable.
    const { api } = fakeApi(() => sseResponse([done({ usage: {} })]));

    const turn = await createLlmPort(api).chat(BODY, {});

    expect(turn.truncated).toBe(false);
  });

  it('surfaces the tool calls that arrive complete in the done event', async () => {
    // Tool calls are not streamed — the four provider dialects for partial
    // calls are incompatible — so they exist only here, in the terminal event.
    const toolCalls = [
      { id: 'call_1', name: 'add_node', arguments: { node_type: 'Conv2d' } },
      { id: 'call_2', name: 'connect', arguments: { source: 'a', target: 'b' } },
    ];
    const { api } = fakeApi(() =>
      sseResponse([
        done({
          message: { role: 'assistant', content: '', tool_calls: toolCalls },
          stop_reason: 'tool_use',
        }),
      ]),
    );

    const turn = await createLlmPort(api).chat(BODY, {});

    expect(turn.stopReason).toBe('tool_use');
    expect(turn.toolCalls).toEqual(toolCalls);
    expect(turn.unparseableToolArguments).toBe(false);
  });

  it('flags a tool call whose arguments did not survive the trip', async () => {
    // The second trap. `parse_tool_args` never raises: arguments it cannot
    // read come back as `{"__parse_error__": raw}`, which is a valid object,
    // so a dispatcher that does not check calls the tool with `undefined` for
    // every parameter and fails somewhere far less legible.
    const { api } = fakeApi(() =>
      sseResponse([
        done({
          message: {
            role: 'assistant',
            content: '',
            tool_calls: [
              { id: 'call_1', name: 'add_node', arguments: { node_type: 'Conv2d' } },
              { id: 'call_2', name: 'connect', arguments: { __parse_error__: '{"source": "a", "targ' } },
            ],
          },
          stop_reason: 'tool_use',
        }),
      ]),
    );

    const turn = await createLlmPort(api).chat(BODY, {});

    expect(turn.unparseableToolArguments).toBe(true);
    // The calls are still handed over verbatim: the caller has to be able to
    // report which one broke, and to send the assistant message back to the
    // provider unchanged on the next turn.
    expect(turn.toolCalls).toHaveLength(2);
  });
});

describe('llm port: chat failures', () => {
  it('rejects and names the status when the request is refused', async () => {
    // A 403 here means the session token rotated because the editor's server
    // restarted. The number is the whole diagnosis, so it has to survive.
    const seen: string[] = [];
    const { api } = fakeApi(
      () =>
        ({
          ok: false,
          status: 403,
          text: async () => '{"detail":"Missing or invalid token"}',
        }) as unknown as Response,
    );

    await expect(
      createLlmPort(api).chat(BODY, { onError: (m) => seen.push(m) }),
    ).rejects.toThrow(/403/);
    // Also announced on the handler, so a half-written answer on screen can be
    // marked failed instead of just stopping.
    expect(seen.join(' ')).toContain('403');
  });

  it('rejects when the stream stops before the done event', async () => {
    // Without this the port would resolve with an undefined turn, and the
    // caller would act on a half-finished answer believing it was whole.
    const { api } = fakeApi(() => sseResponse([text('the first half of an ans')]));

    await expect(createLlmPort(api).chat(BODY, {})).rejects.toThrow(/done|incomplete/i);
  });

  it('rejects with the proxy’s own message on a terminal error event', async () => {
    const { api } = fakeApi(() =>
      sseResponse([
        text('starting'),
        line({ type: 'error', message: 'upstream 429: rate limited' }),
      ]),
    );

    await expect(createLlmPort(api).chat(BODY, {})).rejects.toThrow(/rate limited/);
  });

  it('rejects rather than throwing a TypeError when there is no body', async () => {
    const { api } = fakeApi(
      () => ({ ok: true, status: 200, body: null }) as unknown as Response,
    );

    await expect(createLlmPort(api).chat(BODY, {})).rejects.toThrow(/body|stream/i);
  });

  it('rejects when the network call itself fails', async () => {
    const { api } = fakeApi(() => {
      throw new TypeError('Failed to fetch');
    });

    await expect(createLlmPort(api).chat(BODY, {})).rejects.toThrow(/Failed to fetch/);
  });

  it('forwards the abort signal to the host fetch', async () => {
    // `api.http.fetch` passes `init` straight through to the browser, so the
    // signal is what actually cancels an in-flight request; a port that
    // dropped it would leave the model generating after the user gave up.
    const controller = new AbortController();
    const { api, calls } = fakeApi(() => sseResponse([done()]));

    await createLlmPort(api).chat(BODY, {}, controller.signal);

    expect(calls[0]!.init?.signal).toBe(controller.signal);
  });

  it('rejects when the request is aborted before it opens', async () => {
    const controller = new AbortController();
    controller.abort();
    const { api } = fakeApi(() => {
      throw new DOMException('The operation was aborted.', 'AbortError');
    });

    await expect(
      createLlmPort(api).chat(BODY, {}, controller.signal),
    ).rejects.toThrow(/abort/i);
  });

  it('rejects when the stream is aborted part-way through', async () => {
    const { api } = fakeApi(
      () =>
        ({
          ok: true,
          status: 200,
          body: new ReadableStream<Uint8Array>({
            start(controller) {
              controller.enqueue(encoder.encode(text('half an ans')));
              controller.error(new DOMException('aborted', 'AbortError'));
            },
          }),
        }) as unknown as Response,
    );

    await expect(createLlmPort(api).chat(BODY, {})).rejects.toThrow(/abort/i);
  });
});

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });

describe('llm port: listModels', () => {
  it('asks the proxy for a provider’s catalogue and returns the ids', async () => {
    const { api, calls } = fakeApi(() =>
      json({
        models: [{ id: 'gpt-5.6-sol' }, { id: 'gpt-5.5' }],
        capabilities: { reasoning_effort: true },
      }),
    );

    const models = await createLlmPort(api).listModels('openai', 'sk-secret');

    expect(models).toEqual(['gpt-5.6-sol', 'gpt-5.5']);
    expect(calls[0]!.url).toBe('/api/llm/models');
    expect(JSON.parse(String(calls[0]!.init?.body))).toEqual({
      provider: 'openai',
      api_key: 'sk-secret',
    });
  });

  it('sends base_url for the custom provider', async () => {
    const { api, calls } = fakeApi(() => json({ models: [] }));

    await createLlmPort(api).listModels('custom', 'k', 'http://localhost:1234/v1');

    expect(JSON.parse(String(calls[0]!.init?.body)).base_url).toBe(
      'http://localhost:1234/v1',
    );
  });

  it('throws and names the status when the catalogue cannot be fetched', async () => {
    // Unlike a chat turn there is nothing partial to salvage here, and an
    // empty list would read as "this provider has no models" — which is a
    // much more confusing thing to show than the 502.
    const { api } = fakeApi(() => json({ detail: 'could not reach openai' }, 502));

    await expect(createLlmPort(api).listModels('openai')).rejects.toThrow(/502/);

    // Same for a 200 that is not JSON at all, which is what a proxy or a
    // captive portal in front of the editor returns.
    const { api: gateway } = fakeApi(
      () => new Response('<html>gateway</html>', { status: 200 }),
    );
    await expect(createLlmPort(gateway).listModels('openai')).rejects.toThrow(/JSON/i);
  });

  it('survives a catalogue in an unexpected shape', async () => {
    // An OpenAI-compatible endpoint behind the `custom` provider decides its
    // own response shape, and a local server that answers with bare strings
    // (or with nothing at all) should degrade to an empty list rather than
    // crash the settings panel that called this.
    const { api } = fakeApi(() =>
      json({ models: ['bare-string-model', { id: 'proper' }, { name: 'no id' }, null] }),
    );

    await expect(createLlmPort(api).listModels('custom')).resolves.toEqual([
      'bare-string-model',
      'proper',
    ]);

    const { api: empty } = fakeApi(() => json({}));
    await expect(createLlmPort(empty).listModels('custom')).resolves.toEqual([]);
  });
});

describe('llm port: codexStatus', () => {
  it('reports a signed-in ChatGPT account', async () => {
    const { api, calls } = fakeApi(() =>
      json({ status: 'logged_in', email: 'teacher@example.edu' }),
    );

    await expect(createLlmPort(api).codexStatus()).resolves.toEqual({
      signedIn: true,
      account: 'teacher@example.edu',
    });
    expect(calls[0]!.url).toBe('/api/llm/codex/status');
  });

  it('reports a sign-in whose account name the host could not read', async () => {
    // The email is decoded from the ChatGPT id token and can come back empty.
    // Signed in with no name to show is still signed in.
    const { api } = fakeApi(() => json({ status: 'logged_in', email: '' }));

    await expect(createLlmPort(api).codexStatus()).resolves.toEqual({ signedIn: true });
  });

  it('reports signed out', async () => {
    const { api } = fakeApi(() => json({ status: 'logged_out' }));

    await expect(createLlmPort(api).codexStatus()).resolves.toEqual({ signedIn: false });
  });

  it('treats a login still in progress as not yet signed in', async () => {
    // `pending` means the browser tab is open on the ChatGPT consent screen.
    // Nothing can be sent yet, so for every caller's purposes this is "no".
    const { api } = fakeApi(() => json({ status: 'pending' }));

    await expect(createLlmPort(api).codexStatus()).resolves.toEqual({ signedIn: false });
  });

  it('answers "not signed in" rather than throwing when the check fails', async () => {
    // This drives a sign-in button. An unreachable or unhappy server means
    // the same thing to that button as a signed-out one does, and a rejected
    // promise here would take out whatever panel is rendering it.
    const { api } = fakeApi(() => json({ detail: 'boom' }, 500));
    await expect(createLlmPort(api).codexStatus()).resolves.toEqual({ signedIn: false });

    const { api: offline } = fakeApi(() => {
      throw new TypeError('Failed to fetch');
    });
    await expect(createLlmPort(offline).codexStatus()).resolves.toEqual({ signedIn: false });

    const { api: garbage } = fakeApi(() => new Response('<html>gateway</html>', { status: 200 }));
    await expect(createLlmPort(garbage).codexStatus()).resolves.toEqual({ signedIn: false });
  });
});
