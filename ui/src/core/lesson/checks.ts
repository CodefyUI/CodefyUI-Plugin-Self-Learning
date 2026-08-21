/**
 * The gate on what the model returned.
 *
 * The decompose phase never asks the LLM for graph edits, and never even asks
 * it for the step ORDER — the plugin computes that from the topology of a
 * graph that has already been validated and run. All the model contributes is
 * a GROUPING of nodes plus prose. That narrows the ways it can be wrong, but
 * it does not eliminate them, so this module states each remaining way as a
 * pure predicate over plain data: a grouping is checked, not trusted.
 *
 * Every check answers with issues rather than a boolean, and every issue names
 * the refs and steps involved. A check whose message does not name the culprit
 * cannot be fed back to the model as a repair instruction, and cannot be shown
 * to a teacher as an explanation — it would only be able to say "no".
 */
import type { SerializedGraph } from '../../sdk/types';
import type { NodeRef } from './types';

export interface CheckContext {
  graph: SerializedGraph;
  /** ref -> node id in `graph`. */
  byRef: Record<NodeRef, string>;
  /** node id -> ref. */
  byNodeId: Record<string, NodeRef>;
  /** The plugin-computed canonical order, as refs. */
  canonicalOrder: NodeRef[];
  /** What the model returned. */
  groups: { refs: NodeRef[] }[];
}

export interface CheckIssue {
  /** Which rule failed. */
  code: 'partition' | 'contiguity' | 'prefix-closure' | 'prose-grounding' | 'balance';
  /** One sentence naming exactly what is wrong, specific enough to act on. */
  message: string;
  /** Step indices (0-based) involved. */
  steps: number[];
  /** Refs involved, when the rule is about particular nodes. */
  refs: NodeRef[];
}

/**
 * C1 — the grouping is a partition of the graph.
 *
 * Every node the lesson can address appears in exactly one step. A forgotten
 * node is a node the student never builds, and a duplicated one is a node the
 * replay adds twice, so the two failures are reported separately: they need
 * different repairs and different words to the model.
 */
export function checkPartition(ctx: CheckContext): CheckIssue[] {
  const issues: CheckIssue[] = [];
  const universe = graphRefs(ctx);

  // Which steps claim each ref. A ref listed twice inside ONE step is still a
  // duplicate — the replay would add the node twice either way — so the step
  // index is recorded once per occurrence and deduped when reported.
  const claims = new Map<NodeRef, number[]>();
  for (const [index, group] of ctx.groups.entries()) {
    for (const ref of group.refs) {
      const steps = claims.get(ref);
      if (steps) steps.push(index);
      else claims.set(ref, [index]);
    }
  }

  const duplicated = [...claims].filter(([, steps]) => steps.length > 1);
  for (const [ref, steps] of duplicated) {
    const unique = [...new Set(steps)];
    issues.push({
      code: 'partition',
      message: unique.length > 1
        ? `Steps ${unique.join(' and ')} both introduce '${ref}'; exactly one step may.`
        : `Step ${unique[0]} introduces '${ref}' more than once.`,
      steps: unique,
      refs: [ref],
    });
  }

  // A ref nothing in the graph answers to. The model is given the ref list, so
  // this is either a typo or an invention, and both mean the step's prose is
  // about a node the student will never see.
  const known = new Set(universe);
  for (const [ref, steps] of claims) {
    if (known.has(ref)) continue;
    const unique = [...new Set(steps)];
    issues.push({
      code: 'partition',
      message: `Step ${unique.join(' and ')} introduces '${ref}', which is not a node in the graph.`,
      steps: unique,
      refs: [ref],
    });
  }

  const missing = universe.filter((ref) => !claims.has(ref));
  if (missing.length > 0) {
    issues.push({
      code: 'partition',
      message: `No step introduces ${list(missing)}, so the lesson never builds ${
        missing.length === 1 ? 'it' : 'them'
      }.`,
      steps: [],
      refs: missing,
    });
  }

  return issues;
}

/**
 * C2 — each step is a contiguous run of the canonical order.
 *
 * A step that reaches over a node introduces its neighbours out of sequence,
 * which reads as a jump on the canvas even when the graph still holds
 * together. The message names the nodes that fell through the gap rather than
 * the step's own members: those are what has to move, or be pulled in.
 */
