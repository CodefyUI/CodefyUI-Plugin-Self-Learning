import { describe, expect, it } from 'vitest';
import { createValidatePort } from './hostValidate';
import type { CodefyUIPluginAPI, SerializedGraph } from '../sdk/types';

const GRAPH: SerializedGraph = { nodes: [], edges: [] };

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

describe('validate port', () => {
  it('posts the graph to the editor and returns the verdict', async () => {
    const { api, calls } = fakeApi(() => json({ valid: true, errors: [] }));

    const result = await createValidatePort(api).validate(GRAPH);

    expect(result).toEqual({ valid: true, errors: [] });
    expect(calls).toHaveLength(1);
    expect(calls[0]!.url).toBe('/api/graph/validate');
    expect(calls[0]!.init?.method).toBe('POST');
    expect(JSON.parse(String(calls[0]!.init?.body))).toEqual(GRAPH);
  });

  it('passes the server errors through verbatim', async () => {
    // These strings are written by the host to be acted on — by an agent
    // repairing a graph, and by a teacher reading a lesson report. Rewording
    // them here would destroy exactly the detail that makes them useful.
    const errors = [
      "Type mismatch: Conv2d.tensor (TENSOR) -> Dataset.train_transform (TRANSFORM)",
      'Graph has no entry points. Add a Start node and connect it.',
    ];
    const { api } = fakeApi(() => json({ valid: false, errors }));

    const result = await createValidatePort(api).validate(GRAPH);

    expect(result.valid).toBe(false);
    expect(result.errors).toEqual(errors);
  });

  it('turns a non-OK response into a failed verdict rather than throwing', async () => {
    // A 403 here means the session token rotated because the server restarted.
    // The pipeline should report that as this step being unverifiable, not
    // crash the whole generation and lose the lesson built so far.
    const { api } = fakeApi(() => json({ detail: 'Missing or invalid token' }, 403));

    const result = await createValidatePort(api).validate(GRAPH);

    expect(result.valid).toBe(false);
    expect(result.errors.join(' ')).toContain('403');
  });

  it('reports an unparseable body instead of throwing a SyntaxError', async () => {
    const { api } = fakeApi(
      () => new Response('<html>gateway</html>', { status: 200 }),
    );

    const result = await createValidatePort(api).validate(GRAPH);

    expect(result.valid).toBe(false);
    expect(result.errors).toHaveLength(1);
  });
});
