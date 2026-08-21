import { describe, expect, it } from 'vitest';
import { decomposeGraph, type DecomposeDeps } from './decomposePhase';
import { DECOMPOSE_TOOL } from '../core/agent/decomposePrompt';
import { compileLesson } from '../core/lesson/compile';
import type { ChatBody, ChatTurn } from '../core/llm/wire';
import type { LlmPort } from '../host/hostLlm';
import type { SerializedGraph } from '../sdk/types';
import graphJson from '../fixtures/mnist-cnn.graph.json';
import partitionJson from '../fixtures/mnist-cnn.partition.json';

const GRAPH = graphJson as unknown as SerializedGraph;

/** The hand-written draft, which is what a perfect first answer looks like. */
function goodPlan(): Record<string, unknown> {
  const { _comment, ...plan } = structuredClone(partitionJson) as Record<string, unknown>;
  void _comment;
  return plan;
}

/** One finished turn that calls the tool with `args`. */
function turnCalling(args: Record<string, unknown>): ChatTurn {
  return {
    message: {
      role: 'assistant',
      content: '',
      tool_calls: [{ id: 'call-1', name: DECOMPOSE_TOOL.name, arguments: args }],
    },
    toolCalls: [{ id: 'call-1', name: DECOMPOSE_TOOL.name, arguments: args }],
    stopReason: 'tool_use',
    usage: { input_tokens: 900, output_tokens: 1800 },
    truncated: false,
    unparseableToolArguments: false,
  };
}

/**
 * A port that hands back prepared turns and remembers what it was asked.
 *
 * Never a real one, and not only because a test cannot depend on a network: a
 * real model answers differently every run, so the repair loop - the part most
 * worth testing - could never be pinned to a specific first mistake.
 */
function fakeLlm(turns: ChatTurn[]) {
  const bodies: ChatBody[] = [];
  const port: LlmPort = {
    async chat(body, _handlers, signal) {
      bodies.push(structuredClone(body));
      if (signal?.aborted) throw new Error('the caller aborted the request');
      const next = turns.shift();
      if (!next) throw new Error('the phase asked for more turns than the test prepared');
      return next;
    },
    async listModels() {
      throw new Error('the decompose phase does not list models');
    },
    async codexStatus() {
      throw new Error('the decompose phase does not check codex status');
    },
  };
  return { port, bodies };
}

function deps(turns: ChatTurn[], extra: Partial<DecomposeDeps> = {}) {
  const llm = fakeLlm(turns);
  return {
    llm,
    all: { llm: llm.port, provider: 'anthropic', model: 'claude-x', ...extra } as DecomposeDeps,
  };
}

const CTX = { problem: 'Teach my class to train a small CNN on MNIST.', locale: 'zh-TW' } as const;

