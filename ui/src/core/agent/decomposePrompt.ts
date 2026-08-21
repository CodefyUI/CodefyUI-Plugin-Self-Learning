/**
 * What the model is asked for, and how little that is.
 *
 * By the time this prompt is built the graph already exists, has been
 * validated, and has actually run. So the model is not asked to build
 * anything: it is asked to GROUP the nodes of a working graph into steps and
 * to write the prose around them. It is not asked for graph operations
 * (`core/lesson/derive.ts` reads those off the proven graph) and it is not
 * asked for the order (`core/lesson/order.ts` computes that from the
 * topology). Everything it is not asked for is something it cannot get wrong.
 */
import type { CheckIssue } from '../lesson/checks';
import type { NodeRef } from '../lesson/types';
import type { ToolSpec } from '../llm/wire';

export interface DecomposeContext {
  /** The teacher's own words, verbatim, in whatever language they typed. */
  problem: string;
  locale: 'zh-TW' | 'en';
  audience?: string;
  /** ref -> node type, in canonical order. The model sees ONLY this. */
  nodes: { ref: NodeRef; nodeType: string; params: Record<string, unknown> }[];
  /** ref pairs, so the model can describe what feeds what. */
  edges: { source: NodeRef; sourceHandle: string; target: NodeRef; targetHandle: string }[];
}

/**
 * How each locale is named to the model, and what it is told to do about the
 * English behind a technical term.
 *
 * A student meeting "convolution" for the first time needs the English once,
 * because every library, error message and paper they will meet afterwards is
 * in English. Needing it a second time means the first mention did not stick,
 * and the fix for that is better prose rather than another parenthesis.
 */
const LANGUAGE: Record<DecomposeContext['locale'], string> = {
  'zh-TW': 'Traditional Chinese as written in Taiwan (zh-TW)',
  en: 'English (en)',
};

/**
 * The rules, stated to the model in the same words the checks are written in.
 *
 * Each numbered rule corresponds to a predicate in `core/lesson/checks.ts`. A
 * rule the model is never told about is a rule it can only satisfy by luck,
 * and each lucky miss costs a repair round trip - so the prompt and the checks
 * are deliberately two statements of one thing.
 */
export function buildDecomposeSystemPrompt(ctx: DecomposeContext): string {
  const language = LANGUAGE[ctx.locale];

  return [
    'You are helping a teacher turn a node graph that already works into a',
    'step-by-step lesson a student can rebuild from an empty canvas.',
    '',
    'The graph has already been validated and run. It is correct. Your job is',
    'to decide which nodes are introduced together as one teaching step, and to',
    'write the prose around them.',
    '',
    'WHAT YOU ARE NOT ASKED FOR',
    '- You do not choose the order. The order is computed from the wiring and',
    '  is given to you below; keep to it.',
    '- You do not write graph operations. Every add, connect and parameter is',
    '  read off the working graph after you answer, so a step is fully',
    '  described by the refs you put in it.',
    '',
    'RULES (each one is checked mechanically before your answer is used)',
    '1. You must not invent nodes. Every ref you write must be one of the refs',
    '   listed below, spelled exactly as it is spelled there.',
    '2. Cover every ref exactly once. Every ref belongs to exactly one step,',
    '   and no ref may be left out - a ref in no step is a node the student',
    '   never builds.',
    "3. Each step's refs must be contiguous in the order given: a step takes a",
    '   run of consecutive entries from that list, never a selection that',
    '   reaches past one it does not introduce.',
    '4. Never describe a node that a later step introduces. Write each step as',
    '   if the canvas held only the steps up to it, because when the student',
    '   reads it that is all it will hold.',
    '',
    'HOW TO WRITE IT',
    `- Write every human-readable field in ${language}.`,
    '- Give a technical term its English in parentheses on first use only. Once',
    '  a term has been introduced, use it plainly for the rest of the lesson.',
    '- Explain why a node is there before explaining what its parameters say.',
    '  A student who knows why can guess the parameters; one who only knows the',
    '  parameters has learned nothing that transfers.',
    '- Three to twelve steps. A step introducing one node is fine; a step that',
    '  drops half the graph in at once is not.',
    '',
    'CHECKPOINTS',
    "- 'skip': nothing to check yet.",
    "- 'validate': the graph so far should be structurally sound.",
    "- 'may-fail': the graph is deliberately incomplete here and running it",
    '  reports an error. Say why in mayFailBecause - the error message is',
    '  teaching material, not a defect.',
    "- 'run': a milestone the student actually executes. Use it sparingly, for",
    '  the moments where something visibly happens.',
  ].join('\n');
}