export function checkContiguity(ctx: CheckContext): CheckIssue[] {
  const issues: CheckIssue[] = [];
  const position = new Map(ctx.canonicalOrder.map((ref, index) => [ref, index]));

  for (const [index, group] of ctx.groups.entries()) {
    // Refs with no canonical position are already a partition failure; judging
    // their placement here would only repeat that in different words.
    const placed = group.refs
      .map((ref) => position.get(ref))
      .filter((at): at is number => at !== undefined);
    if (placed.length === 0) continue;

    const own = new Set(placed);
    const skipped: NodeRef[] = [];
    for (let at = Math.min(...placed); at <= Math.max(...placed); at += 1) {
      if (own.has(at)) continue;
      const ref = ctx.canonicalOrder[at];
      if (ref !== undefined) skipped.push(ref);
    }
    if (skipped.length === 0) continue;

    issues.push({
      code: 'contiguity',
      message: `Step ${index} is not one run of the build order: it reaches past ${
        list(skipped)
      }, which ${skipped.length === 1 ? 'it does' : 'they do'} not introduce.`,
      steps: [index],
      refs: skipped,
    });
  }

  return issues;
}

/**
 * C3 — every prefix of the lesson is a closed sub-graph.
 *
 * This is the invariant the whole replay rests on: after step k the canvas
 * holds steps 0..k and nothing else, so a data edge landing in that prefix
 * whose source is still absent means the step cannot be built as written. It
 * is STRICTLY STRONGER than C2 — two steps can each be a clean run of the
 * build order and still be taken in the wrong sequence — so it is evaluated on
 * its own terms, by walking the prefixes, rather than inferred from
 * contiguity.
 *
 * Trigger edges are excluded deliberately. They are control flow rather than
 * data, they carry no value the target needs in order to exist, and the one
 * real hazard around them — a trigger leaving a node that has no trigger
 * handle to leave from — is a property of the graph rather than of the
 * decomposition. `lint.ts` owns that.
 */
export function checkPrefixClosure(ctx: CheckContext): CheckIssue[] {
  const issues: CheckIssue[] = [];
  const dataEdges = ctx.graph.edges.filter((edge) => !isTriggerEdge(edge));
  const stepOf = stepIndexByRef(ctx);

  const prefix = new Set<NodeRef>();
  // One report per edge, at the FIRST prefix that exposes it. Later prefixes
  // contain earlier ones, so an unrepaired edge breaks every prefix after the
  // one that first revealed it, and repeating it would bury the real list.
  const reported = new Set<string>();

  for (const [index, group] of ctx.groups.entries()) {
    for (const ref of group.refs) prefix.add(ref);

    for (const edge of dataEdges) {
      const target = ctx.byNodeId[edge.target];
      if (target === undefined || !prefix.has(target)) continue;
      const source = ctx.byNodeId[edge.source];
      if (source !== undefined && prefix.has(source)) continue;
      if (reported.has(edge.id)) continue;
      reported.add(edge.id);

      const name = source ?? edge.source;
      const at = source === undefined ? undefined : stepOf.get(source);
      issues.push({
        code: 'prefix-closure',
        message: at === undefined
          ? `Step ${index} introduces '${target}', but its input '${name}' is in no step at all.`
          : `Step ${index} introduces '${target}' before '${name}', which feeds it in step ${at}.`,
        steps: [index],
        refs: [name, target],
      });
    }
  }

  return issues;
}

/**
 * The declared `SerializedGraphEdge` has no `type` field, even though a trigger
 * edge carries `type: 'trigger'` at run time, so the handle is what a plugin
 * can portably read. It is exact rather than a heuristic: the editor's own op
 * reducer decides an edge is a trigger from `source_handle === 'trigger'` and
 * from nothing else, so an edge with that handle IS a trigger edge.
 */
function isTriggerEdge(edge: { sourceHandle: string }): boolean {
  return edge.sourceHandle === 'trigger';
}

/** ref -> the step that introduces it. Later claims lose, so C1 sees them. */
function stepIndexByRef(ctx: CheckContext): Map<NodeRef, number> {
  const out = new Map<NodeRef, number>();
  for (const [index, group] of ctx.groups.entries()) {
    for (const ref of group.refs) {
      if (!out.has(ref)) out.set(ref, index);
    }
  }
  return out;
}

