/**
 * `lesson.md` — the file a teacher opens, edits, and hands out.
 *
 * Markdown rather than a rendered format because a lesson is not finished when
 * the plugin emits it: a teacher will cut a step, soften a sentence, or add
 * their own aside, and they can only do that to text.
 */
import { annotate } from './glossary';
import type {
  LearningGoal,
  Lesson,
  LessonStep,
  Locale,
  MetricExpectation,
} from '../lesson/types';

export interface MarkdownOptions {
  /** Where the screenshots sit relative to `lesson.md`. */
  assetPath?: string;
}

/**
 * Everything the RENDERER says, in one table per locale.
 *
 * The lesson's own text is already in `lesson.locale`; these are the words
 * around it — the section headings, the labels on a milestone's numbers. They
 * live together so that adding a locale is one object rather than a hunt
 * through the templates, and so a heading can never be left in English above
 * Chinese prose.
 */
const STRINGS = {
  'zh-TW': {
    problem: '這堂課要解決的問題',
    goals: '學習目標',
    goalSteps: (list: string) => `（步驟 ${list}）`,
    listSeparator: '、',
    step: (n: number, title: string) => `步驟 ${n}：${title}`,
    canvas: '畫布應該長這樣',
    labelSeparator: '：',
    metrics: '預期數值',
    recorded: '實際執行結果',
    runSummary: (status: string, seconds: string, numbers: string) =>
      `${status}，花了 ${seconds} 秒。${numbers}`,
    note: (text: string) => `（${text}）`,
    runStatus: {
      succeeded: '成功',
      failed: '失敗',
      cancelled: '被取消',
      interrupted: '被中斷',
      timeout: '逾時',
    },
    notVerified: '這一步沒有通過驗證',
    mayFail: '這一步執行會報錯，這是故意的',
    refusedOp: '操作被拒絕',
    graphCheck: '圖檢查',
    runResult: '執行結果',
    unmet: '沒有達到的預期',
    exercise: '練習',
    hint: (n: number) => `提示 ${n}`,
    files: '檔案',
    starterFile: '起始圖',
    answerKeyFile: '解答說明',
    answerGraphFile: '完整的圖',
  },
  en: {
    problem: 'The problem',
    goals: 'Learning goals',
    goalSteps: (list: string) => ` (steps ${list})`,
    listSeparator: ', ',
    step: (n: number, title: string) => `Step ${n}: ${title}`,
    canvas: 'What the canvas should look like',
    labelSeparator: ': ',
    metrics: 'Expected metrics',
    recorded: 'What the run recorded',
    runSummary: (status: string, seconds: string, numbers: string) =>
      `${status}, took ${seconds} s. ${numbers}`,
    note: (text: string) => ` (${text})`,
    runStatus: {
      succeeded: 'succeeded',
      failed: 'failed',
      cancelled: 'cancelled',
      interrupted: 'interrupted',
      timeout: 'timed out',
    },
    notVerified: 'This step did not pass verification',
    mayFail: 'Running now reports an error, on purpose',
    refusedOp: 'Operation refused',
    graphCheck: 'Graph check',
    runResult: 'Run',
    unmet: 'Expectation that did not hold',
    exercise: 'Exercise',
    hint: (n: number) => `Hint ${n}`,
    files: 'Files',
    starterFile: 'Starter graph',
    answerKeyFile: 'Answer key',
    answerGraphFile: 'The complete graph',
  },
} as const;

// The union of both tables, not just the Chinese one. With `as const`
// every value is its own literal type, so naming one locale as THE
// shape makes the other unassignable to it - and each caller only ever
// reads keys both tables carry, which the union already guarantees.
type Strings = (typeof STRINGS)[Locale];

function stringsFor(locale: Locale): Strings {
  return STRINGS[locale] ?? STRINGS['zh-TW'];
}

/** Where the screenshots sit when the caller does not say. */
const DEFAULT_ASSET_PATH = 'images/';

export function renderMarkdown(lesson: Lesson, opts: MarkdownOptions = {}): string {
  const assetPath = withTrailingSlash(opts.assetPath ?? DEFAULT_ASSET_PATH);
  const s = stringsFor(lesson.locale);
  const stepNumber = new Map(lesson.steps.map((step) => [step.id, step.index]));

  // One `seen` set for the whole document, because first use means the first
  // time the READER meets the term, not the first time each step does.
  const seen = new Set<string>();

  return [
    frontMatter(lesson),
    `# ${lesson.title}`,
    '',
    `## ${s.problem}`,
    '',
    lesson.problemRestated,
    '',
    `## ${s.goals}`,
    '',
    ...lesson.goals.map((goal) => goalLine(goal, stepNumber, s)),
    '',
    ...lesson.steps.map((step) => stepSection(step, lesson, s, seen, assetPath)),
    exerciseSection(lesson, s),
  ].join('\n');
}

