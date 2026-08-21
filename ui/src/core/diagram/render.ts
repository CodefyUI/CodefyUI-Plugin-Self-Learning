/**
 * Adapted from CodefyUI's `frontend/src/utils/exportDiagram.ts` (same author,
 * same project family), with the changes described below.
 *
 * Render a graph as a standalone, self-contained SVG showing the
 * **architecture**: one card per node — its name on top, its input ports on
 * the left and its output ports on the right, each labelled with the data type
 * that flows through it — wired together by the directed connections.
 *
 * Built straight from the node/edge data rather than from a screenshot, so the
 * output is deterministic, needs no browser layout, and stays crisp at any
 * size. This plugin's step pictures ARE screenshots of the real canvas, which
 * is the honest thing to show a student; this renderer covers the two jobs a
 * screenshot cannot do — the architecture overview at the top of a lesson,
 * where the whole graph has to be legible at one glance, and the fallback when
 * a screenshot fails its own self-check.
 *
 * What changed on the way over from the editor, and why:
 *
 *  - **Typed against the serialized graph.** The editor's version took React
 *    Flow `Node`/`Edge` objects carrying a resolved `definition` on every
 *    node. This plugin has neither library nor those objects: it holds the
 *    bytes `api.graph.getGraph()` answers with, and a separate catalog from
 *    `getNodeDefinitions()`. Ports and categories are therefore looked up by
 *    node type in that catalog, and a type the catalog does not know still
 *    renders (see `resolveEntryPorts`) rather than throwing.
 *  - **No auto-layout, and no dagre.** The editor offered a re-layout mode.
 *    Here the positions are decided upstream and frozen, because each step
 *    picture has to agree with the canvas screenshot beside it, so the layout
 *    is always `preserve` and the dependency is gone.
 *  - **A frame override.** `options.viewBox` fixes what the picture frames so
 *    a lesson's step pictures are cropped identically and the graph appears to
 *    grow in place. {@link computeViewBox} produces one for a whole graph.
 *  - **Optional parameters.** `options.showParams` draws each node's set
 *    parameters in its card. The editor's version omitted them on purpose —
 *    it exported one clean structural diagram — but a lesson step is often a
 *    parameter, and a picture that cannot show it is not illustrating the step.
 *  - **Edge colour comes from the catalog only.** The editor could also
 *    recover a data type from the stroke colour React Flow had painted an edge
 *    with. A serialized edge carries no style, so that path is dead here and
 *    was removed; the source port names the type outright.
 *  - **The rasterizer moved out.** `svgToPngBlob` shipped in the same file in
 *    the editor. Everything here is a pure string builder, which is what lets
 *    it live in `core/`; turning the result into a PNG needs an `Image` and a
 *    canvas, so it lives in `host/svgToPng.ts` and imports
 *    {@link svgDimensions} from here.
 */
import { DIAGRAM_THEMES } from './theme';
import type {
  DiagramTheme,
  GraphToSvgOptions,
  NodeDefinition,
  PortDefinition,
  SerializedGraph,
  SerializedGraphEdge,
  SerializedGraphNode,
  ViewBox,
} from './types';

// ── Card geometry ──
const TITLE_FS = 15; // node name font size
const TITLE_H = 34; // title band height
const PORT_FS = 11.5; // port label font size
const ROW_H = 20; // height of one port row
const PAD_V = 8; // vertical padding around the ports area
const PAD_H = 12; // horizontal padding inside the card
const DOT_R = 3.5; // port marker radius
const DOT_SPACE = 14; // horizontal room a port dot + gap occupies
const ARROW_SIZE = 6; // arrowhead marker size (small, dainty head)
const MIN_W = 160; // minimum card width (tall & slim cards)
const EMPTY_BODY = 12; // bottom padding for a node that has no body rows
const PADDING = 48; // outer canvas padding around the whole diagram
const FONT_FAMILY =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
// Labels longer than these are truncated with an ellipsis so cards stay tidy.
const MAX_LABEL_CHARS = 28;
const MAX_PORT_CHARS = 24;
// A parameter value can be arbitrarily long — `SequentialModel.layers` is a
// whole nested architecture serialized into one string — so both halves of the
// row are capped. Past the cap the card stops growing, which is the difference
// between a truncated value and a diagram one node has stretched off the page.
const MAX_PARAM_NAME_CHARS = 20;
const MAX_PARAM_VALUE_CHARS = 24;

