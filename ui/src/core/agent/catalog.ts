import type { NodeDefinition } from '../../sdk/types';
import { DYNAMIC_PORT_NODE_TYPES } from '../lesson/lint';

export interface CatalogLine {
  nodeType: string;
  category: string;
  line: string;
}

/** One line per node: name, category, ports with types, param names, description. */
export function compactCatalog(defs: NodeDefinition[]): CatalogLine[] {
  return defs
    .filter(isOfferable)
    .map((definition) => ({
      nodeType: definition.node_name,
      category: definition.category,
      line: renderLine(definition),
    }))
    .sort(byCategoryThenName);
}

/**
 * Category first, then node name, alphabetically and ignoring case.
 *
 * The order has to be a function of the definitions and nothing else. The
 * catalog is re-sent on every turn and hashed into the lesson's provenance, so
 * an order that followed registry insertion would differ between two installs
 * holding the same nodes.
 *
 * Case is folded because a raw code-unit sort files `CNN` before `Classical`
 * and `Data` before `dataflow`, which reads as no order at all to whoever is
 * scanning the headings. `toLowerCase` rather than `toLocaleLowerCase`, and a
 * code-unit tie-break rather than `localeCompare`: both of the locale-aware
 * forms would sort differently for two users of the SAME install.
 */
function byCategoryThenName(a: CatalogLine, b: CatalogLine): number {
  return (
    compare(a.category.toLowerCase(), b.category.toLowerCase())
    || compare(a.category, b.category)
    || compare(a.nodeType.toLowerCase(), b.nodeType.toLowerCase())
    || compare(a.nodeType, b.nodeType)
  );
}

function compare(a: string, b: string): number {
  if (a === b) return 0;
  return a < b ? -1 : 1;
}

/**
 * The catalog as the model reads it: a heading per category, a line per node.
 *
 * The lines arrive already ordered, so this only has to notice where the
 * category changes. It does NOT re-sort, because the order is part of what
 * gets hashed into the lesson's provenance and two functions sorting the same
 * data by two slightly different rules is how that hash drifts.
 */
export function renderCatalog(lines: CatalogLine[]): string {
  if (lines.length === 0) {
    // Never an empty string. A model handed a blank catalog does not conclude
    // that there are no nodes; it concludes the prompt is malformed and
    // invents plausible node names to get on with the job.
    return 'There are no node types available in this install.';
  }

  const out: string[] = [];
  let category: string | undefined;
  for (const line of lines) {
    if (line.category !== category) {
      category = line.category;
      if (out.length > 0) out.push('');
      out.push(`## ${category}`);
    }
    out.push(line.line);
  }
  return out.join('\n');
}

/**
 * Full definitions for named types — the other half of the compact catalog.
 *
 * The catalog line is a shortlisting device: it is enough to choose a node and
 * not always enough to configure one, because the parameter list may have been
 * cut and the description certainly was. This is what the model calls when it
 * has chosen and needs the defaults, the ranges and the select options.
 *
 * An unknown name is skipped rather than raised. The model is already paying
 * for this round trip and a batch refused over one bad spelling costs it
 * another; the caller can see which names came back and say so.
 */
export function lookupDefinitions(
  defs: NodeDefinition[],
  names: string[],
): NodeDefinition[] {
  // Built from the offerable definitions only. Answering for a dynamic-port
  // node would make its exclusion from the catalog decorative: the model would
  // read the definition, wire the node up, and lose the whole build to lint.ts
  // at the very end.
  const byName = new Map(
    defs.filter(isOfferable).map((definition) => [definition.node_name, definition]),
  );

  const found: NodeDefinition[] = [];
  const seen = new Set<string>();
  for (const name of names) {
    if (seen.has(name)) continue;
    seen.add(name);
    const definition = byName.get(name);
    if (definition) found.push(definition);
  }
  return found;
}

/** How many near misses are worth naming. */
const MAX_SUGGESTIONS = 5;

/**
 * How alike two names have to be, as a fraction of the longer one, before
 * one is offered as the other's correction.
 */
const SIMILARITY_THRESHOLD = 0.5;

/**
 * A shared opening this long says the model has the right family in mind.
 *
 * `Convolution2d` and `Conv2d` are more than half different by edit distance
 * and are obviously the same intent; four characters of agreement is what
 * separates that from `Split` and `Linear`, which agree on nothing.
 */
const MIN_SHARED_PREFIX = 4;

