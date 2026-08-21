import type { Lesson, Locale } from '../lesson/types';
import { renderAnswerKey } from '../render/answerKey';
import { renderPrintableHtml } from '../render/html';
import { lessonFileNames, renderMarkdown } from '../render/markdown';
import { archiveName, buildArchive } from './archive';

/**
 * Everything a lesson goes out as, in one archive.
 *
 * A dozen separate downloads makes Chrome show its multiple-download
 * permission prompt, which is an alarming thing to put in front of a teacher
 * who asked for a worksheet. So it is one file, and its contents are chosen
 * so that each reader gets something they can use directly:
 *
 *   lesson.md      what most people read
 *   lesson.html    self-contained, so a PDF can be re-made later WITHOUT this
 *                  plugin - which is what makes "print it yourself" a fair ask
 *   lesson.json    the machine-readable document, re-importable
 *   graph.json     the finished graph, proven to run
 *   <id>.starter.json / <id>.answer.json / answer-key.md   the exercise
 *   images/        one picture per step
 */
export interface ArchiveFile {
  path: string;
  bytes: Uint8Array;
}

/** Turns an asset key into an inline data URL for the printable page. */
export type DataUrlFor = (asset: string) => string;

const encoder = new TextEncoder();
const text = (value: string): Uint8Array => encoder.encode(value);

export function lessonArchiveFiles(
  lesson: Lesson,
  images: ReadonlyMap<string, Uint8Array>,
  dataUrlFor: DataUrlFor,
): ArchiveFile[] {
  const names = lessonFileNames(lesson.id);

  const files: ArchiveFile[] = [
    { path: 'README.txt', bytes: text(readme(lesson, names)) },
    { path: 'lesson.md', bytes: text(renderMarkdown(lesson)) },
    {
      path: 'lesson.html',
      // The printable page must carry its own pictures: it is opened straight
      // from the extracted folder, where a relative path into images/ works
      // but an emailed single file would not.
      bytes: text(renderPrintableHtml(lesson, (asset) => dataUrlFor(asset) || undefined)),
    },
    { path: 'lesson.json', bytes: text(`${JSON.stringify(lesson, null, 2)}\n`) },
    { path: 'graph.json', bytes: text(`${JSON.stringify(lesson.finalGraph, null, 2)}\n`) },
    { path: names.starter, bytes: text(`${JSON.stringify(lesson.exercise.starterGraph, null, 2)}\n`) },
    { path: names.answerGraph, bytes: text(`${JSON.stringify(lesson.exercise.answerGraph, null, 2)}\n`) },
    { path: names.answerKey, bytes: text(renderAnswerKey(lesson)) },
  ];

  for (const step of lesson.steps) {
    const asset = step.screenshot?.asset;
    if (!asset) continue;
    const bytes = images.get(asset);
    // A step whose picture failed its self-check is left out rather than
    // written empty: the lesson already renders the alt text in its place, and
    // a zero-byte PNG looks like a corrupt archive.
    if (!bytes) continue;
    files.push({ path: asset, bytes });
  }

  return files;
}

export function buildLessonArchive(
  lesson: Lesson,
  images: ReadonlyMap<string, Uint8Array>,
  dataUrlFor: DataUrlFor,
  at: Date,
): { name: string; bytes: Uint8Array } {
  const files = lessonArchiveFiles(lesson, images, dataUrlFor);
  return {
    name: archiveName(lesson.id, at),
    bytes: buildArchive({ lessonId: lesson.id, files }, at),
  };
}

const README = {
  'zh-TW': (l: Lesson, n: ReturnType<typeof lessonFileNames>) => `${l.title}

這個資料夾裡有什麼

  lesson.md          教材本體，用任何 Markdown 閱讀器打開
  lesson.html        可列印版。用瀏覽器打開，按 Ctrl+P，選「另存為 PDF」
  lesson.json        機器可讀的教材，可以再匯入回產生器
  graph.json         完成的圖，已經確認跑得起來
  ${n.starter}${' '.repeat(Math.max(1, 19 - n.starter.length))}給學生的起始圖，故意留了缺口
  ${n.answerGraph}${' '.repeat(Math.max(1, 19 - n.answerGraph.length))}完整的圖，也就是練習的答案
  ${n.answerKey}${' '.repeat(Math.max(1, 19 - n.answerKey.length))}拿掉了哪些節點、參數是什麼、為什麼挖那裡
  images/            每一個步驟的截圖

起始圖本來就通不過驗證，缺的節點補齊之前一定會報錯。那是練習的一部分。

在 CodefyUI 裡用「檔案 > 載入」開啟 .json 檔。
`,
  en: (l: Lesson, n: ReturnType<typeof lessonFileNames>) => `${l.title}

What is in this folder

  lesson.md          the lesson itself; open it in any Markdown reader
  lesson.html        printable. Open in a browser, press Ctrl+P, "Save as PDF"
  lesson.json        the machine-readable lesson, re-importable
  graph.json         the finished graph, confirmed to run
  ${n.starter}       the student's starter graph, with deliberate gaps
  ${n.answerGraph}   the complete graph, which is the exercise's answer
  ${n.answerKey}     which nodes were removed, their settings, and why
  images/            one screenshot per step

The starter graph is expected to fail validation until the gaps are filled.
That is the exercise, not a broken file.

Open a .json file in CodefyUI with File > Load.
`,
} as const satisfies Record<Locale, unknown>;

function readme(lesson: Lesson, names: ReturnType<typeof lessonFileNames>): string {
  const write = README[lesson.locale] ?? README['zh-TW'];
  return write(lesson, names);
}