/**
 * The node type the editor draws with a trigger handle, and the two handle ids
 * a trigger edge uses. Matched exactly rather than as a family, the same way
 * `core/lesson/lint.ts` matches it: a plugin node called `myplugin:Start`
 * renders through the plugin bridge and has no trigger handle at all.
 */
const START_NODE_TYPE = 'Start';
const TRIGGER_SOURCE_HANDLE = 'trigger';
const TRIGGER_TARGET_HANDLE = '__trigger';

/**
 * Serialized types that are annotation, not architecture. The editor writes
 * `note`; `noteNode` is its React Flow type, accepted too so a graph that came
 * through a live-canvas path rather than the serializer cannot leak a sticky
 * note into a diagram.
 */
const NOTE_TYPES = new Set(['note', 'noteNode']);

/** A reusable subgraph serializes as `preset:<name>`. */
const PRESET_PREFIX = 'preset:';

/** One `name = value` line drawn in a card's parameter section. */
interface ParamRow {
  name: string;
  value: string;
}

interface Entry {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  label: string;
  isStart: boolean;
  inputs: PortDefinition[];
  outputs: PortDefinition[];
  params: ParamRow[];
}

/** Escape text for safe embedding in XML/SVG. */
function esc(s: string): string {
  return s.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]!,
  );
}

/** Round to 2 decimals to keep the markup compact. */
function r2(n: number): number {
  return Math.round(n * 100) / 100;
}

/** Rough text width estimate (no DOM) — good enough for card sizing. */
function estTextWidth(text: string, fontSize: number, bold = false): number {
  return text.length * fontSize * (bold ? 0.62 : 0.55);
}

