import { planRefs } from '../lesson/refs';
import type { Lesson, Locale, NodeRef, RemovedEdge, RemovedNode } from '../lesson/types';

/**
 * The file a teacher marks from.
 *
 * It exists separately from the lesson because it goes to a different reader
 * for a different reason: the lesson explains, this one adjudicates. So every
 * parameter value is spelled out rather than described, each gap says which
 * misconception it was chosen to test, and the hints are here too — a teacher
 * fielding a stuck student needs the nudge before the answer.
 */
const STRINGS = {
  'zh-TW': {
    title: '解答說明',
    intro: (n: number) =>
      `這份練習故意拿掉了 ${n} 個節點。以下依照學生應該補回去的順序列出。`,
    noGaps: '這一課沒有設計練習題。',
    warning:
      '提醒：起始圖**本來就通不過驗證**，缺的節點補齊之前一定會報錯。這是練習的一部分，不是檔案壞了。',
    gap: (n: number, ref: NodeRef, type: string) => `第 ${n} 個缺口：${ref}（${type}）`,
    params: '參數',
    noParams: '這個節點沒有要設定的參數。',
    edges: '要接的線',
    noEdges: '這個節點沒有連線。',
    incoming: (from: string, handle: string, into: string) =>
      `從 ${from} 的 ${handle} 接進本節點的 ${into}`,
    outgoing: (handle: string, to: string, into: string) =>
      `從本節點的 ${handle} 接到 ${to} 的 ${into}`,
    why: '為什麼挖這裡',
    hint: '提示',
    // Full-width, and with no space after it: a Chinese colon already carries
    // its own spacing, and an ASCII one reads as a stray keystroke.
    labelSeparator: '：',
  },
  en: {
    title: 'Answer key',
    intro: (n: number) =>
      `This exercise deliberately removes ${n} node${n === 1 ? '' : 's'}, listed in the order a student should restore them.`,
    noGaps: 'This lesson has no exercise.',
    warning:
      'Note: the starter graph is **expected** to fail validation until the gaps are filled. That is the exercise, not a broken file.',
    gap: (n: number, ref: NodeRef, type: string) => `Gap ${n}: ${ref} (${type})`,
    params: 'Parameters',
    noParams: 'This node has no parameters to set.',
    edges: 'Connections to restore',
    noEdges: 'This node has no connections.',
    incoming: (from: string, handle: string, into: string) =>
      `from ${from}.${handle} into this node's ${into}`,
    outgoing: (handle: string, to: string, into: string) =>
      `from this node's ${handle} into ${to}.${into}`,
    why: 'Why this gap',
    hint: 'Hint',
    labelSeparator: ': ',
  },
} as const;

// The union of both tables, not just one of them: with `as const` every value
// is its own literal type, so naming one locale as THE shape makes the other
// unassignable to it.
type Strings = (typeof STRINGS)[Locale];

function stringsFor(locale: Locale): Strings {
  return STRINGS[locale] ?? STRINGS['zh-TW'];
}

export function renderAnswerKey(lesson: Lesson): string {
  const t = stringsFor(lesson.locale);
  const { removed, hints } = lesson.exercise;
  const nameOf = nodeNamer(lesson);

  const out: string[] = [`# ${t.title}${t.labelSeparator}${lesson.title}`, ''];

  if (removed.length === 0) {
    out.push(t.noGaps, '');
    return out.join('\n');
  }

  out.push(t.intro(removed.length), '', t.warning, '');

  removed.forEach((node, index) => {
    out.push(`## ${t.gap(index + 1, node.ref, node.nodeType)}`, '');
    out.push(...paramsSection(node, t));
    out.push(...edgesSection(node, t, nameOf));

    if (node.rationale) out.push(`**${t.why}**${t.labelSeparator}${node.rationale}`, '');
    // hints[i] belongs to removed[i]; a lesson may carry fewer hints than gaps.
    const hint = hints[index];
    if (hint) out.push(`**${t.hint}**${t.labelSeparator}${hint}`, '');
  });

  return out.join('\n');
}

/**
 * Turn a node id into the name the rest of the lesson uses for that node.
 *
 * A `RemovedEdge` records the ids the graph had, and in a real lesson those
 * are `crypto.randomUUID()` strings minted when the node was added. Printing
 * one would tell a teacher to connect something to
 * `5f3c1a9e-...`, which appears nowhere in the editor and is different the
 * next time the graph is built. The refs are recomputed from the lesson's own
 * final graph, which is deterministic and gives back exactly the names the
 * prose, the hints and the gap headings already use.
 *
 * An id that is not in the final graph falls back to itself: an unfamiliar
 * name is a poor answer key, but a missing wire is a wrong one.
 */
function nodeNamer(lesson: Lesson): (id: string) => string {
  const { byNodeId } = planRefs(lesson.finalGraph);
  return (id: string) => byNodeId[id] ?? id;
}

/**
 * Every parameter, exactly.
 *
 * Short values sit in the list. A long one — a SequentialModel keeps its whole
 * architecture in a single `layers` string — goes in a code block underneath
 * instead, because this is the file a teacher marks from and an answer cut
 * short is not an answer.
 */
const INLINE_VALUE_LIMIT = 80;

function paramsSection(node: RemovedNode, t: Strings): string[] {
  const entries = Object.entries(node.params).map(
    ([name, value]) => [name, format(value)] as const,
  );
  if (entries.length === 0) return [t.noParams, ''];

  const short = entries.filter(([, text]) => isInline(text));
  const long = entries.filter(([, text]) => !isInline(text));

  return [
    `**${t.params}**`,
    '',
    ...short.map(([name, text]) => `- \`${name}\` = \`${text}\``),
    '',
    ...long.flatMap(([name, text]) => [`\`${name}\` =`, '', '```', text, '```', '']),
  ];
}

function isInline(text: string): boolean {
  return text.length <= INLINE_VALUE_LIMIT && !text.includes('\n');
}

function edgesSection(node: RemovedNode, t: Strings, nameOf: (id: string) => string): string[] {
  if (node.edges.length === 0) return [t.noEdges, ''];
  return [
    `**${t.edges}**`,
    '',
    ...node.edges.map((e) => `- ${describeEdge(e, t, nameOf)}`),
    '',
  ];
}

function describeEdge(edge: RemovedEdge, t: Strings, nameOf: (id: string) => string): string {
  return edge.outgoing
    ? t.outgoing(edge.sourceHandle, nameOf(edge.target), edge.targetHandle)
    : t.incoming(nameOf(edge.source), edge.sourceHandle, edge.targetHandle);
}

/** A parameter value as the editor would show it, whole. */
function format(value: unknown): string {
  const text = typeof value === 'string' ? value : JSON.stringify(value);
  // JSON.stringify answers undefined for undefined, a function or a symbol;
  // none belong in a params map, but a missing value must still print as
  // something a reader can act on.
  return text === undefined ? String(value) : text;
}