/**
 * The most a step may hold, as a multiple of the median step. Three is loose
 * on purpose: it is not a style rule about pacing, it is a tripwire for the
 * one shape that ruins a lesson — every other step teaching one node, and a
 * single step dropping the entire training loop in as a block.
 */
const MAX_STEP_SIZE_RATIO = 3;

/**
 * C6 — no step is far larger than the rest.
 *
 * Measured against the MEDIAN rather than the mean, because the mean is
 * dragged upwards by exactly the outlier being looked for: with one huge step
 * among small ones, a mean-based bound would quietly declare the huge step
 * acceptable.
 */
export function checkBalance(ctx: CheckContext): CheckIssue[] {
  const sizes = ctx.groups.map((group) => group.refs.length);
  const middle = median(sizes);
  // A median of zero means most steps are empty, which is a partition failure
  // wearing a balance costume. Any bound derived from it would flag every
  // non-empty step and say nothing true.
  if (middle <= 0) return [];

  const limit = MAX_STEP_SIZE_RATIO * middle;
  const issues: CheckIssue[] = [];
  for (const [index, size] of sizes.entries()) {
    if (size <= limit) continue;
    issues.push({
      code: 'balance',
      message: `Step ${index} introduces ${size} nodes, more than ${
        MAX_STEP_SIZE_RATIO
      }x the median step of ${middle}; split it.`,
      steps: [index],
      refs: [...(ctx.groups[index]?.refs ?? [])],
    });
  }
  return issues;
}

/** Median of a list, averaging the two middles on an even count. */
function median(values: readonly number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) return sorted[mid] ?? 0;
  return ((sorted[mid - 1] ?? 0) + (sorted[mid] ?? 0)) / 2;
}

/**
 * C4 — the prose never names a node the student cannot see yet.
 *
 * The failure this catches is the model writing a step from its knowledge of
 * the FINISHED graph: "feed the images into the Conv2d" in a step where no
 * Conv2d exists. A student following along has nothing to point at, and the
 * mistake is invisible to every structural rule because the grouping itself is
 * fine.
 *
 * Only names that are node types IN THIS GRAPH are matched. A lesson that
 * mentions convolution as an idea is teaching; a lesson that names a node the
 * canvas does not hold is lying about the canvas, and only the second is
 * detectable without judging English.
 */
export function checkProseGrounding(
  steps: { body: string; refs: NodeRef[] }[],
  ctx: CheckContext,
): CheckIssue[] {
  const issues: CheckIssue[] = [];
  const typeOfRef = new Map<NodeRef, string>();
  const names = new Set<string>();
  for (const node of ctx.graph.nodes) {
    const ref = ctx.byNodeId[node.id];
    if (ref !== undefined) typeOfRef.set(ref, node.type);
    names.add(node.type);
    // Plugin types are namespaced ("foundations:Edu-KNN") but prose says the
    // bare name, so both spellings have to be recognised.
    names.add(bareTypeName(node.type));
  }

  // Longest first, so "foundations:Edu-KNN" is consumed before the bare
  // "Edu-KNN" can match the tail of the same mention and report it twice.
  const candidates = [...names].sort((a, b) => b.length - a.length || a.localeCompare(b));
  const visible = new Set<string>();

  for (const [index, step] of steps.entries()) {
    for (const ref of step.refs) {
      const type = typeOfRef.get(ref);
      if (type === undefined) continue;
      visible.add(type);
      visible.add(bareTypeName(type));
    }

    let text = withoutCode(step.body);
    for (const name of candidates) {
      if (visible.has(name)) continue;
      // The boundary counts '-' as a word character too, so a bare 'Edu-KNN'
      // is not found inside some longer hyphenated word.
      const pattern = new RegExp(
        String.raw`(?<![\w-])` + escapeRegExp(name) + String.raw`(?![\w-])`,
        'g',
      );
      if (!pattern.test(text)) continue;
      // Blank the mentions out so a shorter name that is a tail of this one
      // cannot be reported for the same words.
      text = text.replace(pattern, (match) => ' '.repeat(match.length));
      // The name is a node TYPE, but a repair is about a node, so the refs
      // still waiting to be introduced under that type travel with it. There
      // can be several — a graph with three Conv2d layers names them all —
      // and any one of them is a place the prose could be pointing.
      const waiting: NodeRef[] = [];
      for (const [ref, type] of typeOfRef) {
        if (visible.has(type)) continue;
        if (type === name || bareTypeName(type) === name) waiting.push(ref);
      }
      issues.push({
        code: 'prose-grounding',
        message: `Step ${index} names '${name}', which no step up to here puts on the canvas.`,
        steps: [index],
        refs: waiting,
      });
    }
  }

  return issues;
}