/**
 * The most of a parameter value the model is shown.
 *
 * A `SequentialModel` carries its entire inner network as one JSON string --
 * 1.5 KB of it in the MNIST fixture, longer than every other node put
 * together. Sent whole it crowds out the part of the prompt that matters, and
 * it invites the model to narrate internals the student cannot see on the
 * canvas. What the lesson needs to say about that node is that it is there and
 * roughly what shape it is, and the head of the value carries that.
 */
const MAX_PARAM_CHARS = 120;

/**
 * The graph, as the model is allowed to see it: refs, types, parameters, and
 * which handle feeds which.
 *
 * Real node ids never appear. The model answers in refs, the checks are in
 * refs, and the lesson document is in refs, so an id in the prompt could only
 * ever come back as an id in an answer that nothing downstream can resolve.
 */
export function buildDecomposeUserMessage(ctx: DecomposeContext): string {
  const lines: string[] = [];

  lines.push("THE PROBLEM, IN THE TEACHER'S OWN WORDS");
  lines.push(ctx.problem);
  lines.push('');
  lines.push('AUDIENCE');
  lines.push(
    ctx.audience
      // The teacher's description is used verbatim rather than summarised,
      // because "second-year students who have written Python but never
      // trained anything" says more about the register than any label could.
      ?? 'Not stated. Write for a beginner who can program a little but has not '
        + 'built one of these before, and say who you assumed in the audience field.',
  );
  lines.push('');

  lines.push('THE NODES, IN THE ORDER THE LESSON MUST INTRODUCE THEM');
  ctx.nodes.forEach((node, index) => {
    const params = describeParams(node.params);
    lines.push(`${index + 1}. ${node.ref} : ${node.nodeType}${params ? `  ${params}` : ''}`);
  });
  lines.push('');

  lines.push('THE WIRING (source.handle -> target.handle)');
  if (ctx.edges.length === 0) {
    lines.push('(none)');
  } else {
    for (const edge of ctx.edges) {
      // A trigger edge is control flow rather than data, and it is the one an
      // explanation most often gets wrong, so it is labelled rather than left
      // to be inferred from the handle name.
      const kind = edge.sourceHandle === 'trigger' ? '   [trigger, not data]' : '';
      lines.push(
        `${edge.source}.${edge.sourceHandle} -> ${edge.target}.${edge.targetHandle}${kind}`,
      );
    }
  }
  lines.push('');
  lines.push(
    `Group these ${ctx.nodes.length} nodes into steps and call the tool once with the result.`,
  );

  return lines.join('\n');
}

/**
 * A step id, and a goal id, as a slug.
 *
 * The id becomes a filename inside the lesson archive and an anchor in the
 * rendered HTML, so it has to survive both without escaping. Forty-eight
 * characters is generous for `step-03-conv-block` and short enough that a
 * path built from several of them stays under the Windows limit.
 */
const SLUG_PATTERN = '^[a-z0-9][a-z0-9-]{0,47}$';

/**
 * The single tool the model may call, and the only shape an answer can take.
 *
 * Everything the schema does NOT contain is as deliberate as what it does. It
 * cannot express a node type, a port, a parameter, a position or an order, so
 * a hallucinated one has nowhere to go; the grouping is refs and the rest is
 * prose. `setParams` and `expectedMetrics` exist on `PlanDraftStep` and are
 * absent here on purpose too: deferring a parameter reshapes what the student
 * builds, and a metric bound is a number a lesson will be judged against, so
 * both are the plugin's to decide rather than the model's to guess.
 *
 * `additionalProperties: false` at every level is what makes that hold. A
 * provider that enforces the schema refuses the invented field outright, and
 * one that does not leaves it to `parsePlanDraft`, which ignores it.
 */