/**
 * Names close enough to a misspelling to be worth naming back.
 *
 * A wrong `node_type` is the most common way a batch fails, and the host's own
 * message — "Unknown node type 'Conv2D'" — is honest but leaves the model to
 * guess again on the next turn. Answering the miss with the near hits turns a
 * wasted round trip into a corrected op, which at 25 turns is a real fraction
 * of the whole budget.
 *
 * Both the full name and the bare name are compared, because nothing on the
 * canvas or in the ops tells a model which pack a node came from: asking for
 * `Edu-KNN` when the registry says `foundations:Edu-KNN` is the expected
 * mistake, not a careless one. What comes back is always the registry's own
 * spelling, since that is the only string `add_node` will match.
 */
export function suggestNodeTypes(defs: NodeDefinition[], attempted: string): string[] {
  const target = normalizeName(attempted);
  if (!target) return [];

  const scored: { name: string; distance: number }[] = [];
  for (const definition of defs) {
    if (!isOfferable(definition)) continue;
    const name = definition.node_name;
    const candidates = [normalizeName(name), normalizeName(bareTypeName(name))];

    let best: number | undefined;
    for (const candidate of candidates) {
      if (!candidate) continue;
      const distance = editDistance(candidate, target);
      const longer = Math.max(candidate.length, target.length);
      const close =
        1 - distance / longer >= SIMILARITY_THRESHOLD
        || sharedPrefix(candidate, target) >= MIN_SHARED_PREFIX;
      if (close && (best === undefined || distance < best)) best = distance;
    }
    if (best !== undefined) scored.push({ name, distance: best });
  }

  // Closest first, and the name as the tie-break so two equally bad guesses
  // come back in the same order every time — the model sees this list inside
  // a failed tool result, and a list that reshuffled between identical turns
  // would read as new information.
  scored.sort((a, b) => a.distance - b.distance || compare(a.name, b.name));
  return scored.slice(0, MAX_SUGGESTIONS).map((entry) => entry.name);
}

/**
 * Case and punctuation removed, because neither is ever the real mistake.
 *
 * `Conv2D` for `Conv2d` and `Edu_KNN` for `Edu-KNN` are the same slip — the
 * model has the name and not the house style — and comparing them raw would
 * score them as distant.
 */
function normalizeName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '');
}

function sharedPrefix(a: string, b: string): number {
  const limit = Math.min(a.length, b.length);
  let i = 0;
  while (i < limit && a[i] === b[i]) i += 1;
  return i;
}

/**
 * Levenshtein distance, two rows at a time.
 *
 * Inputs are clipped first: a node name is a couple of dozen characters, but
 * `attempted` is whatever the model sent, and an unbounded product of two
 * lengths is not something to run once per catalog entry on the UI thread.
 */
function editDistance(a: string, b: string): number {
  const left = a.slice(0, 64);
  const right = b.slice(0, 64);
  if (left === right) return 0;
  if (!left.length) return right.length;
  if (!right.length) return left.length;

  let previous = Array.from({ length: right.length + 1 }, (_, i) => i);
  for (let i = 1; i <= left.length; i += 1) {
    const current = [i, ...new Array<number>(right.length).fill(0)];
    for (let j = 1; j <= right.length; j += 1) {
      const substitution = previous[j - 1]! + (left[i - 1] === right[j - 1] ? 0 : 1);
      current[j] = Math.min(substitution, previous[j]! + 1, current[j - 1]! + 1);
    }
    previous = current;
  }
  return previous[right.length]!;
}

const EXCLUDED = new Set(DYNAMIC_PORT_NODE_TYPES);

/**
 * Whether this node may be put in front of the model at all.
 *
 * `lint.ts` refuses any finished graph containing a node whose port count
 * comes from a parameter, so offering one here can only produce a build that
 * is thrown away afterwards — several minutes of the teacher's time and the
 * whole token budget, spent on a graph that was never going to be accepted.
 * Refusing to name it is cheaper than refusing the result.
 *
 * Matched on the BARE name, exactly as lint.ts does: a plugin shipping its own
 * `Split` renders through the same code path and diverges the same way.
 */
function isOfferable(definition: NodeDefinition): boolean {
  return !EXCLUDED.has(bareTypeName(definition.node_name));
}

/** "foundations:Split" -> "Split"; an unqualified name is returned as is. */
function bareTypeName(type: string): string {
  return type.slice(type.lastIndexOf(':') + 1);
}

/**
 * The per-line ceiling, in characters, at the usual four-characters-a-token.
 *
 * A real install carries on the order of 175 node types, and a full
 * `NodeDefinition` serializes to somewhere between 600 and 900 tokens — call
 * it 120k tokens for the catalog, which is the whole context window spent
 * before the conversation has started, and spent again on every single turn.
 * Fifty tokens a line brings the same 175 nodes down to about 9k, which is
 * affordable to re-send.
 */
export const MAX_CATALOG_LINE_CHARS = 200;

