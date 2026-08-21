/**
 * The trust boundary.
 *
 * Everything above this file is a model's opinion; everything below it is a
 * `LessonPlanDraft` the rest of the pipeline treats as data. Nothing else in
 * the plugin re-checks the shape, so a field this parser waves through is a
 * field that reaches `compileLesson`, the renderer and the archive unexamined.
 *
 * Three rules follow from that, and they are why this is hand-written rather
 * than a one-line cast.
 *
 * NOTHING IS COERCED. A number where a string belongs is a problem, not a
 * `String()` call. Coercion turns a model that misunderstood the schema into a
 * lesson titled "35", and the repair turn that would have caught it never
 * happens.
 *
 * EVERY PROBLEM IS REPORTED, not the first. The problems go back to the model
 * as ONE repair turn, so stopping at the first would spend a round trip per
 * mistake and give the model room to fix one field while breaking another.
 *
 * EVERY PROBLEM NAMES ITS PATH. `steps[2].refs` is actionable, for the model
 * and for the teacher watching it fail; "invalid draft" is not.
 */
import { TOOL_ARGS_PARSE_ERROR_KEY } from '../llm/wire';
import type { LessonPlanDraft, MetricExpectation, PlanDraftStep } from '../lesson/types';

export interface ParseProblem {
  /** Where in the arguments, in JavaScript notation: `steps[2].refs`. */
  path: string;
  message: string;
}

/** The four the compiler knows how to expand. Anything else is a problem. */
const CHECKPOINTS = ['skip', 'validate', 'may-fail', 'run'] as const;

/**
 * Parse what came back from the tool call into a draft, or into every reason
 * it is not one.
 *
 * The two halves of the union are told apart with `Array.isArray`: a
 * `LessonPlanDraft` is an object and the problems are an array, so no
 * discriminant field is needed and neither shape can be mistaken for the
 * other.
 *
 * WHAT IS DEFAULTED, AND WHY IT IS SO LITTLE. Only the three fields
 * `LessonPlanDraft` itself marks optional are allowed to be absent -- a step's
 * `setParams`, `mayFailBecause` and `expectedMetrics` -- and even those are
 * not filled in with a guess: they are left off, exactly as the type permits,
 * and `compileLesson` supplies the one fallback that has an obvious right
 * answer (the sentence a `may-fail` step is described by). Every other field
 * is required by the type, so inventing a value for it here would hide a
 * mistake that one repair turn could have fixed.
 *
 * Unknown keys are IGNORED rather than rejected. The tool schema already says
 * `additionalProperties: false` at every level, so a provider that enforces
 * schemas refuses them upstream; failing the parse for a stray key would cost
 * a round trip and produce no better lesson.
 */
export function parsePlanDraft(args: unknown): LessonPlanDraft | ParseProblem[] {
  if (!isRecord(args)) {
    return [{
      path: '',
      message: `expected the tool arguments to be an object, got ${nameOf(args)}`,
    }];
  }

  // Checked before anything else, and reported alone. When the proxy could not
  // parse the arguments there are no fields left to complain about, and a list
  // of twenty "missing" problems would bury the one fact that matters: the
  // answer was cut off, so the fix is a shorter answer rather than a corrected
  // one.
  if (TOOL_ARGS_PARSE_ERROR_KEY in args) {
    return [{
      path: '',
      message:
        'the tool arguments were truncated before they could be parsed, so the plan is '
        + 'incomplete; send the plan again with fewer steps and shorter bodies',
    }];
  }

  const problems: ParseProblem[] = [];

  // Field order here is the order the problems come out in, which is the order
  // the model reads them in. Top-level fields first, then each step in turn,
  // so the list reads down the document rather than jumping about.
  const title = readString(args.title, 'title', problems);
  const problemRestated = readString(args.problemRestated, 'problemRestated', problems);
  const audience = readString(args.audience, 'audience', problems);
  const estimatedMinutes = readNumber(args.estimatedMinutes, 'estimatedMinutes', problems);
  const prerequisites = readStringArray(args.prerequisites, 'prerequisites', problems);
  const goals = readGoals(args.goals, problems);
  const steps = readSteps(args.steps, problems);
  const exercise = readExercise(args.exercise, problems);

  if (problems.length > 0) return problems;

  return {
    title: title!,
    problemRestated: problemRestated!,
    audience: audience!,
    estimatedMinutes: estimatedMinutes!,
    prerequisites: prerequisites!,
    goals: goals!,
    steps: steps!,
    exercise: exercise!,
  };
}

// -- the fields ------------------------------------------------------------

function readGoals(
  value: unknown,
  problems: ParseProblem[],
): LessonPlanDraft['goals'] | undefined {
  const rows = readObjectArray(value, 'goals', problems);
  if (!rows) return undefined;

  const goals: LessonPlanDraft['goals'] = [];
  rows.forEach((row, index) => {
    const at = `goals[${index}]`;
    const id = readString(row.id, `${at}.id`, problems);
    const text = readString(row.text, `${at}.text`, problems);
    // Step IDS, not indices. A repair that splits a step renumbers every index
    // after it, which would silently re-point every goal at the wrong step.
    const steps = readStringArray(row.steps, `${at}.steps`, problems);
    if (id === undefined || text === undefined || steps === undefined) return;
    goals.push({ id, text, steps });
  });
  return goals;
}