export const DECOMPOSE_TOOL: ToolSpec = {
  name: 'submit_lesson_plan',
  description:
    'Submit the lesson plan: a grouping of the graph nodes into teaching steps, '
    + 'plus the prose that surrounds them. Call this exactly once, with the whole '
    + 'plan. You group nodes and write text; you never write graph operations, and '
    + 'the order of the nodes is given to you rather than chosen by you.',
  input_schema: {
    type: 'object',
    properties: {
      title: { type: 'string' },
      problemRestated: { type: 'string' },
      audience: { type: 'string' },
      // A whole number of minutes, bounded by what a lesson can actually be:
      // under five minutes is not a lesson, and past three hours nobody
      // finishes it in one sitting.
      estimatedMinutes: { type: 'integer', minimum: 5, maximum: 180 },
      prerequisites: { type: 'array', items: { type: 'string' } },
      goals: {
        type: 'array',
        minItems: 1,
        maxItems: 6,
        items: {
          type: 'object',
          properties: {
            id: { type: 'string', pattern: SLUG_PATTERN },
            text: { type: 'string' },
            // Step ids, so the renderer can cross-link a goal to the steps
            // that deliver it. Ids rather than indices: a repair that splits a
            // step renumbers every index after it and would silently
            // re-point every goal.
            steps: { type: 'array', items: { type: 'string' }, minItems: 1 },
          },
          required: ['id', 'text', 'steps'],
          additionalProperties: false,
        },
      },
      steps: {
        type: 'array',
        minItems: 3,
        maxItems: 12,
        items: {
          type: 'object',
          properties: {
            id: { type: 'string', pattern: SLUG_PATTERN },
            title: { type: 'string' },
            summary: { type: 'string' },
            body: { type: 'string' },
            refs: { type: 'array', items: { type: 'string' }, minItems: 1 },
            checkpoint: { type: 'string', enum: ['skip', 'validate', 'may-fail', 'run'] },
            mayFailBecause: { type: 'string' },
            expectedCanvas: { type: 'string' },
            terms: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  zh: { type: 'string' },
                  en: { type: 'string' },
                  gloss: { type: 'string' },
                },
                required: ['zh', 'en', 'gloss'],
                additionalProperties: false,
              },
            },
          },
          required: [
            'id',
            'title',
            'summary',
            'body',
            'refs',
            'checkpoint',
            'expectedCanvas',
            'terms',
          ],
          additionalProperties: false,
        },
      },
      exercise: {
        type: 'object',
        properties: {
          // Two to four, exactly as `Exercise` in core/lesson/types.ts
          // promises. One gap is not an exercise and five is a rebuild.
          removeRefs: { type: 'array', items: { type: 'string' }, minItems: 2, maxItems: 4 },
          brief: { type: 'string' },
          // hints[i] belongs to removeRefs[i]. JSON Schema cannot say "the
          // same length as that array", so the pairing is stated in the
          // description and checked nowhere - a mismatch costs a missing
          // hint rather than a broken lesson.
          hints: { type: 'array', items: { type: 'string' } },
          // Open-keyed: one sentence per removed ref, keyed by the ref. The
          // keys are refs the model was given, so they cannot be enumerated
          // in a schema that has to be built before the graph is known.
          rationales: { type: 'object', additionalProperties: { type: 'string' } },
        },
        required: ['removeRefs', 'brief', 'hints', 'rationales'],
        additionalProperties: false,
      },
    },
    required: [
      'title',
      'problemRestated',
      'audience',
      'estimatedMinutes',
      'prerequisites',
      'goals',
      'steps',
      'exercise',
    ],
    additionalProperties: false,
  },
};