/** Character ceilings for the two lists, before the description gets the rest. */
const PORT_LIST_CHARS = 48;
const PARAM_LIST_CHARS = 56;

const SEPARATOR = ' — ';

function renderLine(definition: NodeDefinition): string {
  // Name and category are never abbreviated. They are the two things the
  // model cannot reconstruct from anything else on the line, and `add_node`
  // matches on the name exactly.
  const identity = `${definition.node_name} [${definition.category}]`;
  const inputs = capList(definition.inputs.map(portLabel), PORT_LIST_CHARS);
  const outputs = capList(definition.outputs.map(portLabel), PORT_LIST_CHARS);
  const params = capList(definition.params.map((p) => p.name), PARAM_LIST_CHARS);
  const head = `${identity} in: ${inputs} | out: ${outputs} | params: ${params}`;

  // The description is last in line for the budget on purpose. Port names and
  // parameter names are what a `connect` and a `set_params` are built out of,
  // and a model that guesses either one buys a failed op; the description only
  // helps it choose between nodes, and a shortened one still does that.
  const description = fit(
    firstClause(clean(definition.description)),
    MAX_CATALOG_LINE_CHARS - head.length - SEPARATOR.length,
  );
  const line = description ? `${head}${SEPARATOR}${description}` : head;

  // A node type long enough to blow the budget on its own would be a first:
  // the clamp is here so the ceiling is a guarantee rather than an intention.
  return line.length <= MAX_CATALOG_LINE_CHARS
    ? line
    : line.slice(0, MAX_CATALOG_LINE_CHARS);
}

function portLabel(port: { name: string; data_type: string }): string {
  return `${port.name}:${port.data_type}`;
}

/**
 * A comma-joined list, shortened to fit with a count of what was dropped.
 *
 * The count matters more than it looks. "in_channels,out_channels,+3 more"
 * tells the model there is something it has not been shown and that
 * `lookup_nodes` will show it; a silently shortened list reads as the whole
 * truth and the model never asks.
 */
function capList(items: string[], cap: number): string {
  if (items.length === 0) return '(none)';
  const whole = items.join(',');
  if (whole.length <= cap) return whole;

  const kept: string[] = [];
  for (const item of items) {
    const dropped = items.length - kept.length - 1;
    const candidate = [...kept, item].join(',');
    const rendered = dropped > 0 ? `${candidate},+${dropped} more` : candidate;
    if (rendered.length > cap) break;
    kept.push(item);
  }

  const dropped = items.length - kept.length;
  if (kept.length === 0) return `+${dropped} more`;
  return `${kept.join(',')},+${dropped} more`;
}

/** Trim to `room` characters, preferring a word boundary over a clean cut. */
function fit(text: string, room: number): string {
  if (room <= 0) return '';
  if (text.length <= room) return text;
  // Below this there is no room for anything but the marker, and a
  // three-character description is worse than none.
  if (room <= 8) return '';
  const cut = text.slice(0, room - 3);
  const lastSpace = cut.lastIndexOf(' ');
  const body = lastSpace > room / 2 ? cut.slice(0, lastSpace) : cut;
  return `${body.trimEnd()}...`;
}

/**
 * A node description reduced to plain prose on a single line.
 *
 * Descriptions are written for the node inspector, which renders Markdown and
 * KaTeX across several lines, so a good many of them carry a formula and a
 * hard line break. Neither means anything in a catalog line: the formula costs
 * tokens the model could be spending on the graph, and a newline would split
 * one node across two lines of what is meant to be a line-per-node listing.
 *
 * Math is removed BEFORE the first sentence is taken, because a formula is
 * free to contain a full stop ("$p=0.5$") and taking the sentence first would
 * cut the description off in the middle of one.
 */
function clean(description: string): string {
  return description
    // Display math first: the inline rule below would otherwise match the two
    // opening dollars and swallow only half of a `$$...$$` span.
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$[^$]*\$/g, ' ')
    // A dollar left over from an unbalanced span, and any macro written
    // outside math at all. Both are noise on their own.
    .replace(/\$/g, ' ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/\\/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * The first sentence, with its terminator dropped.
 *
 * A full stop is only a sentence boundary when whitespace or the end of the
 * string follows it, because node descriptions routinely quote the torch call
 * they wrap — splitting on every '.' truncates "wraps nn.Conv2d" to "wraps nn"
 * and leaves the model guessing at what the node actually is.
 */
function firstClause(description: string): string {
  const match = /^([\s\S]*?[.!?])(?:\s|$)/.exec(description);
  const sentence = match?.[1] ?? description;
  return sentence.replace(/[.!?]+$/, '').trim();
}