/** "foundations:Edu-KNN" -> "Edu-KNN"; an unqualified name is returned as is. */
function bareTypeName(type: string): string {
  const at = type.lastIndexOf(':');
  return at >= 0 ? type.slice(at + 1) : type;
}

/**
 * Blank out fenced blocks and inline spans, preserving length so nothing else
 * shifts. Showing `Conv2d(3, 32)` in a code sample is a legitimate thing for a
 * lesson to do — the whole point of some steps — and treating it as a claim
 * about the current canvas would make the rule unusable.
 */
function withoutCode(body: string): string {
  const blank = (match: string) => match.replace(/[^\n]/g, ' ');
  return body
    .replace(/^[ \t]*(```|~~~)[\s\S]*?^[ \t]*\1[ \t]*$/gm, blank)
    .replace(/(`+)[\s\S]*?\1/g, blank);
}

/** Node types may contain regex metacharacters; a name is a literal here. */
function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Every rule, in the order a reader can act on them.
 *
 * Nothing short-circuits. A caller feeding these back to the model wants the
 * whole list in one round trip — fixing C1 only to be told about C2 on the
 * next attempt burns a call per fault and lets the model "fix" one rule by
 * breaking another. Structure comes before prose because a step's prose is
 * only worth judging once it is settled which nodes the step holds.
 */
export function checkAll(
  ctx: CheckContext,
  steps: { body: string; refs: NodeRef[] }[],
): CheckIssue[] {
  return [
    ...checkPartition(ctx),
    ...checkContiguity(ctx),
    ...checkPrefixClosure(ctx),
    ...checkBalance(ctx),
    ...checkProseGrounding(steps, ctx),
  ];
}

/**
 * How many times a repair may sweep the grouping before it admits defeat.
 *
 * On a DAG every sweep moves at least one ref strictly later, so a fixed point
 * arrives in far fewer sweeps than there are nodes. The budget exists for the
 * shape that has no fixed point at all: a cycle, where A is pushed past B, B
 * is then pushed past A, and each sweep produces a grouping one step longer
 * than the last. A validated graph cannot contain one, which is exactly why
 * the guard is cheap to keep and would be expensive to omit.
 */
const MAX_REPAIR_PASSES = 32;

/**
 * Fix a grouping mechanically, without asking a model anything.
 *
 * The model returned a decomposition, not a diff, so a violation of C1/C2/C3
 * is an ORDERING mistake — the right nodes in the wrong steps — and ordering
 * is something the topology already answers. Re-asking the model would spend a
 * round trip to be told something the graph already knows, and would risk it
 * changing the node set while it was in there.
 *
 * A ref that arrives before something that feeds it is moved to just after its
 * last data-edge predecessor, which may mean a step that did not exist yet.
 * `changed` names the steps whose membership is no longer what the model wrote
 * — indices into the RETURNED array — so the caller can ask for prose for
 * exactly those and keep the rest verbatim.
 *
 * A predecessor that is in no step at all is left alone here. That is a
 * partition failure, and no amount of reordering answers it; `checkPartition`
 * names it in words the caller can act on. A ref that TWO steps both claim is
 * collapsed into one placement as a side effect of being moved, which is the
 * right answer but not one to rely on: C1 is still what reports it.
 */