/**
 * The follow-up turn, kept as narrow as the failure allows.
 *
 * This is the thing that makes the loop converge. Handing a model its whole
 * decomposition back with "there were problems" invites it to rewrite the
 * parts that were already right; the rewrite then fails a different check, and
 * two attempts later the lesson is no closer. So the caller repairs the
 * GROUPING deterministically first -- topology already knows where a node
 * belongs -- and this message asks for one thing only: prose for the steps
 * whose membership that repair changed.
 *
 * `changedSteps` may be empty, and that is a different message rather than a
 * degenerate one. A grouping can fail on prose alone, and telling a model that
 * steps moved when nothing moved would have it rewrite steps that were fine.
 *
 * Step numbers are 0-based throughout, and the message says so. Every issue
 * message quoted here was written by `checks.ts` against the index of the
 * steps array; renumbering to 1-based for readability would leave the model
 * holding two numbering schemes for the same step with nothing to tell them
 * apart.
 */
export function buildRepairMessage(issues: CheckIssue[], changedSteps: number[]): string {
  const lines: string[] = [];

  lines.push('Your plan did not pass the checks. Step numbers below are 0-based,');
  lines.push('counted from zero in the order of the steps array you sent.');
  lines.push('');
  lines.push('WHAT THE CHECKS FOUND');
  for (const issue of issues) lines.push(`- [${issue.code}] ${issue.message}`);
  lines.push('');

  if (changedSteps.length > 0) {
    const named = formatSteps(changedSteps);
    lines.push(
      `The grouping has been corrected for you: ${named} now hold different nodes`,
    );
    lines.push('than they did. The corrected refs are in the tool result above.');
    lines.push('');
    lines.push('WHAT TO SEND BACK');
    lines.push(
      `Call the tool again with the whole plan, but change only ${named}: rewrite`,
    );
    lines.push('their title, summary, body, expectedCanvas and terms to describe the');
    lines.push('nodes they now hold. Keep their refs exactly as corrected, and keep');
    lines.push('every other step - and every top-level field - unchanged, word for');
    lines.push('word. Do not renumber, split, merge or reorder anything.');
  } else {
    lines.push('The grouping itself could not be corrected automatically, so nothing');
    lines.push('has been changed for you.');
    lines.push('');
    lines.push('WHAT TO SEND BACK');
    lines.push('Call the tool again with the whole plan, changing only what is needed');
    lines.push('to fix the problems listed above. Leave every other step, and every');
    lines.push('top-level field, unchanged word for word.');
  }

  return lines.join('\n');
}

/** "step 2", "steps 2 and 3", "steps 2, 3 and 5" - so the ask reads as English. */
function formatSteps(steps: number[]): string {
  const unique = [...new Set(steps)].sort((a, b) => a - b);
  if (unique.length === 0) return 'no steps';
  if (unique.length === 1) return `step ${unique[0]}`;
  const last = unique[unique.length - 1];
  return `steps ${unique.slice(0, -1).join(', ')} and ${last}`;
}

/** `{a: 1, b: "x"}` as `a=1 b="x"`, with anything oversized cut down. */
function describeParams(params: Record<string, unknown>): string {
  const parts: string[] = [];
  for (const [key, value] of Object.entries(params)) {
    parts.push(`${key}=${describeValue(value)}`);
  }
  return parts.join(' ');
}

function describeValue(value: unknown): string {
  // JSON rather than String(): it is the only rendering where a string is
  // visibly a string, and the model has to be able to tell "64" from 64 when
  // it writes about what a parameter says.
  let text: string;
  try {
    text = JSON.stringify(value) ?? String(value);
  } catch {
    // A circular or otherwise unserialisable parameter is not worth failing a
    // whole lesson over; the model only needs to know the key exists.
    return '(unprintable)';
  }
  if (text.length <= MAX_PARAM_CHARS) return text;
  return `${text.slice(0, MAX_PARAM_CHARS)}... (truncated, ${text.length} chars)`;
}
