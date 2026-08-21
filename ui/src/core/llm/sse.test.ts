import { describe, expect, it } from 'vitest';
import { createSseParser } from './sse';
import { isTruncatedToolArguments } from './wire';
import type { DoneEvent } from './wire';

/**
 * The proxy writes one JSON object per `data:` line, terminated by a blank
 * line. These builders write the same bytes the server does, so a test that
 * passes here is a test against the real wire format rather than against my
 * idea of it.
 */
const line = (event: unknown) => `data: ${JSON.stringify(event)}\n\n`;
const text = (t: string) => line({ type: 'text_delta', text: t });
const done = (over: Partial<DoneEvent> = {}) =>
  line({
    type: 'done',
    message: { role: 'assistant', content: 'hi', tool_calls: [] },
    stop_reason: 'end',
    usage: { input_tokens: 10, output_tokens: 20 },
    ...over,
  });

/** Collects everything a parser emits, in order, so order can be asserted. */
function spy() {
  const texts: string[] = [];
  const dones: DoneEvent[] = [];
  const errors: string[] = [];
  return {
    texts,
    dones,
    errors,
    handlers: {
      onText: (t: string) => texts.push(t),
      onDone: (d: DoneEvent) => dones.push(d),
      onError: (m: string) => errors.push(m),
    },
  };
}