/** Truncate with an ellipsis, so a long string cannot widen a card forever. */
function clamp(text: string, max: number): string {
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

/** A Start/entry node — drawn green and targeted at its top-left corner. */
function isStartNode(node: SerializedGraphNode): boolean {
  return node.type === START_NODE_TYPE;
}

/** Border/title colour: Start green, else preset gold, else category, else neutral. */
function nodeColor(
  node: SerializedGraphNode,
  definition: NodeDefinition | undefined,
  theme: DiagramTheme,
): string {
  if (isStartNode(node)) return theme.startColor;
  if (node.type.startsWith(PRESET_PREFIX)) return theme.presetColor;
  const category = definition?.category;
  return (category && theme.categoryColors[category]) || theme.fallbackColor;
}

/** Port-dot / wire colour for a data type, in this theme's palette. */
function portColor(dataType: string, theme: DiagramTheme): string {
  return theme.typeColors[dataType.toUpperCase()] ?? theme.typeColors.ANY!;
}

/**
 * Display title for a node, truncated with an ellipsis when overly long.
 *
 * A serialized node has no `label` field — the editor writes its type there —
 * so the type is the name a reader sees, and the id is the last resort. A
 * caller that has a better name for a node may still put one in `data.label`,
 * because `data` is open, and it wins.
 */
function nodeLabel(node: SerializedGraphNode): string {
  const label = node.data.label;
  const raw = (typeof label === 'string' && label) || node.type || node.id;
  return clamp(raw, MAX_LABEL_CHARS);
}

/**
 * Split a port into its display name and data type. The name is truncated (the
 * type is short and always kept whole) so the combined label stays tidy.
 */
function portParts(p: PortDefinition): { name: string; type: string } {
  const type = p.data_type;
  const maxName = Math.max(1, MAX_PORT_CHARS - type.length - 3); // 3 = " : "
  return { name: clamp(p.name, maxName), type };
}

/** Estimated rendered width of a port row: "name : " (normal) + TYPE (bold) + dot. */
function portWidth(p: PortDefinition): number {
  const { name, type } = portParts(p);
  return DOT_SPACE + estTextWidth(`${name} : `, PORT_FS) + estTextWidth(type, PORT_FS, true);
}

/** SVG markup for a port label: the name in normal weight, the TYPE in bold. */
function portTspans(p: PortDefinition): string {
  const { name, type } = portParts(p);
  return `<tspan>${esc(name)} : </tspan><tspan font-weight="700">${esc(type)}</tspan>`;
}

/** Stable, id-safe token derived from a colour string (for `marker` ids). */
function colorId(color: string): string {
  return color.replace(/[^a-zA-Z0-9]/g, '');
}

/**
 * One parameter value as a reader should see it, or `null` for a parameter
 * that is not set.
 *
 * `null` is how the editor spells "no value", and a row reading
 * `scheduler = null` teaches nothing the row's absence does not — so those are
 * dropped rather than drawn. Everything else is shown, including an empty
 * string: somebody chose it.
 */
function formatParamValue(value: unknown): string | null {
  if (value === null || value === undefined) return null;
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  try {
    // A structured value (a list of layer sizes, a nested config) is shown as
    // the JSON it is, then truncated like any other long value.
    return JSON.stringify(value) ?? null;
  } catch {
    // Circular, or a value whose own `toJSON` threw. A parameter that cannot
    // be written down is one the picture is better off not claiming to show.
    return null;
  }
}

/**
 * The parameter rows to draw for one node, in the graph's own key order.
 *
 * The order is the graph's and not the definition's on purpose: `data.params`
 * is what this node is actually set to, listed the way whatever built the
 * graph listed it, and a lesson's step pictures should not reshuffle
 * themselves because the catalog happens to declare the knobs in another
 * order.
 */
function buildParamRows(node: SerializedGraphNode): ParamRow[] {
  const rows: ParamRow[] = [];
  for (const [name, raw] of Object.entries(node.data.params ?? {})) {
    const value = formatParamValue(raw);
    if (value === null) continue;
    rows.push({
      name: clamp(name, MAX_PARAM_NAME_CHARS),
      value: clamp(value, MAX_PARAM_VALUE_CHARS),
    });
  }
  return rows;
}

/** Estimated rendered width of a parameter row: "name = " (normal) + value (bold). */
function paramWidth(row: ParamRow): number {
  return estTextWidth(`${row.name} = `, PORT_FS) + estTextWidth(row.value, PORT_FS, true);
}

/** A port the catalog never declared, inferred from an edge attached to it. */
function impliedPort(name: string): PortDefinition {
  // ANY is the honest data type for a port nothing has declared, and it is
  // already the palette's neutral grey, so the diagram says "unknown" in the
  // colour it says "unknown" everywhere else.
  return { name, data_type: 'ANY', description: '', optional: false };
}

/**
 * The ports a node's own edges prove it must have.
 *
 * Used only for a node type the catalog does not know. Trigger handles are
 * excluded because a trigger is control flow, not a port — the renderer draws
 * those edges to the card's corner — and a blank handle names nothing, so it
 * implies nothing. Each handle appears once, in the order the edges first
 * mention it, which makes the result a function of the graph rather than of
 * how many wires happen to land on the same place.
 */
function impliedPorts(
  nodeId: string,
  edges: readonly SerializedGraphEdge[],
): { inputs: PortDefinition[]; outputs: PortDefinition[] } {
  const inputs = new Map<string, PortDefinition>();
  const outputs = new Map<string, PortDefinition>();
  for (const edge of edges) {
    const into = edge.targetHandle;
    if (edge.target === nodeId && into && into !== TRIGGER_TARGET_HANDLE && !inputs.has(into)) {
      inputs.set(into, impliedPort(into));
    }
    const outOf = edge.sourceHandle;
    if (
      edge.source === nodeId &&
      outOf &&
      outOf !== TRIGGER_SOURCE_HANDLE &&
      !outputs.has(outOf)
    ) {
      outputs.set(outOf, impliedPort(outOf));
    }
  }
  return { inputs: [...inputs.values()], outputs: [...outputs.values()] };
}

/**
 * The ports to draw for one node.
 *
 * A Start node is a pure entry marker — a green box with an outgoing line — so
 * its trigger port is not drawn.
 *
 * A definition that exists is authoritative, including about what a node does
 * NOT have: an edge drawn to a handle the catalog does not declare is a fault
 * worth seeing in the picture, not one to paper over with an invented row.
 * Only a node whose type the catalog has never heard of falls back to reading
 * its ports off its own edges, and that case is real — a plugin that is not
 * installed here, a graph older than a rename, a catalog fetched a moment too
 * early. A poorer diagram beats an exception, because the caller asking for
 * this one has already had a screenshot fail.
 */
function resolveEntryPorts(
  node: SerializedGraphNode,
  definition: NodeDefinition | undefined,
  edges: readonly SerializedGraphEdge[],
): { inputs: PortDefinition[]; outputs: PortDefinition[] } {
  if (isStartNode(node)) return { inputs: [], outputs: [] };
  if (!definition) return impliedPorts(node.id, edges);
  return { inputs: definition.inputs, outputs: definition.outputs };
}

/** Build a sized card descriptor for a node from its content. */
function buildEntry(
  node: SerializedGraphNode,
  definition: NodeDefinition | undefined,
  edges: readonly SerializedGraphEdge[],
  theme: DiagramTheme,
  options: GraphToSvgOptions,
): Entry {
  const { inputs, outputs } = resolveEntryPorts(node, definition, edges);
  const label = nodeLabel(node);
  const params = options.showParams ? buildParamRows(node) : [];
  // Inputs, outputs and parameters are stacked in separate rows (a single
  // column), so the card grows tall & slim rather than wide. Width fits the
  // longest single row; height fits every row there is.
  const totalRows = inputs.length + outputs.length + params.length;

  let labelW = 0;
  for (const p of [...inputs, ...outputs]) {
    labelW = Math.max(labelW, portWidth(p));
  }
  for (const row of params) {
    labelW = Math.max(labelW, paramWidth(row));
  }
  const w = Math.max(MIN_W, estTextWidth(label, TITLE_FS, true) + PAD_H * 2, labelW + PAD_H * 2);
  const h = TITLE_H + (totalRows > 0 ? PAD_V * 2 + totalRows * ROW_H : EMPTY_BODY);

  return {
    x: node.position.x,
    y: node.position.y,
    w,
    h,
    color: nodeColor(node, definition, theme),
    label,
    isStart: isStartNode(node),
    inputs,
    outputs,
    params,
  };
}

/**
 * Y centre of body row `idx` within a card. The rows are one sequence, in the
 * order inputs, outputs, parameters — which is why adding parameters at the
 * bottom leaves every edge anchor where it was.
 */
function rowY(e: Entry, idx: number): number {
  return e.y + TITLE_H + PAD_V + (idx + 0.5) * ROW_H;
}

/**
 * Every node this renderer will draw, keyed by id, sized and positioned.
 *
 * Note nodes are excluded here rather than filtered later, so an edge that
 * ends on one is dropped by the same lookup that drops an edge to a node id
 * the graph does not contain.
 */
function buildEntries(
  graph: SerializedGraph,
  definitions: NodeDefinition[],
  theme: DiagramTheme,
  options: GraphToSvgOptions,
): Map<string, Entry> {
  const catalog = new Map(definitions.map((d) => [d.node_name, d]));
  const entries = new Map<string, Entry>();
  for (const node of graph.nodes) {
    if (NOTE_TYPES.has(node.type)) continue;
    entries.set(node.id, buildEntry(node, catalog.get(node.type), graph.edges, theme, options));
  }
  return entries;
}

/**
 * The frame the given cards need: their bounding box, plus the outer padding.
 *
 * A graph with nothing to draw yields a zero-size box at the origin, which is
 * still `PADDING` of air on every side — an empty picture rather than an
 * inverted one.
 */
function boxOf(entries: Map<string, Entry>): ViewBox {
  let minX = 0;
  let minY = 0;
  let maxX = 0;
  let maxY = 0;
  if (entries.size > 0) {
    minX = Infinity;
    minY = Infinity;
    maxX = -Infinity;
    maxY = -Infinity;
    for (const e of entries.values()) {
      if (e.x < minX) minX = e.x;
      if (e.y < minY) minY = e.y;
      if (e.x + e.w > maxX) maxX = e.x + e.w;
      if (e.y + e.h > maxY) maxY = e.y + e.h;
    }
  }
  return {
    x: r2(minX - PADDING),
    y: r2(minY - PADDING),
    width: r2(maxX - minX + PADDING * 2),
    height: r2(maxY - minY + PADDING * 2),
  };
}

/**
 * The frame {@link graphToSvg} would compute for this graph on its own.
 *
 * Compute it once over the finished graph and hand it to every step's render
 * as `options.viewBox`, and the pictures share one frame: the graph grows into
 * a still picture instead of each step being cropped to its own contents.
 *
 * `definitions` and `options` must be the SAME ones the pictures are rendered
 * with, because both change how big a card is — ports and parameters are rows,
 * and rows are height. Options that only change colour make no difference, and
 * a `viewBox` already in `options` is ignored here: this function's whole job
 * is to produce one.
 */
export function computeViewBox(
  graph: SerializedGraph,
  definitions: NodeDefinition[] = [],
  options: GraphToSvgOptions = {},
): ViewBox {
  // Sizing never depends on the palette, so the theme this builds cards with
  // is not a choice the caller has to make (or get wrong).
  return boxOf(buildEntries(graph, definitions, DIAGRAM_THEMES.light, options));
}

/**
 * Convert a graph to an SVG string. Note nodes are excluded, and edges are
 * drawn only when both endpoints are real (non-note) nodes.
 *
 * `definitions` is the catalog from `api.graph.getNodeDefinitions()`; it is
 * where a node's ports and category come from. It is optional because a
 * diagram of a graph whose catalog is unavailable is still worth more than an
 * exception: an unknown node keeps its title, wears the neutral accent, and
 * takes its ports from the handles its own edges attach to.
 */
export function graphToSvg(
  graph: SerializedGraph,
  definitions: NodeDefinition[] = [],
  options: GraphToSvgOptions = {},
): string {
  const theme = DIAGRAM_THEMES[options.theme ?? 'light'];
  const preserveEdgeColors = options.preserveEdgeColors ?? true;

  const entries = buildEntries(graph, definitions, theme, options);

  // The frame: whatever the caller fixed it at, else the box these cards need.
  // Both are in graph coordinates and both already include the padding, so the
  // drawing is simply shifted until the frame's origin is the picture's corner.
  const box = options.viewBox ?? boxOf(entries);
  const width = r2(box.width);
  const height = r2(box.height);
  const offsetX = -box.x;
  const offsetY = -box.y;

  // ── Edges (drawn under the cards), anchored at the exact port rows ──
  const edgeParts: string[] = [];
  const markerColors = new Map<string, string>();
  for (const e of graph.edges) {
    const s = entries.get(e.source);
    const t = entries.get(e.target);
    if (!s || !t) continue; // endpoint is a note or missing — skip
    // Trigger/control-flow edges (from a Start node) are not data: they point
    // at the target's top-left corner rather than an input port, and are drawn
    // in the Start green.
    const isTrigger =
      e.targetHandle === TRIGGER_TARGET_HANDLE || e.sourceHandle === TRIGGER_SOURCE_HANDLE;

    // Outputs sit below the inputs, so an output's row is offset by the input count.
    const outIdx = e.sourceHandle ? s.outputs.findIndex((p) => p.name === e.sourceHandle) : -1;
    const sourcePort = outIdx >= 0 ? s.outputs[outIdx] : undefined;
    const color = isTrigger
      ? theme.startColor
      : edgeColor(theme, preserveEdgeColors, sourcePort?.data_type);
    markerColors.set(colorId(color), color);

    const sx = s.x + s.w;
    const sy = outIdx >= 0 ? rowY(s, s.inputs.length + outIdx) : s.y + s.h / 2;

    let tx: number;
    let ty: number;
    if (isTrigger) {
      tx = t.x; // top-left corner
      ty = t.y;
    } else {
      const inIdx = e.targetHandle ? t.inputs.findIndex((p) => p.name === e.targetHandle) : -1;
      tx = t.x;
      ty = inIdx >= 0 ? rowY(t, inIdx) : t.y + t.h / 2;
    }
    const dx = Math.max(40, Math.abs(tx - sx) / 2);
    const d = `M${r2(sx)},${r2(sy)} C${r2(sx + dx)},${r2(sy)} ${r2(tx - dx)},${r2(ty)} ${r2(tx)},${r2(ty)}`;
    edgeParts.push(
      `<path d="${d}" fill="none" stroke="${esc(color)}" stroke-width="2" ` +
        `marker-end="url(#arrow-${colorId(color)})" />`,
    );
  }

  // One arrowhead marker per distinct edge colour so every arrow matches its line.
  const markers = Array.from(markerColors.entries())
    .map(
      ([id, color]) =>
        `<marker id="arrow-${id}" viewBox="0 0 10 10" refX="8" refY="5" ` +
        `markerWidth="${ARROW_SIZE}" markerHeight="${ARROW_SIZE}" orient="auto-start-reverse">` +
        `<path d="M0,0 L10,5 L0,10 z" fill="${esc(color)}" /></marker>`,
    )
    .join('');

  // ── Cards (drawn over the edges) ──
  const nodeParts: string[] = [];
  for (const e of entries.values()) {
    nodeParts.push(renderCard(e, theme));
  }

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" ` +
    `viewBox="0 0 ${width} ${height}">` +
    `<defs>${markers}</defs>` +
    `<rect width="${width}" height="${height}" fill="${theme.background}" />` +
    `<g transform="translate(${r2(offsetX)},${r2(offsetY)})">` +
    edgeParts.join('') +
    nodeParts.join('') +
    `</g>` +
    `</svg>`
  );
}