/**
 * The exercise, and the files that go with it.
 *
 * The hints go one to a `<details>` block rather than in a list, because the
 * whole point of a graded hint is that a student can take the first one and
 * stop. A list shows them all at once, and then there is only one hint.
 *
 * `<details>` is raw HTML, which GitHub, VS Code and pandoc all render, and
 * which degrades to legible text everywhere else. The blank lines inside it
 * are load-bearing: without them the hint is not parsed as Markdown.
 */
function exerciseSection(lesson: Lesson, s: Strings): string {
  const names = lessonFileNames(lesson.id);
  const lines = [`## ${s.exercise}`, '', lesson.exercise.brief, ''];

  lesson.exercise.hints.forEach((hint, i) => {
    lines.push('<details>', `<summary>${s.hint(i + 1)}</summary>`, '', hint, '', '</details>', '');
  });

  lines.push(
    `**${s.files}**`,
    '',
    `- ${s.starterFile}${s.labelSeparator}\`${names.starter}\``,
    `- ${s.answerKeyFile}${s.labelSeparator}\`${names.answerKey}\``,
    `- ${s.answerGraphFile}${s.labelSeparator}\`${names.answerGraph}\``,
    '',
  );

  return lines.join('\n');
}

/**
 * What the archive calls each file.
 *
 * Exported so the writer that fills the archive and the pointers printed in
 * `lesson.md` cannot drift apart: a lesson that tells a student to open a file
 * that is not there is worse than one that says nothing.
 */
export function lessonFileNames(id: string): {
  starter: string;
  answerGraph: string;
  answerKey: string;
} {
  return {
    starter: `${id}.starter.json`,
    answerGraph: `${id}.answer.json`,
    // Not prefixed by the lesson id: a teacher opens one archive at a time,
    // and `answer-key.md` says what it is at a glance.
    answerKey: 'answer-key.md',
  };
}

/** '' stays '', so a caller can put the images next to `lesson.md`. */
function withTrailingSlash(path: string): string {
  return path === '' || path.endsWith('/') ? path : `${path}/`;
}

/**
 * One step.
 *
 * Only the BODY is annotated. Headings and the one-line summary are read at a
 * glance and a parenthetical in them just gets in the way; the restated problem
 * is a paragraph the author wrote deliberately, and running the annotator over
 * the fixture's showed why leaving it alone matters — it would turn the
 * author's own 卷積網路（convolutional neural network，CNN）into
 * 卷積（convolution）網路（convolutional neural network，CNN）, because a
 * compound word whose head is a glossary term is something this annotator
 * cannot see.
 */
function stepSection(
  step: LessonStep,
  lesson: Lesson,
  s: Strings,
  seen: Set<string>,
  assetPath: string,
): string {
  const lines = [
    `## ${s.step(step.index, step.title)}`,
    '',
    `> ${step.summary}`,
    '',
    annotate(step.body, lesson.glossary, seen),
    '',
  ];

  // A step may have no picture — a capture can fail, and the pipeline is
  // designed to carry on without one rather than lose the lesson.
  if (step.screenshot) {
    lines.push(`![${step.screenshot.alt}](${assetPath}${step.screenshot.asset})`, '');
  }

  lines.push(`**${s.canvas}**${s.labelSeparator}${step.expected.canvas}`, '');

  if (step.expected.metrics && step.expected.metrics.length > 0) {
    lines.push(`**${s.metrics}**`, '', ...step.expected.metrics.map((m) => metricLine(m, s)), '');
  }

  const deliberate = mayFailBlock(step, s);
  if (deliberate) lines.push(deliberate, '');

  const failure = failureBlock(step, s);
  if (failure) lines.push(failure, '');

  const run = step.verification?.run;
  if (run) {
    const numbers = Object.entries(run.finalMetrics)
      .map(([name, value]) => `${name} = ${value}`)
      .join(s.listSeparator);
    const summary = s.runSummary(s.runStatus[run.status], seconds(run.durationMs), numbers);
    lines.push(`**${s.recorded}**${s.labelSeparator}${summary}`, '');
  }

  return lines.join('\n');
}

/**
 * The error a `may-fail` step is SUPPOSED to produce.
 *
 * The graph is deliberately incomplete at this point, so pressing run reports
 * an error — and that error is the material: a student who meets it here, with
 * the reason next to it, recognises it later instead of being stopped by it. A
 * lesson that quietly omitted it would be teaching around the tool.
 */