function readSteps(value: unknown, problems: ParseProblem[]): PlanDraftStep[] | undefined {
  const rows = readObjectArray(value, 'steps', problems);
  if (!rows) return undefined;

  const steps: PlanDraftStep[] = [];
  rows.forEach((row, index) => {
    const at = `steps[${index}]`;
    const id = readString(row.id, `${at}.id`, problems);
    const title = readString(row.title, `${at}.title`, problems);
    const summary = readString(row.summary, `${at}.summary`, problems);
    const body = readString(row.body, `${at}.body`, problems);
    const refs = readStringArray(row.refs, `${at}.refs`, problems);
    const checkpoint = readCheckpoint(row.checkpoint, `${at}.checkpoint`, problems);
    const setParams = readSetParams(row.setParams, `${at}.setParams`, problems);
    const mayFailBecause = readOptionalString(
      row.mayFailBecause, `${at}.mayFailBecause`, problems,
    );
    const expectedCanvas = readString(row.expectedCanvas, `${at}.expectedCanvas`, problems);
    const expectedMetrics = readMetrics(row.expectedMetrics, `${at}.expectedMetrics`, problems);
    const terms = readTerms(row.terms, `${at}.terms`, problems);

    if (
      id === undefined || title === undefined || summary === undefined || body === undefined
      || refs === undefined || checkpoint === undefined || expectedCanvas === undefined
      || terms === undefined
    ) return;

    const step: PlanDraftStep = {
      id, title, summary, body, refs, checkpoint, expectedCanvas, terms,
    };
    // Assigned only when present, so a step that did not defer any parameter
    // has no `setParams` key at all rather than an empty array that reads as a
    // deliberate "nothing deferred here".
    if (setParams) step.setParams = setParams;
    if (mayFailBecause !== undefined) step.mayFailBecause = mayFailBecause;
    if (expectedMetrics) step.expectedMetrics = expectedMetrics;
    steps.push(step);
  });
  return steps;
}

function readTerms(
  value: unknown,
  path: string,
  problems: ParseProblem[],
): PlanDraftStep['terms'] | undefined {
  const rows = readObjectArray(value, path, problems);
  if (!rows) return undefined;

  const terms: PlanDraftStep['terms'] = [];
  rows.forEach((row, index) => {
    const at = `${path}[${index}]`;
    const zh = readString(row.zh, `${at}.zh`, problems);
    const en = readString(row.en, `${at}.en`, problems);
    const gloss = readString(row.gloss, `${at}.gloss`, problems);
    if (zh === undefined || en === undefined || gloss === undefined) return;
    terms.push({ zh, en, gloss });
  });
  return terms;
}

function readSetParams(
  value: unknown,
  path: string,
  problems: ParseProblem[],
): PlanDraftStep['setParams'] | undefined {
  if (value === undefined) return undefined;
  const rows = readObjectArray(value, path, problems);
  if (!rows) return undefined;

  const deferred: NonNullable<PlanDraftStep['setParams']> = [];
  rows.forEach((row, index) => {
    const at = `${path}[${index}]`;
    const ref = readString(row.ref, `${at}.ref`, problems);
    const keys = readStringArray(row.keys, `${at}.keys`, problems);
    if (ref === undefined || keys === undefined) return;
    deferred.push({ ref, keys });
  });
  return deferred;
}

function readMetrics(
  value: unknown,
  path: string,
  problems: ParseProblem[],
): MetricExpectation[] | undefined {
  if (value === undefined) return undefined;
  const rows = readObjectArray(value, path, problems);
  if (!rows) return undefined;

  const metrics: MetricExpectation[] = [];
  rows.forEach((row, index) => {
    const at = `${path}[${index}]`;
    const name = readString(row.name, `${at}.name`, problems);
    const min = readOptionalNumber(row.min, `${at}.min`, problems);
    const max = readOptionalNumber(row.max, `${at}.max`, problems);
    const note = readOptionalString(row.note, `${at}.note`, problems);
    if (name === undefined) return;
    const metric: MetricExpectation = { name };
    if (min !== undefined) metric.min = min;
    if (max !== undefined) metric.max = max;
    if (note !== undefined) metric.note = note;
    metrics.push(metric);
  });
  return metrics;
}

function readExercise(
  value: unknown,
  problems: ParseProblem[],
): LessonPlanDraft['exercise'] | undefined {
  if (value === undefined) {
    problems.push({ path: 'exercise', message: 'is required and was not sent' });
    return undefined;
  }
  if (!isRecord(value)) {
    problems.push({ path: 'exercise', message: `expected an object, got ${nameOf(value)}` });
    return undefined;
  }

  const removeRefs = readStringArray(value.removeRefs, 'exercise.removeRefs', problems);
  const brief = readString(value.brief, 'exercise.brief', problems);
  const hints = readStringArray(value.hints, 'exercise.hints', problems);
  const rationales = readStringMap(value.rationales, 'exercise.rationales', problems);

  if (
    removeRefs === undefined || brief === undefined || hints === undefined
    || rationales === undefined
  ) return undefined;
  return { removeRefs, brief, hints, rationales };
}