/**
 * Stroke for one edge, in the theme being exported.
 *
 * When colours are preserved the edge is painted in the theme's hue for the
 * data type it carries, read from the source port in the catalog. An edge
 * whose type cannot be resolved — no handle, an unknown node type, a catalog
 * that was not supplied — falls back to the theme's neutral wire, which is the
 * one colour whose contrast against this page has been measured.
 */
function edgeColor(theme: DiagramTheme, preserve: boolean, dataType?: string): string {
  if (!preserve || !dataType) return theme.edgeStroke;
  return portColor(dataType, theme);
}

/** A faint horizontal rule in the card's accent colour, spanning its width. */
function cardRule(e: Entry, y: number): string {
  return (
    `<line x1="${r2(e.x + 8)}" y1="${r2(y)}" x2="${r2(e.x + e.w - 8)}" y2="${r2(y)}" ` +
    `stroke="${esc(e.color)}" stroke-opacity="0.35" stroke-width="1" />`
  );
}

/**
 * Render one node card: title on top, then inputs and outputs stacked in
 * separate rows (inputs above, outputs below). Start nodes get a light-green
 * fill so the entry point stands out.
 */
function renderCard(e: Entry, theme: DiagramTheme): string {
  const parts: string[] = ['<g>'];

  // Card surface (light green for Start) + accent-coloured border.
  parts.push(
    `<rect x="${r2(e.x)}" y="${r2(e.y)}" width="${r2(e.w)}" height="${r2(e.h)}" ` +
      `rx="8" ry="8" fill="${e.isStart ? theme.startFill : theme.nodeFill}" ` +
      `stroke="${esc(e.color)}" stroke-width="1.5" />`,
  );

  // Title — horizontally centred, larger, in the accent colour. A node with a
  // body keeps its title in the top band; a body-less node (e.g. Start)
  // centres the title in the whole card so the text sits dead-centre.
  const hasBody = e.inputs.length + e.outputs.length + e.params.length > 0;
  const titleY = e.y + (hasBody ? TITLE_H / 2 : e.h / 2);
  parts.push(
    `<text x="${r2(e.x + e.w / 2)}" y="${r2(titleY)}" text-anchor="middle" ` +
      `dominant-baseline="central" font-family="${FONT_FAMILY}" font-size="${TITLE_FS}" ` +
      `font-weight="700" fill="${esc(e.color)}">${esc(e.label)}</text>`,
  );

  if (hasBody) {
    parts.push(cardRule(e, e.y + TITLE_H)); // under the title

    // Inputs — upper rows, left-aligned with the dot on the left.
    e.inputs.forEach((p, i) => {
      const cy = rowY(e, i);
      parts.push(
        `<circle cx="${r2(e.x + PAD_H)}" cy="${r2(cy)}" r="${DOT_R}" fill="${esc(portColor(p.data_type, theme))}" />` +
          `<text x="${r2(e.x + PAD_H + DOT_SPACE - 4)}" y="${r2(cy)}" text-anchor="start" ` +
          `dominant-baseline="central" font-family="${FONT_FAMILY}" font-size="${PORT_FS}" ` +
          `fill="${theme.nodeText}">${portTspans(p)}</text>`,
      );
    });

    // Divider between the input layer and the output layer.
    if (e.inputs.length > 0 && e.outputs.length > 0) {
      parts.push(cardRule(e, e.y + TITLE_H + PAD_V + e.inputs.length * ROW_H));
    }

    // Outputs — lower rows, right-aligned with the dot on the right.
    e.outputs.forEach((p, j) => {
      const cy = rowY(e, e.inputs.length + j);
      parts.push(
        `<circle cx="${r2(e.x + e.w - PAD_H)}" cy="${r2(cy)}" r="${DOT_R}" fill="${esc(portColor(p.data_type, theme))}" />` +
          `<text x="${r2(e.x + e.w - PAD_H - DOT_SPACE + 4)}" y="${r2(cy)}" text-anchor="end" ` +
          `dominant-baseline="central" font-family="${FONT_FAMILY}" font-size="${PORT_FS}" ` +
          `fill="${theme.nodeText}">${portTspans(p)}</text>`,
      );
    });

    // Parameters — the bottom section, below every port, left-aligned with no
    // dot: nothing connects to a parameter, so a port marker would be a lie.
    const portRows = e.inputs.length + e.outputs.length;
    if (portRows > 0 && e.params.length > 0) {
      parts.push(cardRule(e, e.y + TITLE_H + PAD_V + portRows * ROW_H));
    }
    e.params.forEach((p, k) => {
      const cy = rowY(e, portRows + k);
      parts.push(
        `<text x="${r2(e.x + PAD_H)}" y="${r2(cy)}" text-anchor="start" ` +
          `dominant-baseline="central" font-family="${FONT_FAMILY}" font-size="${PORT_FS}" ` +
          `fill="${theme.nodeText}"><tspan>${esc(p.name)} = </tspan>` +
          // The VALUE is bold, where a port row bolds the TYPE: the value is
          // what a step is usually about ("set out_channels to 32").
          `<tspan font-weight="700">${esc(p.value)}</tspan></text>`,
      );
    });
  }

  parts.push('</g>');
  return parts.join('');
}

/** Pull the pixel dimensions out of an SVG produced by {@link graphToSvg}. */
export function svgDimensions(svg: string): { width: number; height: number } {
  const w = svg.match(/<svg[^>]*\bwidth="([0-9.]+)"/);
  const h = svg.match(/<svg[^>]*\bheight="([0-9.]+)"/);
  return { width: w ? Number(w[1]) : 0, height: h ? Number(h[1]) : 0 };
}
