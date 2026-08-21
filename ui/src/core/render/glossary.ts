/**
 * First-use English annotation for a Traditional-Chinese lesson.
 *
 * A lesson is written in Chinese, but a student who wants to read further has
 * to know what the term is called in English. The convention this implements is
 * the one a good textbook uses: annotate a term the first time it appears —
 * 卷積（convolution） — and leave every later mention plain. Both failure modes
 * are worse than they sound. Annotate every occurrence and the prose becomes
 * unreadable; annotate none and the student has nothing to search for.
 */
import type { GlossaryTerm } from '../lesson/types';

/**
 * Annotate the first occurrence of each term, and record what was annotated.
 *
 * `seen` is owned by the caller and mutated here, because "first use" spans the
 * whole lesson: a term introduced in step 2 must stay plain in step 4.
 */
export function annotate(text: string, terms: GlossaryTerm[], seen: Set<string>): string {
  // Line by line, because a fence is a line-level construct and the terms we
  // match never span a newline. Doing it in document order also keeps "first
  // use" meaning the first one a reader reaches.
  // Longest first, once, so the scan below can take the first term that matches
  // at a position and know it is the longest one that does.
  const byLength = [...terms].sort((a, b) => b.zh.length - a.zh.length);

  // Line by line, because a fence is a line-level construct and the terms we
  // match never span a newline. Doing it in document order also keeps "first
  // use" meaning the first one a reader reaches.
  let inFence = false;
  return text
    .split('\n')
    .map((line) => {
      if (FENCE.test(line)) {
        inFence = !inFence;
        return line;
      }
      // A term that only ever appears inside a code block has not been
      // introduced to the reader, so it is neither annotated nor marked seen.
      return inFence ? line : annotateProse(line, byLength, seen);
    })
    .join('\n');
}

/** ``` or ~~~, optionally indented, with an optional info string after it. */
const FENCE = /^\s{0,3}(```|~~~)/;

/**
 * An inline code span: a run of backticks, then the shortest text that reaches
 * a run of the same length. Not the whole of CommonMark's rule, but enough for
 * the `batch_size`-style spans a lesson body actually contains.
 */
const INLINE_CODE = /(`+)[\s\S]*?\1/g;

function annotateProse(line: string, terms: GlossaryTerm[], seen: Set<string>): string {
  // A code span is a name the student types, not prose they read, so it is
  // handed through untouched — and, like a fenced block, it does not count as
  // having introduced the term.
  let out = '';
  let cursor = 0;
  INLINE_CODE.lastIndex = 0;
  for (let span = INLINE_CODE.exec(line); span !== null; span = INLINE_CODE.exec(line)) {
    out += annotateRun(line.slice(cursor, span.index), terms, seen);
    out += span[0];
    cursor = span.index + span[0].length;
  }
  return out + annotateRun(line.slice(cursor), terms, seen);
}

/** A parenthesised aside, in either width of bracket. Never nested in practice. */
const ASIDE = /[（(][^）)]*[）)]/g;

interface Aside {
  start: number;
  end: number;
  /** Lower-cased once, since every test against it is case-insensitive. */
  lower: string;
}

function asidesIn(run: string): Aside[] {
  const found: Aside[] = [];
  ASIDE.lastIndex = 0;
  for (let m = ASIDE.exec(run); m !== null; m = ASIDE.exec(run)) {
    found.push({ start: m.index, end: m.index + m[0].length, lower: m[0].toLowerCase() });
  }
  return found;
}

/**
 * Did the author annotate this occurrence themselves?
 *
 * Teaching prose is already full of English asides, in both orders: the
 * Chinese first — 卷積（convolution） — or the English first, with the Chinese
 * inside the bracket, as in Loss（損失函數，loss function）. Both are
 * annotations, and adding a second pair to either produces the doubled,
 * obviously-machine-written text this whole module exists to avoid. So an
 * occurrence counts as annotated when the term's English is in the aside
 * straight after it, or in the aside it is sitting inside.
 *
 * Containment rather than equality, because the author's aside is usually the
 * fuller one: 最大池化（max pooling）for a glossary term of pooling, or
 * 卷積網路（convolutional neural network，CNN）.
 */
function alreadyAnnotated(
  asides: Aside[],
  at: number,
  end: number,
  en: string,
): boolean {
  const lower = en.toLowerCase();
  return asides.some(
    (aside) =>
      // Straight after the term, or wrapped around it.
      ((aside.start === end) || (aside.start < at && aside.end >= end))
      && aside.lower.includes(lower),
  );
}

/**
 * Scan one stretch of prose left to right, annotating first uses.
 *
 * Position by position rather than term by term, because the terms overlap:
 * 卷積 is a prefix of 卷積層, and a per-term pass would find the shorter one
 * first and cut the longer word in half — 卷積（convolution）層, which both
 * misspells the word and gives the wrong English for it. Taking the longest
 * term that matches HERE is the only rule that gets that right.
 *
 * The longest match wins even when it has already been annotated: an
 * already-introduced 卷積層 is emitted plain and skipped over, rather than
 * falling through to 卷積 and splitting the word after all.
 */
function annotateRun(run: string, byLength: GlossaryTerm[], seen: Set<string>): string {
  const asides = asidesIn(run);
  let out = '';
  let at = 0;
  while (at < run.length) {
    const hit = byLength.find((term) => run.startsWith(term.zh, at));
    if (!hit) {
      out += run[at];
      at += 1;
      continue;
    }
    const end = at + hit.zh.length;
    const introduced = seen.has(hit.zh) || alreadyAnnotated(asides, at, end, hit.en);
    out += introduced ? hit.zh : `${hit.zh}（${hit.en}）`;
    seen.add(hit.zh);
    at = end;
  }
  return out;
}