export function repairGrouping(
  ctx: CheckContext,
): { groups: { refs: NodeRef[] }[]; changed: number[] } {
  const predecessors = dataPredecessors(ctx);
  // `origin` is the step the model wrote, carried along so `changed` survives
  // the renumbering that dropping an emptied step causes.
  const working: { origin: number | null; refs: NodeRef[] }[] = ctx.groups.map(
    (group, index) => ({ origin: index, refs: [...group.refs] }),
  );

  let settled = false;
  for (let pass = 0; pass < MAX_REPAIR_PASSES; pass += 1) {
    const stepOf = new Map<NodeRef, number>();
    for (const [index, group] of working.entries()) {
      for (const ref of group.refs) {
        if (!stepOf.has(ref)) stepOf.set(ref, index);
      }
    }

    // Every move is decided against ONE snapshot of the placement and applied
    // afterwards, so the result does not depend on which ref happened to be
    // examined first.
    const moves = new Map<NodeRef, number>();
    for (const [ref, at] of stepOf) {
      let latest = -1;
      for (const source of predecessors.get(ref) ?? []) {
        const sourceAt = stepOf.get(source);
        if (sourceAt !== undefined && sourceAt > latest) latest = sourceAt;
      }
      if (latest > at) moves.set(ref, latest + 1);
    }

    if (moves.size === 0) {
      settled = true;
      break;
    }

    const target = Math.max(...moves.values());
    while (working.length <= target) working.push({ origin: null, refs: [] });
    for (const group of working) {
      group.refs = group.refs.filter((ref) => !moves.has(ref));
    }
    for (const [ref, to] of moves) working[to]!.refs.push(ref);
  }

  // Out of budget means a cycle, and a half-finished reorder is worse than
  // none: the caller would rewrite prose for steps that are still wrong. Hand
  // back exactly what came in and let the C3 issues speak.
  if (!settled) {
    return {
      groups: ctx.groups.map((group) => ({ refs: [...group.refs] })),
      changed: [],
    };
  }

  const kept = working.filter((group) => group.refs.length > 0);
  const changed: number[] = [];
  const groups = kept.map((group, index) => {
    const before = group.origin === null ? undefined : ctx.groups[group.origin]?.refs;
    if (before !== undefined && sameMembers(before, group.refs)) {
      return { refs: [...group.refs] };
    }
    changed.push(index);
    // Only a step that is being rewritten anyway is re-sorted, so a step the
    // model wrote and kept comes back byte-for-byte as it was.
    return { refs: inCanonicalOrder(group.refs, ctx) };
  });

  return { groups, changed };
}

/** ref -> the refs feeding it along DATA edges. Trigger edges are not inputs. */
function dataPredecessors(ctx: CheckContext): Map<NodeRef, NodeRef[]> {
  const out = new Map<NodeRef, NodeRef[]>();
  for (const edge of ctx.graph.edges) {
    if (isTriggerEdge(edge)) continue;
    const target = ctx.byNodeId[edge.target];
    const source = ctx.byNodeId[edge.source];
    if (target === undefined || source === undefined) continue;
    const sources = out.get(target);
    if (sources) sources.push(source);
    else out.set(target, [source]);
  }
  return out;
}

/** Same set of refs, order and duplicates aside. */
function sameMembers(a: readonly NodeRef[], b: readonly NodeRef[]): boolean {
  const left = new Set(a);
  const right = new Set(b);
  if (left.size !== right.size) return false;
  for (const ref of left) if (!right.has(ref)) return false;
  return true;
}

/** Sort refs the way the graph says they are built. Unknown refs go last. */
function inCanonicalOrder(refs: readonly NodeRef[], ctx: CheckContext): NodeRef[] {
  const position = new Map(ctx.canonicalOrder.map((ref, index) => [ref, index]));
  return [...refs].sort(
    (a, b) =>
      (position.get(a) ?? Number.MAX_SAFE_INTEGER) - (position.get(b) ?? Number.MAX_SAFE_INTEGER),
  );
}

/** The refs of every node in the graph, in the graph's own node order. */
function graphRefs(ctx: CheckContext): NodeRef[] {
  const out: NodeRef[] = [];
  for (const node of ctx.graph.nodes) {
    const ref = ctx.byNodeId[node.id];
    if (ref !== undefined) out.push(ref);
  }
  return out;
}

/** Quote a set of names into a message so the reader can act on it. */
function list(values: readonly string[]): string {
  return values.map((value) => `'${value}'`).join(', ');
}
