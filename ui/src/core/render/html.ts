/**
 * The printable lesson: one HTML file a teacher opens and prints to PDF.
 *
 * Rendered from the `Lesson` directly rather than by converting `lesson.md`,
 * because the two documents are for different moments. The Markdown is a source
 * a teacher edits; this is a handout that has to paginate — which means it needs
 * structure the Markdown does not carry, and a Markdown-to-HTML pass would have
 * to invent it back.
 *
 * This module builds a STRING. It is in `core/`, it never touches the DOM, and
 * the printing itself belongs to `host/`.
 */
import { annotate } from './glossary';
import type { LearningGoal, Lesson, LessonStep, Locale } from '../lesson/types';

/**
 * Everything the RENDERER says, in one table per locale — the same idea as in
 * `markdown.ts`, kept separate because a printed handout says a few things a
 * source file does not.
 */
const STRINGS = {
  'zh-TW': {
    audience: (who: string) => `對象：${who}`,
    minutes: (n: number) => `約 ${n} 分鐘`,
    prerequisites: (list: string) => `先備知識：${list}`,
    listSeparator: '、',
    problem: '這堂課要解決的問題',
    goals: '學習目標',
    goalSteps: (list: string) => `（步驟 ${list}）`,
    step: (n: number, title: string) => `步驟 ${n}：${title}`,
    canvas: '畫布應該長這樣',
    labelSeparator: '：',
  },
  en: {
    audience: (who: string) => `Audience: ${who}`,
    minutes: (n: number) => `about ${n} minutes`,
    prerequisites: (list: string) => `Prerequisites: ${list}`,
    listSeparator: ', ',
    problem: 'The problem',
    goals: 'Learning goals',
    goalSteps: (list: string) => ` (steps ${list})`,
    step: (n: number, title: string) => `Step ${n}: ${title}`,
    canvas: 'What the canvas should look like',
    labelSeparator: ': ',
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

/**
 * Resolve a screenshot asset to a `data:` URL, or return undefined if the bytes
 * are not available.
 */
export type DataUrlFor = (asset: string) => string | undefined;

/**
 * The whole stylesheet, inline.
 *
 * Four rules here are not decoration.
 *
 * `@page` fixes the paper and the margins, so the same file prints the same
 * way from a teacher's laptop as from the school's printer.
 *
 * The font stack leads with CJK faces. A Latin-first stack lets the browser
 * fall back per-character, and Traditional Chinese rendered in a fallback face
 * has visibly different stroke weights from one line to the next.
 *
 * `break-inside` and `break-after` keep a step whole and stop a heading being
 * orphaned at the foot of a page.
 *
 * `print-color-adjust: exact` keeps the dark background of the canvas
 * screenshots. Without it Chrome helpfully drops it, and every screenshot in
 * the handout comes out as pale nodes on white.
 */
const PRINT_CSS = `
@page { size: A4; margin: 18mm 16mm; }

* { -webkit-print-color-adjust: exact; print-color-adjust: exact; box-sizing: border-box; }

body {
  font-family: "Noto Sans TC","PingFang TC","Microsoft JhengHei","Heiti TC", system-ui, sans-serif;
  line-height: 1.75;
  font-size: 11pt;
  color: #14171f;
  background: #ffffff;
  margin: 0;
}

h1 { font-size: 20pt; margin: 0 0 0.4em; }
h2 { font-size: 14pt; margin: 1.6em 0 0.5em; }
h3 { font-size: 12pt; margin: 1.2em 0 0.4em; }
h1,h2,h3 { break-after: avoid; }

p { margin: 0 0 0.8em; orphans: 2; widows: 2; }
code { font-family: "Cascadia Mono", Consolas, "Courier New", monospace; font-size: 0.92em;
       background: #f0f1f4; padding: 0.1em 0.3em; border-radius: 3px; }
pre { background: #f0f1f4; padding: 0.8em 1em; border-radius: 6px; overflow-wrap: anywhere;
      white-space: pre-wrap; break-inside: avoid; }
pre code { background: none; padding: 0; }

.meta { color: #5a6072; font-size: 9.5pt; margin: 0 0 1.5em; }
.meta span + span::before { content: " · "; }

.summary { color: #3c4255; font-style: normal; margin: 0 0 0.9em;
           border-left: 3px solid #c9ced9; padding-left: 0.8em; }

.step { break-inside: avoid; }
.step { margin: 0 0 1.8em; }
.shot { margin: 0.9em 0; break-inside: avoid; }
.shot img { max-width: 100%; height: auto; border: 1px solid #d7dae2; border-radius: 6px; }
.shot figcaption { color: #5a6072; font-size: 9pt; margin-top: 0.35em; }
.shot .missing { color: #5a6072; font-size: 9.5pt; border: 1px dashed #c9ced9;
                 border-radius: 6px; padding: 0.8em; }

.expected { background: #f4f6fa; border-radius: 6px; padding: 0.6em 0.9em; margin: 0.8em 0; }
.metrics { margin: 0.4em 0 0; padding-left: 1.2em; }
.warn { border-left: 4px solid #b4520a; background: #fdf3ea; padding: 0.7em 0.9em;
        border-radius: 0 6px 6px 0; margin: 0.9em 0; }
.warn ul { margin: 0.4em 0 0; padding-left: 1.2em; }
.note { border-left: 4px solid #2c6cb0; background: #eef4fb; padding: 0.7em 0.9em;
        border-radius: 0 6px 6px 0; margin: 0.9em 0; }

.hint { break-inside: avoid; margin: 0.6em 0; }
.hint h3 { margin: 0 0 0.2em; }
.files { color: #3c4255; }
`;

export function renderPrintableHtml(lesson: Lesson, dataUrlFor: DataUrlFor): string {
  const s = stringsFor(lesson.locale);
  const stepNumber = new Map(lesson.steps.map((step) => [step.id, step.index]));
  // One `seen` for the document: first use means the first time the reader
  // meets the term, exactly as in the Markdown.
  const seen = new Set<string>();

  const body = [
    `<h1>${escapeHtml(lesson.title)}</h1>`,
    `<p class="meta"><span>${escapeHtml(s.audience(lesson.audience))}</span>`
      + `<span>${escapeHtml(s.minutes(lesson.estimatedMinutes))}</span></p>`,
    ...(lesson.prerequisites.length === 0
      ? []
      : [
          `<p class="meta">${escapeHtml(
            s.prerequisites(lesson.prerequisites.join(s.listSeparator)),
          )}</p>`,
        ]),
    `<h2>${escapeHtml(s.problem)}</h2>`,
    ...proseToHtml(lesson.problemRestated),
    `<h2>${escapeHtml(s.goals)}</h2>`,
    '<ul>',
    ...lesson.goals.map((goal) => goalItem(goal, stepNumber, s)),
    '</ul>',
    ...lesson.steps.map((step) => stepSection(step, lesson, s, seen, dataUrlFor)),
  ];

  return [
    '<!DOCTYPE html>',
    `<html lang="${escapeHtml(lesson.locale)}">`,
    '<head>',
    '<meta charset="utf-8">',
    `<title>${escapeHtml(lesson.title)}</title>`,
    '<style>',
    PRINT_CSS.trim(),
    '</style>',
    '</head>',
    '<body>',
    ...body,
    '</body>',
    '</html>',
    '',
  ].join('\n');
}

/** A goal, with the numbers of the steps that deliver it. */
function goalItem(goal: LearningGoal, stepNumber: Map<string, number>, s: Strings): string {
  const numbers = goal.steps
    .map((id) => stepNumber.get(id))
    .filter((n): n is number => n !== undefined);
  const suffix = numbers.length === 0 ? '' : s.goalSteps(numbers.join(s.listSeparator));
  return `<li>${escapeHtml(goal.text + suffix)}</li>`;
}

/** One step, in a section that the print CSS keeps on a single page. */
function stepSection(
  step: LessonStep,
  lesson: Lesson,
  s: Strings,
  seen: Set<string>,
  dataUrlFor: DataUrlFor,
): string {
  return [
    '<section class="step">',
    `<h2>${escapeHtml(s.step(step.index, step.title))}</h2>`,
    `<p class="summary">${escapeHtml(step.summary)}</p>`,
    ...proseToHtml(annotate(step.body, lesson.glossary, seen)),
    ...screenshot(step, dataUrlFor),
    `<p class="expected"><strong>${escapeHtml(s.canvas)}</strong>`
      + `${escapeHtml(s.labelSeparator + step.expected.canvas)}</p>`,
    '</section>',
  ].join('\n');
}

/**
 * The step's picture, inline, or the words that stand in for it.
 *
 * The bytes are embedded rather than linked because this file is meant to
 * survive being emailed to a colleague or opened from a memory stick — a
 * relative `images/` path would leave them with six broken boxes. When there
 * are no bytes the alt text is printed instead: a sentence describing the
 * canvas is worth something, and a broken-image icon is worth nothing.
 */
function screenshot(step: LessonStep, dataUrlFor: DataUrlFor): string[] {
  const shot = step.screenshot;
  if (!shot) return [];

  const url = dataUrlFor(shot.asset);
  if (url === undefined) {
    return ['<div class="shot">', `<p class="missing">${escapeHtml(shot.alt)}</p>`, '</div>'];
  }
  return [
    '<div class="shot">',
    `<img src="${escapeHtml(url)}" alt="${escapeHtml(shot.alt)}"`
      + ` width="${shot.width}" height="${shot.height}">`,
    '</div>',
  ];
}

/**
 * A Markdown body, as safe HTML.
 *
 * ESCAPED FIRST, then structured. The order is the whole point: a body is
 * prose a language model wrote, so it may contain anything at all, and by the
 * time this function looks for a paragraph break every `<` in the text is
 * already `&lt;`. Nothing in the input can become an element.
 *
 * Only three constructs are recognised — blank-line paragraphs, fenced blocks
 * and inline code — because those are what teaching prose uses and every
 * further construct is another thing that can go wrong on paper.
 */
function proseToHtml(text: string): string[] {
  const blocks: string[] = [];
  let paragraph: string[] = [];
  let fenced: string[] | null = null;

  const flushParagraph = () => {
    if (paragraph.length === 0) return;
    blocks.push(`<p>${inlineCode(paragraph.join('<br>'))}</p>`);
    paragraph = [];
  };
  const flushFence = () => {
    if (fenced === null) return;
    blocks.push(`<pre><code>${fenced.join('\n')}</code></pre>`);
    fenced = null;
  };

  for (const line of escapeHtml(text).split('\n')) {
    if (/^\s{0,3}(```|~~~)/.test(line)) {
      if (fenced === null) {
        flushParagraph();
        fenced = [];
      } else {
        flushFence();
      }
      continue;
    }
    if (fenced !== null) {
      fenced.push(line);
      continue;
    }
    if (line.trim() === '') {
      flushParagraph();
      continue;
    }
    paragraph.push(line);
  }

  // An unterminated fence still has to reach the page; dropping the rest of a
  // body because the model forgot a closing ``` would lose teaching material.
  flushFence();
  flushParagraph();
  return blocks;
}

/** `batch_size` becomes <code>batch_size</code>, on already-escaped text. */
function inlineCode(text: string): string {
  return text.replace(/(`+)([\s\S]*?)\1/g, (_whole, _ticks, code: string) => `<code>${code}</code>`);
}

/**
 * Escape text for HTML.
 *
 * Everything a lesson contains was written by a language model, and a body that
 * happens to contain `<script>` must arrive at the teacher's browser as the
 * characters they wrote, not as a script tag. The ampersand goes first, or the
 * escapes escape each other.
 */
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