// -- the primitives --------------------------------------------------------

function readString(
  value: unknown,
  path: string,
  problems: ParseProblem[],
): string | undefined {
  if (value === undefined) {
    problems.push({ path, message: 'is required and was not sent' });
    return undefined;
  }
  if (typeof value !== 'string') {
    problems.push({ path, message: `expected a string, got ${nameOf(value)}` });
    return undefined;
  }
  return value;
}

function readOptionalString(
  value: unknown,
  path: string,
  problems: ParseProblem[],
): string | undefined {
  if (value === undefined) return undefined;
  return readString(value, path, problems);
}

function readNumber(
  value: unknown,
  path: string,
  problems: ParseProblem[],
): number | undefined {
  if (value === undefined) {
    problems.push({ path, message: 'is required and was not sent' });
    return undefined;
  }
  // NaN and Infinity are numbers to `typeof` and nonsense to a reader, and
  // they survive JSON only as the result of something having gone wrong.
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    problems.push({ path, message: `expected a finite number, got ${nameOf(value)}` });
    return undefined;
  }
  return value;
}

function readOptionalNumber(
  value: unknown,
  path: string,
  problems: ParseProblem[],
): number | undefined {
  if (value === undefined) return undefined;
  return readNumber(value, path, problems);
}

function readStringArray(
  value: unknown,
  path: string,
  problems: ParseProblem[],
): string[] | undefined {
  if (value === undefined) {
    problems.push({ path, message: 'is required and was not sent' });
    return undefined;
  }
  if (!Array.isArray(value)) {
    problems.push({ path, message: `expected an array of strings, got ${nameOf(value)}` });
    return undefined;
  }
  // Every bad element is named, not just the first: they are all going back in
  // the same repair turn, and a model told about one of three will send back
  // two.
  const before = problems.length;
  value.forEach((entry, index) => {
    if (typeof entry !== 'string') {
      problems.push({
        path: `${path}[${index}]`,
        message: `expected a string, got ${nameOf(entry)}`,
      });
    }
  });
  if (problems.length > before) return undefined;
  return value as string[];
}

function readObjectArray(
  value: unknown,
  path: string,
  problems: ParseProblem[],
): Record<string, unknown>[] | undefined {
  if (value === undefined) {
    problems.push({ path, message: 'is required and was not sent' });
    return undefined;
  }
  if (!Array.isArray(value)) {
    problems.push({ path, message: `expected an array, got ${nameOf(value)}` });
    return undefined;
  }
  const rows: Record<string, unknown>[] = [];
  let ok = true;
  value.forEach((entry, index) => {
    if (!isRecord(entry)) {
      problems.push({
        path: `${path}[${index}]`,
        message: `expected an object, got ${nameOf(entry)}`,
      });
      ok = false;
      return;
    }
    rows.push(entry);
  });
  return ok ? rows : undefined;
}

/** ref -> one sentence. Open-keyed, because the keys are the graph's refs. */
function readStringMap(
  value: unknown,
  path: string,
  problems: ParseProblem[],
): Record<string, string> | undefined {
  if (value === undefined) {
    problems.push({ path, message: 'is required and was not sent' });
    return undefined;
  }
  if (!isRecord(value)) {
    problems.push({ path, message: `expected an object, got ${nameOf(value)}` });
    return undefined;
  }
  const before = problems.length;
  const out: Record<string, string> = {};
  for (const [key, entry] of Object.entries(value)) {
    if (typeof entry !== 'string') {
      problems.push({ path: `${path}.${key}`, message: `expected a string, got ${nameOf(entry)}` });
      continue;
    }
    out[key] = entry;
  }
  return problems.length > before ? undefined : out;
}

function readCheckpoint(
  value: unknown,
  path: string,
  problems: ParseProblem[],
): PlanDraftStep['checkpoint'] | undefined {
  if (value === undefined) {
    problems.push({ path, message: 'is required and was not sent' });
    return undefined;
  }
  if (typeof value !== 'string' || !CHECKPOINTS.includes(value as PlanDraftStep['checkpoint'])) {
    problems.push({
      path,
      message: `expected one of ${CHECKPOINTS.map((c) => `'${c}'`).join(', ')}, got ${
        typeof value === 'string' ? `'${value}'` : nameOf(value)
      }`,
    });
    return undefined;
  }
  return value as PlanDraftStep['checkpoint'];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  // Arrays are objects too, and an array sent where an object belongs is a
  // mistake worth naming as itself rather than as a pile of missing fields.
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** A value named the way an error message can use it: `a string`, `null`. */
function nameOf(value: unknown): string {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'an array';
  return `a ${typeof value}`;
}