describe('sse parser', () => {
  it('reads a whole stream delivered as a single chunk', () => {
    const sink = spy();
    const parser = createSseParser(sink.handlers);

    parser.feed(text('Hello, ') + text('world') + done());
    parser.end();

    expect(sink.texts).toEqual(['Hello, ', 'world']);
    expect(sink.dones).toHaveLength(1);
    expect(sink.dones[0]!.stop_reason).toBe('end');
    expect(sink.dones[0]!.usage).toEqual({ input_tokens: 10, output_tokens: 20 });
    expect(sink.errors).toEqual([]);
  });

  it('reads the same stream delivered one character at a time', () => {
    // The network decides where the chunk boundaries fall, and it will
    // eventually put one between any two characters in the stream. Feeding
    // the smallest possible chunks is the cheapest way to prove no boundary
    // is special.
    const sink = spy();
    const parser = createSseParser(sink.handlers);

    for (const ch of text('Hello, ') + text('world') + done()) parser.feed(ch);
    parser.end();

    expect(sink.texts).toEqual(['Hello, ', 'world']);
    expect(sink.dones).toHaveLength(1);
    expect(sink.errors).toEqual([]);
  });

  it('holds a JSON object split across two chunks until it is whole', () => {
    const sink = spy();
    const parser = createSseParser(sink.handlers);
    const stream = text('half a thought') + done();
    const cut = stream.indexOf('thought');

    parser.feed(stream.slice(0, cut));
    // Nothing may be emitted yet: the object is not complete, and guessing at
    // a half-parsed one is how a UI ends up rendering `{"type":"text_de`.
    expect(sink.texts).toEqual([]);
    expect(sink.errors).toEqual([]);

    parser.feed(stream.slice(cut));
    parser.end();

    expect(sink.texts).toEqual(['half a thought']);
    expect(sink.dones).toHaveLength(1);
    expect(sink.errors).toEqual([]);
  });

  it('reads a stream with CRLF line endings', () => {
    // SSE says the delimiter is a blank line, not specifically "\n\n" — a
    // proxy or a corporate middlebox in front of the editor may well rewrite
    // the stream with CRLF, and then nothing at all parses.
    const sink = spy();
    const parser = createSseParser(sink.handlers);
    const crlf = (text('one') + text('two') + done()).replace(/\n/g, '\r\n');

    parser.feed(crlf);
    parser.end();

    expect(sink.texts).toEqual(['one', 'two']);
    expect(sink.dones).toHaveLength(1);
    expect(sink.errors).toEqual([]);
  });

  it('joins a CRLF pair that the chunk boundary fell inside', () => {
    // The nastiest version of the CRLF case: normalising each chunk as it
    // arrives cannot see this one, because neither chunk contains "\r\n".
    // Only normalising the accumulated buffer does.
    const sink = spy();
    const parser = createSseParser(sink.handlers);
    const crlf = (text('split me') + done()).replace(/\n/g, '\r\n');
    const cut = crlf.indexOf('\r\n\r\n') + 1; // between the first \r and its \n

    parser.feed(crlf.slice(0, cut));
    parser.feed(crlf.slice(cut));
    parser.end();

    expect(sink.texts).toEqual(['split me']);
    expect(sink.dones).toHaveLength(1);
    expect(sink.errors).toEqual([]);
  });

  it('ignores comment lines, keepalives and runs of blank lines', () => {
    // A proxy that keeps the connection warm sends comment lines, and a
    // gateway that reframes the stream can leave extra blank lines behind.
    // Neither is an event, and neither is a problem.
    const sink = spy();
    const parser = createSseParser(sink.handlers);

    parser.feed(': keepalive\n\n');
    parser.feed('\n\n\n');
    parser.feed(text('after the noise'));
    parser.feed('event: message\ndata: [DONE]\n\n');
    parser.feed(done());
    parser.end();

    expect(sink.texts).toEqual(['after the noise']);
    expect(sink.dones).toHaveLength(1);
    expect(sink.errors).toEqual([]);
  });

  it('skips an event whose JSON is malformed and keeps reading', () => {
    // One unreadable event is not a reason to throw away the rest of an
    // answer the user is already watching arrive. It is also not a reason to
    // let a SyntaxError out of the parser: the caller is a stream pump with
    // nowhere sensible to catch it.
    const sink = spy();
    const parser = createSseParser(sink.handlers);

    parser.feed(text('before'));
    parser.feed('data: {"type":"text_delta","text":\n\n');
    parser.feed(text('after'));
    parser.feed(done());
    parser.end();

    expect(sink.texts).toEqual(['before', 'after']);
    expect(sink.dones).toHaveLength(1);
    expect(sink.errors).toEqual([]);
  });

  it('reports an error event and stops reading, because none follows it', () => {
    // The proxy's contract: an `error` event is terminal and no `done` comes
    // after it. Anything still on the wire behind one is a leftover from an
    // upstream that had not noticed yet, and acting on it would let a failed
    // turn quietly finish as a successful one.
    const sink = spy();
    const parser = createSseParser(sink.handlers);

    parser.feed(text('partial answer'));
    parser.feed(line({ type: 'error', message: 'upstream 429: rate limited' }));
    parser.feed(text('should never arrive'));
    parser.feed(done());
    parser.end();

    expect(sink.texts).toEqual(['partial answer']);
    expect(sink.errors).toEqual(['upstream 429: rate limited']);
    expect(sink.dones).toEqual([]);
  });

  it('still names an error event that arrives without a message', () => {
    const sink = spy();
    const parser = createSseParser(sink.handlers);

    parser.feed(line({ type: 'error' }));
    parser.end();

    expect(sink.errors).toHaveLength(1);
    expect(sink.errors[0]).toMatch(/\S/);
  });

  it('flushes a final event that arrived without its trailing blank line', () => {
    const sink = spy();
    const parser = createSseParser(sink.handlers);

    parser.feed(text('all of it'));
    parser.feed(done().trimEnd());
    parser.end();

    expect(sink.texts).toEqual(['all of it']);
    expect(sink.dones).toHaveLength(1);
    expect(sink.errors).toEqual([]);
  });

  it('treats a stream that stops before `done` as a failure, not an empty success', () => {
    // This is what a dropped connection, a killed server, or a proxy timeout
    // looks like from here: text arrives, then nothing. The turn is NOT
    // finished, and reporting silence as a completed answer would hand the
    // caller a plausible-looking half of one.
    const sink = spy();
    const parser = createSseParser(sink.handlers);

    parser.feed(text('the first half of an ans'));
    parser.end();

    expect(sink.texts).toEqual(['the first half of an ans']);
    expect(sink.dones).toEqual([]);
    expect(sink.errors).toHaveLength(1);
    expect(sink.errors[0]).toMatch(/without|incomplete|ended/i);
  });

  it('reports nothing extra when the stream already ended, however it ended', () => {
    // `end()` runs in a `finally`, so it also runs after an error the caller
    // has already been told about. One failure must not be reported twice,
    // and a finished turn must not be followed by a spurious complaint.
    const afterDone = spy();
    const doneParser = createSseParser(afterDone.handlers);
    doneParser.feed(done());
    doneParser.end();
    doneParser.end();
    expect(afterDone.errors).toEqual([]);

    const afterError = spy();
    const errorParser = createSseParser(afterError.handlers);
    errorParser.feed(line({ type: 'error', message: 'upstream 500' }));
    errorParser.end();
    errorParser.end();
    expect(afterError.errors).toEqual(['upstream 500']);
  });
});

/**
 * `wire.ts` is otherwise pure type declarations, so its one function is tested
 * here rather than in a test file that would hold nothing else.
 */
describe('tool-call arguments off the wire', () => {
  it('recognises the sentinel the server substitutes for unparseable arguments', () => {
    // What a tool call cut off by the token cap actually looks like: the id
    // and name are fine, the stop reason is an unremarkable `tool_use`, and
    // the arguments are this. Dispatching it calls the tool with `undefined`
    // for every parameter.
    expect(isTruncatedToolArguments({ __parse_error__: '{"node_type": "Con' })).toBe(true);
  });

  it('leaves ordinary arguments alone', () => {
    expect(isTruncatedToolArguments({ node_type: 'Conv2d', params: { kernel: 3 } })).toBe(false);
    // A tool that takes no arguments is a normal, complete tool call.
    expect(isTruncatedToolArguments({})).toBe(false);
    expect(isTruncatedToolArguments(undefined)).toBe(false);
  });
});