function mayFailBlock(step: LessonStep, s: Strings): string | null {
  if (step.checkpoint.kind !== 'may-fail') return null;
  // A step that ALSO failed for real is covered by failureBlock, which tells
  // the fuller story; rendering both would print the same errors twice.
  if (step.verification && step.verification.outcome !== 'ok') return null;

  const errors = step.verification?.validate?.errors ?? [];
  return blockquote([
    `**${s.mayFail}**${s.labelSeparator}${step.checkpoint.because}`,
    ...(errors.length === 0
      ? []
      : ['', ...errors.map((error) => `- ${s.graphCheck}${s.labelSeparator}${error}`)]),
  ]);
}

/** A blockquote, so a warning cannot be skimmed past as more prose. */
function blockquote(lines: string[]): string {
  return lines.map((line) => (line === '' ? '>' : `> ${line}`)).join('\n');
}

/**
 * What went wrong with this step, or nothing at all.
 *
 * A lesson is emitted whether or not every step verified, because a run that
 * got to step 5 of 6 is still worth having. What is not acceptable is emitting
 * step 5 as though it had worked: the teacher would find out in front of the
 * class. So a step that did not verify carries the reasons, verbatim, in the
 * place the reader is already looking.
 */
function failureBlock(step: LessonStep, s: Strings): string | null {
  const verification = step.verification;
  if (!verification || verification.outcome === 'ok') return null;

  const reasons: string[] = [];
  for (const failed of verification.applied.failed) {
    reasons.push(`- ${s.refusedOp}${s.labelSeparator}${failed.op.op} — ${failed.error}`);
  }
  for (const error of verification.validate?.errors ?? []) {
    reasons.push(`- ${s.graphCheck}${s.labelSeparator}${error}`);
  }
  if (verification.run) {
    reasons.push(`- ${s.runResult}${s.labelSeparator}${s.runStatus[verification.run.status]}`);
    // Verbatim, as the type asks: an expectation is written to be read by the
    // person who set it, and paraphrasing it here would lose the numbers.
    for (const unmet of verification.run.unmet) {
      reasons.push(`- ${s.unmet}${s.labelSeparator}${unmet}`);
    }
  }

  return blockquote([`**${s.notVerified}**`, '', ...reasons]);
}

/**
 * A metric expectation, as a bound rather than a sentence.
 *
 * `min`, `max` or both may be set, and a bound with a note attached — "random
 * guessing is about ln(10)" — is the difference between a number a teacher can
 * defend and one they have to take on trust.
 */
function metricLine(metric: MetricExpectation, s: Strings): string {
  const bounds: string[] = [];
  if (metric.min !== undefined) bounds.push(`≥ ${metric.min}`);
  if (metric.max !== undefined) bounds.push(`≤ ${metric.max}`);
  const bound = bounds.length > 0 ? ` ${bounds.join(', ')}` : '';
  return `- ${metric.name}${bound}${metric.note ? s.note(metric.note) : ''}`;
}

/** Milliseconds are the machine's unit; a teacher reads seconds. */
function seconds(ms: number): string {
  return (ms / 1000).toFixed(1);
}

/**
 * A goal, followed by the steps that deliver it.
 *
 * By step NUMBER, not step id: the id is a slug for the machinery, and a
 * teacher scanning the goals wants to know which section to turn to. A goal
 * naming a step that is not in the lesson is dropped from the list rather than
 * rendered as a dangling reference.
 */
function goalLine(goal: LearningGoal, stepNumber: Map<string, number>, s: Strings): string {
  const numbers = goal.steps
    .map((id) => stepNumber.get(id))
    .filter((n): n is number => n !== undefined);
  if (numbers.length === 0) return `- ${goal.text}`;
  return `- ${goal.text}${s.goalSteps(numbers.join(s.listSeparator))}`;
}

/**
 * YAML front matter, every string quoted.
 *
 * A lesson title is prose in whatever language the teacher works in, and prose
 * contains colons, quotation marks and brackets — all of which change what
 * unquoted YAML means.
 */
function frontMatter(lesson: Lesson): string {
  const lines = [
    '---',
    `title: ${yaml(lesson.title)}`,
    `audience: ${yaml(lesson.audience)}`,
    `estimatedMinutes: ${lesson.estimatedMinutes}`,
    'prerequisites:',
    ...lesson.prerequisites.map((p) => `  - ${yaml(p)}`),
    '---',
  ];
  return `${lines.join('\n')}\n`;
}

function yaml(value: string): string {
  return `"${value.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
}