describe('the decompose phase', () => {
  it('turns one good answer into a draft that compiles with no issues', async () => {
    // The contract of the whole phase, in one assertion: what it returns is a
    // draft the compiler accepts, because a draft that compiles is a lesson
    // that can be derived, replayed and photographed.
    const { llm, all } = deps([turnCalling(goodPlan())]);

    const result = await decomposeGraph(GRAPH, CTX, all);

    expect(result.attempts).toBe(1);
    expect(result.issues).toEqual([]);
    expect(llm.bodies).toHaveLength(1);

    const compiled = compileLesson({ graph: GRAPH, draft: result.draft });
    expect(compiled.issues).toEqual([]);
    expect(compiled.steps).toHaveLength(6);
  });

  it('shows the model the refs in canonical order, and nothing else about the graph', async () => {
    const { llm, all } = deps([turnCalling(goodPlan())], {
      apiKey: 'sk-test', baseUrl: 'https://example.invalid/v1',
    });

    await decomposeGraph(GRAPH, CTX, all);

    const body = llm.bodies[0]!;
    expect(body.provider).toBe('anthropic');
    expect(body.model).toBe('claude-x');
    expect(body.api_key).toBe('sk-test');
    expect(body.base_url).toBe('https://example.invalid/v1');
    expect(body.tools).toEqual([DECOMPOSE_TOOL]);
    expect(body.messages.map((m) => m.role)).toEqual(['system', 'user']);

    const user = body.messages[1]!.content as string;
    const order = ['start', 'dataset', 'dataloader', 'sequentialmodel', 'loss', 'optimizer',
      'trainingloop', 'visualize'];
    const positions = order.map((ref) => user.indexOf(` ${ref} :`));
    expect(positions.every((at) => at > 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);

    // Real node ids are minted per session and mean nothing in a lesson, so
    // the model must never see one: an id in the prompt comes back as an id in
    // the answer, and nothing downstream can resolve it.
    expect(user).not.toContain('train_loop');
    expect(user).toContain('trainingloop');
  });

  it('fixes an out-of-order grouping itself, then asks only for the moved prose', async () => {
    // The optimizer needs the model, which arrives two steps later, so the
    // plan cannot be built in the order it was written. Topology already knows
    // where the node belongs; spending a model turn to be told that would be
    // slower AND would let the model change the node set while it was in
    // there.
    const bad = goodPlan();
    const steps = bad.steps as Record<string, unknown>[];
    steps[1]!.refs = ['dataloader', 'optimizer'];
    steps[3]!.refs = ['loss'];

    const { llm, all } = deps([turnCalling(bad), turnCalling(goodPlan())]);

    const result = await decomposeGraph(GRAPH, CTX, all);

    expect(result.attempts).toBe(2);
    expect(result.issues).toEqual([]);
    expect(compileLesson({ graph: GRAPH, draft: result.draft }).issues).toEqual([]);

    const second = llm.bodies[1]!;
    expect(second.messages.map((m) => m.role)).toEqual([
      'system', 'user', 'assistant', 'tool', 'user',
    ]);

    // The corrected grouping travels as the tool's result - it is the answer
    // to the call the model made - while the instruction travels as prose.
    const corrected = JSON.parse(second.messages[3]!.content as string);
    expect(corrected.steps[1]).toEqual({ index: 1, refs: ['dataloader'], rewrite: true });
    // Step 3 lost a node to the model's mistake and gets it back, so its prose
    // now covers two nodes where it described one: it is flagged as well.
    expect(corrected.steps[3]).toEqual({ index: 3, refs: ['loss', 'optimizer'], rewrite: true });
    // The point of repairing first: the steps that were right are left alone.
    expect(corrected.steps.filter((s: { rewrite: boolean }) => s.rewrite)).toHaveLength(2);
    expect(corrected.steps[0]).toEqual({ index: 0, refs: ['start', 'dataset'], rewrite: false });

    const instruction = second.messages[4]!.content as string;
    expect(instruction).toMatch(/steps 1 and 3\b/);
    expect(instruction).toMatch(/prefix-closure/);
  });

  it('refuses a turn that ran out of tokens, however complete the plan looks', async () => {
    // The plan attached to this turn passes every check. It is refused anyway:
    // both adapters collapse a length-limit stop into an ordinary "end", so a
    // lesson missing its last three steps is indistinguishable from a finished
    // one except by this flag. Acting on it is how a teacher ends up handing
    // out a lesson that stops mid-sentence with nothing saying so.
    const { llm, all } = deps([{ ...turnCalling(goodPlan()), truncated: true }]);

    await expect(decomposeGraph(GRAPH, CTX, all)).rejects.toThrow(/truncat|cut off|ran out/i);
    expect(llm.bodies).toHaveLength(1);
  });

  it('refuses a turn whose tool arguments did not survive the trip', async () => {
    const turn = turnCalling(goodPlan());
    const { llm, all } = deps([{ ...turn, unparseableToolArguments: true }]);

    await expect(decomposeGraph(GRAPH, CTX, all)).rejects.toThrow(/argument/i);
    expect(llm.bodies).toHaveLength(1);
  });

  it('asks the model plainly when the repair cannot fix it', async () => {
    // A ref that is in no step at all is not an ordering mistake, so no amount
    // of reordering answers it. repairGrouping says as much by changing
    // nothing, and the follow-up must not then claim that steps moved.
    const bad = goodPlan();
    (bad.steps as Record<string, unknown>[])[5]!.refs = [];

    const { llm, all } = deps([turnCalling(bad), turnCalling(goodPlan())]);

    const result = await decomposeGraph(GRAPH, CTX, all);

    expect(result.attempts).toBe(2);
    expect(result.issues).toEqual([]);

    const instruction = llm.bodies[1]!.messages.at(-1)!.content as string;
    expect(instruction).toContain("No step introduces 'visualize'");
    expect(instruction).not.toMatch(/moved|now hold/i);
  });

  it('gives up after maxRepairs and hands back the issues, not a broken lesson', async () => {
    // A lesson with a node nobody builds is worse than no lesson: it looks
    // finished. Returning the draft WITH the reasons lets a caller show the
    // teacher what is wrong; throwing would only tell them that something is.
    const bad = goodPlan();
    (bad.steps as Record<string, unknown>[])[5]!.refs = [];

    const { llm, all } = deps([turnCalling(bad), turnCalling(bad), turnCalling(bad)], {
      maxRepairs: 1,
    });

    const result = await decomposeGraph(GRAPH, CTX, all);

    expect(result.attempts).toBe(2);
    expect(llm.bodies).toHaveLength(2);
    expect(result.issues.some((i) => i.refs.includes('visualize'))).toBe(true);
    // The invariant: the issues are exactly what the compiler says about the
    // draft in the same result, so a caller never has to re-derive them.
    expect(compileLesson({ graph: GRAPH, draft: result.draft }).issues).toEqual(result.issues);
  });

  it('does not ask at all once the caller has aborted', async () => {
    const controller = new AbortController();
    controller.abort();
    const { llm, all } = deps([turnCalling(goodPlan())], { signal: controller.signal });

    await expect(decomposeGraph(GRAPH, CTX, all)).rejects.toThrow(/abort/i);
    expect(llm.bodies).toHaveLength(0);
  });

  it('stops before spending another turn when the caller aborts mid-flight', async () => {
    const bad = goodPlan();
    (bad.steps as Record<string, unknown>[])[5]!.refs = [];
    const controller = new AbortController();
    const { llm, all } = deps([turnCalling(bad), turnCalling(goodPlan())], {
      signal: controller.signal,
      onProgress: (event) => {
        if (event.phase === 'repairing') controller.abort();
      },
    });

    await expect(decomposeGraph(GRAPH, CTX, all)).rejects.toThrow(/abort/i);
    expect(llm.bodies).toHaveLength(1);
  });

  it('nudges an answer that never called the tool, and accepts the retry', async () => {
    const silent: ChatTurn = {
      message: { role: 'assistant', content: 'Here is how I would split it...', tool_calls: [] },
      toolCalls: [],
      stopReason: 'end',
      usage: {},
      truncated: false,
      unparseableToolArguments: false,
    };
    const { llm, all } = deps([silent, turnCalling(goodPlan())]);

    const result = await decomposeGraph(GRAPH, CTX, all);

    expect(result.attempts).toBe(2);
    expect(result.issues).toEqual([]);
    // No tool call means no tool result to send: answering a call that was
    // never made is itself a provider error.
    expect(llm.bodies[1]!.messages.map((m) => m.role)).toEqual([
      'system', 'user', 'assistant', 'user',
    ]);
    expect(llm.bodies[1]!.messages.at(-1)!.content).toMatch(/submit_lesson_plan/);
  });

  it('throws when the model never returns a readable plan, because there is none', async () => {
    // Nothing to put in a DecomposeResult: `issues` describes a grouping, and
    // an answer that is not a plan has no grouping to describe.
    const notAPlan = turnCalling({ steps: 'all of them' });
    const { all } = deps([notAPlan, notAPlan], { maxRepairs: 1 });

    await expect(decomposeGraph(GRAPH, CTX, all)).rejects.toThrow(/steps/);
  });

  it('answers every tool call in a turn, including the ones it ignored', async () => {
    // Anthropic rejects a conversation where a tool_use has no tool_result,
    // and the rejection arrives on the NEXT turn as a provider error about the
    // message history - nothing that would point at lessons, tools or this
    // file. Only the first plan is read; the rest are answered and said so.
    const bad = goodPlan();
    (bad.steps as Record<string, unknown>[])[5]!.refs = [];
    const twice = turnCalling(bad);
    twice.toolCalls.push({ id: 'call-2', name: DECOMPOSE_TOOL.name, arguments: goodPlan() });
    twice.message.tool_calls = twice.toolCalls;

    const { llm, all } = deps([twice, turnCalling(goodPlan())]);

    const result = await decomposeGraph(GRAPH, CTX, all);

    expect(result.attempts).toBe(2);
    const answers = llm.bodies[1]!.messages.filter((m) => m.role === 'tool');
    expect(answers.map((m) => m.tool_call_id)).toEqual(['call-1', 'call-2']);
    expect(JSON.parse(answers[1]!.content as string).ignored).toMatch(/first plan/);
  });

  it('reports each phase with the attempt it belongs to', async () => {
    const bad = goodPlan();
    (bad.steps as Record<string, unknown>[])[5]!.refs = [];
    const seen: string[] = [];
    const { all } = deps([turnCalling(bad), turnCalling(goodPlan())], {
      onProgress: (event) => seen.push(`${event.phase}/${event.attempt}`),
    });

    await decomposeGraph(GRAPH, CTX, all);

    expect(seen).toEqual([
      'asking/1', 'checking/1', 'repairing/1', 'asking/2', 'checking/2',
    ]);
  });
});
