import { describe, expect, it } from 'vitest';
import { computeViewBox, graphToSvg, svgDimensions } from './render';
import {
  CATEGORY_COLORS,
  CATEGORY_COLORS_ON_LIGHT,
  DATA_TYPE_COLORS_ON_LIGHT,
  DIAGRAM_THEMES,
} from './theme';
import type {
  DiagramThemeName,
  NodeDefinition,
  PortDefinition,
  SerializedGraph,
  SerializedGraphEdge,
  SerializedGraphNode,
} from './types';

// ── Helpers ───────────────────────────────────────────────────────────

function port(name: string, data_type = 'TENSOR'): PortDefinition {
  return { name, data_type, description: '', optional: false };
}

function mkDef(node_name: string, over: Partial<NodeDefinition> = {}): NodeDefinition {
  return {
    node_name,
    category: 'CNN',
    description: '',
    inputs: [],
    outputs: [],
    params: [],
    ...over,
  };
}

function node(
  id: string,
  type: string,
  over: { x?: number; y?: number; data?: Record<string, unknown> } = {},
): SerializedGraphNode {
  return {
    id,
    type,
    position: { x: over.x ?? 0, y: over.y ?? 0 },
    data: { params: {}, ...(over.data ?? {}) },
  };
}

function edge(
  id: string,
  source: string,
  target: string,
  handles: { sourceHandle?: string; targetHandle?: string } = {},
): SerializedGraphEdge {
  return {
    id,
    source,
    target,
    sourceHandle: handles.sourceHandle ?? '',
    targetHandle: handles.targetHandle ?? '',
  };
}

function graph(nodes: SerializedGraphNode[], edges: SerializedGraphEdge[] = []): SerializedGraph {
  return { nodes, edges };
}

/** Count non-overlapping occurrences of `needle` in `hay`. */
function count(hay: string, needle: string): number {
  return hay.split(needle).length - 1;
}

/** Parse as XML and surface any well-formedness error element. */
function wellFormed(svg: string): boolean {
  const doc = new DOMParser().parseFromString(svg, 'application/xml');
  return doc.querySelector('parsererror') === null;
}

/** Extract every edge path's `d` attribute. */
function edgePaths(svg: string): string[] {
  return [...svg.matchAll(/<path d="([^"]+)" fill="none"/g)].map((m) => m[1]!);
}

/** Width of the first node card (the rect carrying rx="8"). */
function firstCardWidth(svg: string): number {
  const m = svg.match(/<rect x="[^"]*" y="[^"]*" width="([0-9.]+)"[^>]*rx="8"/);
  return m ? Number(m[1]) : NaN;
}

/** A port label renders as `<tspan>name : </tspan><tspan font-weight="700">TYPE</tspan>`. */
function hasPortLabel(svg: string, name: string, type: string): boolean {
  return (
    svg.includes(`>${name} : </tspan>`) &&
    svg.includes(`<tspan font-weight="700">${type}</tspan>`)
  );
}

/** Y coordinate of a node's centred title text, matched by its label. */
function titleY(svg: string, label: string): number {
  const m = svg.match(
    new RegExp(`<text x="[^"]*" y="([0-9.]+)"[^>]*font-weight="700"[^>]*>${label}<`),
  );
  return m ? Number(m[1]) : NaN;
}

/** Centre-Y of every port dot in the SVG. */
function dotYs(svg: string): number[] {
  return [...svg.matchAll(/<circle cx="[^"]*" cy="([0-9.]+)"/g)].map((m) => Number(m[1]));
}

interface Card {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Parse each card's box (keyed by its title text) out of the rendered SVG. */
function parseCards(svg: string): Record<string, Card> {
  const cards: Record<string, Card> = {};
  for (const chunk of svg.split('<g>').slice(1)) {
    const rect = chunk.match(
      /<rect x="([0-9.-]+)" y="([0-9.-]+)" width="([0-9.]+)" height="([0-9.]+)"/,
    );
    const title = chunk.match(/font-weight="700"[^>]*>([^<]+)</);
    if (rect && title) {
      cards[title[1]!] = { x: +rect[1]!, y: +rect[2]!, w: +rect[3]!, h: +rect[4]! };
    }
  }
  return cards;
}

/** The `<g transform="translate(...)">` that positions the whole drawing. */
function frameTransform(svg: string): string {
  return svg.match(/<g transform="(translate\([^"]*\))">/)![1]!;
}

/** The `viewBox` attribute of the root `svg` element. */
function viewBoxAttr(svg: string): string {
  return svg.match(/<svg[^>]*\bviewBox="([^"]*)"/)![1]!;
}

// ── The renderer, as vendored ─────────────────────────────────────────

describe('graphToSvg', () => {
  it('renders a well-formed SVG with one card per node and one path per edge', () => {
    const svg = graphToSvg(
      graph([node('a', 'Linear'), node('b', 'ReLU', { x: 300 })], [edge('e1', 'a', 'b')]),
    );

    expect(svg.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(svg).toContain('<svg xmlns="http://www.w3.org/2000/svg"');
    expect(svg).toContain('viewBox="0 0 ');
    expect(wellFormed(svg)).toBe(true);
    expect(count(svg, 'rx="8"')).toBe(2); // one card per node
    expect(count(svg, 'marker-end=')).toBe(1); // one edge
    expect(svg).toContain('>Linear<');
    expect(svg).toContain('>ReLU<');
    expect(count(svg, '<marker')).toBe(1);
    expect(svg).toContain('markerWidth="6"'); // small arrowhead
  });

  it('computes the bounding box across vertically stacked nodes', () => {
    // Two cards at the same x but different y: the second does not extend the
    // right edge (exercises the "not wider" branch of the bbox scan).
    const svg = graphToSvg(graph([node('a', 'Top'), node('b', 'Bottom', { y: 200 })]));
    // width = MIN_W(160) + 2*PADDING(48) = 256; height spans both rows.
    expect(svg).toContain('width="256" height="');
    expect(svg).toContain('>Top<');
    expect(svg).toContain('>Bottom<');
  });

  it('draws nodes where the graph puts them, with no re-layout', () => {
    // The editor's exporter would have spread these two apart with dagre. Here
    // the positions are frozen upstream, so overlapping input stays overlapping
    // and the picture agrees with the canvas.
    const cards = parseCards(
      graphToSvg(graph([node('a', 'A', { x: 40, y: 60 }), node('b', 'B', { x: 40, y: 60 })])),
    );
    expect(cards.A).toEqual(cards.B);
    expect(cards.A!.x).toBe(40);
    expect(cards.A!.y).toBe(60);
  });

  it('renders input ports on the left and output ports on the right with their data types', () => {
    const def = mkDef('Conv', {
      inputs: [port('x', 'TENSOR'), port('labels', 'TENSOR')],
      outputs: [port('out', 'MODEL')],
    });
    const svg = graphToSvg(graph([node('n', 'Conv')]), [def]);

    expect(wellFormed(svg)).toBe(true);
    // Port labels show "name : TYPE" with the data type in bold.
    expect(hasPortLabel(svg, 'x', 'TENSOR')).toBe(true);
    expect(hasPortLabel(svg, 'labels', 'TENSOR')).toBe(true);
    expect(hasPortLabel(svg, 'out', 'MODEL')).toBe(true);
    // One coloured dot per port (2 inputs + 1 output).
    expect(count(svg, '<circle')).toBe(3);
    expect(svg).toContain('<circle cx="12"'); // input dot at left padding
    // Port dots wear the exported theme's data-type hues, not the canvas ones
    // (the canvas TENSOR green measured 2.78:1 on the white card).
    expect(svg).toContain(`fill="${DATA_TYPE_COLORS_ON_LIGHT.TENSOR}"`);
    expect(svg).toContain(`fill="${DATA_TYPE_COLORS_ON_LIGHT.MODEL}"`);
    // Inputs anchor start (left), outputs anchor end (right).
    expect(svg).toContain('text-anchor="start"');
    expect(svg).toContain('text-anchor="end"');
    // Title rule + input/output divider (both sides present → 2 rules).
    expect(count(svg, '<line')).toBe(2);
  });

  it('anchors an edge at the matching output and input port rows', () => {
    const defs = [
      mkDef('Src', { outputs: [port('a'), port('b')] }),
      mkDef('Dst', { inputs: [port('p'), port('q')] }),
    ];
    // Connect output index 1 (b) → input index 1 (q).
    const svg = graphToSvg(
      graph(
        [node('s', 'Src'), node('t', 'Dst', { x: 400 })],
        [edge('e', 's', 't', { sourceHandle: 'b', targetHandle: 'q' })],
      ),
      defs,
    );
    const d = edgePaths(svg)[0]!;
    // Row 1 centre = y(0) + TITLE_H(34) + PAD_V(8) + 1.5*ROW_H(20) = 72.
    expect(d).toContain(',72 C'); // start anchored at source row 1
    expect(d.endsWith(',72')).toBe(true); // end anchored at target row 1
  });

  it('falls back to the card centre when an edge handle is absent or unmatched', () => {
    const defs = [
      mkDef('Src', { outputs: [port('only')] }), // 1 output → card centre y = 35
      mkDef('Dst', { inputs: [port('only')] }),
    ];
    // No sourceHandle, and a targetHandle that doesn't match any input.
    const svg = graphToSvg(
      graph(
        [node('s', 'Src'), node('t', 'Dst', { x: 400 })],
        [edge('e', 's', 't', { targetHandle: 'nope' })],
      ),
      defs,
    );
    const d = edgePaths(svg)[0]!;
    // h = 34 + 8*2 + 1*20 = 70 → centre = 35 (not the port-row value 52).
    expect(d).toContain(',35 C');
    expect(d.endsWith(',35')).toBe(true);
  });

  it('handles asymmetric port counts in both directions', () => {
    const wideIn = mkDef('WideIn', {
      inputs: [port('i0'), port('i1'), port('i2')],
      outputs: [port('o0')],
    });
    const svgIn = graphToSvg(graph([node('n', 'WideIn')]), [wideIn]);
    expect(count(svgIn, '<circle')).toBe(4); // 3 inputs + 1 output
    expect(hasPortLabel(svgIn, 'i2', 'TENSOR')).toBe(true);

    const wideOut = mkDef('WideOut', {
      inputs: [port('i0')],
      outputs: [port('o0'), port('o1'), port('o2')],
    });
    const svgOut = graphToSvg(graph([node('n', 'WideOut')]), [wideOut]);
    expect(count(svgOut, '<circle')).toBe(4); // 1 input + 3 outputs
    expect(hasPortLabel(svgOut, 'o2', 'TENSOR')).toBe(true);
  });

  it('stacks inputs and outputs in separate rows (tall, single column)', () => {
    const def = mkDef('Op', { inputs: [port('in1')], outputs: [port('out1')] });
    const svg = graphToSvg(graph([node('n', 'Op')]), [def]);
    // 1 input + 1 output stacked → 2 rows: h = TITLE_H(34) + PAD_V*2(16) + 2*ROW_H(40) = 90
    // (side-by-side would have been a single 70px-tall row).
    expect(parseCards(svg).Op!.h).toBe(90);
    // Title rule + input/output divider.
    expect(count(svg, '<line')).toBe(2);
  });

  it('centres the ports with equal top and bottom padding in their section', () => {
    const def = mkDef('Op', { inputs: [port('a'), port('b')], outputs: [port('c')] });
    const svg = graphToSvg(graph([node('n', 'Op')]), [def]);
    const card = parseCards(svg).Op!;
    const ys = dotYs(svg);
    const HALF_ROW = 10; // ROW_H / 2
    const SECTION_TOP = card.y + 34; // below the TITLE_H band
    const topPad = Math.min(...ys) - HALF_ROW - SECTION_TOP;
    const botPad = card.y + card.h - (Math.max(...ys) + HALF_ROW);
    expect(topPad).toBeCloseTo(botPad, 5); // equal whitespace above & below the ports
    expect(topPad).toBeGreaterThan(0);
  });

  it('places outputs in a lower layer than inputs (edge anchors below the inputs)', () => {
    const defs = [
      mkDef('Src', { inputs: [port('a')], outputs: [port('b')] }),
      mkDef('Dst', { inputs: [port('c')] }),
    ];
    const svg = graphToSvg(
      graph(
        [node('s', 'Src'), node('t', 'Dst', { x: 400 })],
        [edge('e', 's', 't', { sourceHandle: 'b', targetHandle: 'c' })],
      ),
      defs,
    );
    const d = edgePaths(svg)[0]!;
    // output 'b' = row inputs.length(1)+0 = row 1 → y = 34+8+1.5*20 = 72 (below the input row).
    expect(d).toContain(',72 C');
    // input 'c' = row 0 → y = 34+8+0.5*20 = 52.
    expect(d.endsWith(',52')).toBe(true);
  });

  // ── Start node ───────────────────────────────────────────────────────

  it('renders a Start node with a green fill and green accent', () => {
    const svg = graphToSvg(graph([node('s', 'Start')]));
    expect(svg).toContain(`fill="${DIAGRAM_THEMES.light.startFill}"`);
    expect(svg).toContain(`stroke="${DIAGRAM_THEMES.light.startColor}"`);
  });

  it('gives the dark theme a dark Start fill rather than the light-green one', () => {
    // The pale #dcfce7 used to be painted in both themes, so a dark diagram
    // got one glaring white-green box with its title at 3.00:1 on it.
    const svg = graphToSvg(graph([node('s', 'Start')]), [], { theme: 'dark' });
    expect(svg).toContain(`fill="${DIAGRAM_THEMES.dark.startFill}"`);
    expect(svg).not.toContain('#dcfce7');
  });

  it('does not render the Start trigger port — just the green box and title', () => {
    const startDef = mkDef('Start', {
      category: 'Control',
      outputs: [port('trigger', 'TRIGGER')],
    });
    const svg = graphToSvg(graph([node('s', 'Start')]), [startDef]);
    expect(svg).toContain('>Start<');
    expect(count(svg, '<circle')).toBe(0); // no port dots
    expect(svg).not.toContain('trigger'); // trigger port not shown
    expect(svg).toContain(`fill="${DIAGRAM_THEMES.light.startFill}"`); // still a green box
  });

  it('vertically centres the title of a body-less node (Start)', () => {
    const svg = graphToSvg(graph([node('s', 'Start')]));
    const card = parseCards(svg).Start!;
    // Title sits at the card's vertical centre, not the top title band.
    expect(titleY(svg, 'Start')).toBeCloseTo(card.y + card.h / 2, 5);
  });

  it('keeps a node with a body titled in the top band, not the card centre', () => {
    const def = mkDef('Op', { inputs: [port('a')], outputs: [port('b')] });
    const svg = graphToSvg(graph([node('n', 'Op')]), [def]);
    const card = parseCards(svg).Op!;
    expect(titleY(svg, 'Op')).toBeCloseTo(card.y + 34 / 2, 5); // TITLE_H / 2
  });

  it('points a trigger edge at the target top-left corner in green', () => {
    const defs = [
      mkDef('Start', { category: 'Control', outputs: [port('trigger', 'TRIGGER')] }),
      mkDef('Dst', { inputs: [port('x')] }),
    ];
    const svg = graphToSvg(
      graph(
        [node('s', 'Start'), node('t', 'Dst', { x: 400, y: 50 })],
        [edge('e', 's', 't', { sourceHandle: 'trigger', targetHandle: '__trigger' })],
      ),
      defs,
    );
    const t = parseCards(svg).Dst!;
    const d = edgePaths(svg)[0]!;
    // Ends at the target's top-left corner (x, y) — not at the input port row.
    expect(d.endsWith(`${t.x},${t.y}`)).toBe(true);
    expect(svg).toContain(`stroke="${DIAGRAM_THEMES.light.startColor}"`); // trigger edges are green
  });

  it('treats an edge with sourceHandle "trigger" as a trigger even without __trigger', () => {
    const defs = [
      mkDef('Start', { category: 'Control', outputs: [port('trigger', 'TRIGGER')] }),
      mkDef('Dst', { inputs: [port('x')] }),
    ];
    // targetHandle is a real input name, not '__trigger' — still a trigger via the source.
    const svg = graphToSvg(
      graph(
        [node('s', 'Start'), node('t', 'Dst', { x: 400, y: 80 })],
        [edge('e', 's', 't', { sourceHandle: 'trigger', targetHandle: 'x' })],
      ),
      defs,
    );
    const t = parseCards(svg).Dst!;
    const d = edgePaths(svg)[0]!;
    expect(d.endsWith(`${t.x},${t.y}`)).toBe(true); // corner, not the input row
  });

  // ── Sizing, labels and escaping ──────────────────────────────────────

  it('widens a card to fit long port labels', () => {
    const narrow = graphToSvg(graph([node('a', 'Bare')]), [mkDef('Bare')]);
    const wideDef = mkDef('Wide', {
      inputs: [port('a_very_long_input_name', 'TENSOR')],
      outputs: [port('a_very_long_output_name', 'TENSOR')],
    });
    const wide = graphToSvg(graph([node('b', 'Wide')]), [wideDef]);
    expect(firstCardWidth(narrow)).toBe(160); // MIN_W
    expect(firstCardWidth(wide)).toBeGreaterThan(160);
  });

  it('truncates an overly long port name but keeps the type whole and bold', () => {
    const def = mkDef('Op', { inputs: [port('an_extremely_long_port_name_here', 'TENSOR')] });
    const svg = graphToSvg(graph([node('n', 'Op')]), [def]);
    expect(svg).toContain('…');
    expect(svg).not.toContain('an_extremely_long_port_name_here'); // full name truncated away
    expect(svg).toContain('<tspan font-weight="700">TENSOR</tspan>'); // type still whole & bold
  });

  it('renders the port data type in bold and the name in normal weight', () => {
    const def = mkDef('Op', { inputs: [port('weights', 'MODEL')] });
    const svg = graphToSvg(graph([node('n', 'Op')]), [def]);
    expect(svg).toContain('<tspan>weights : </tspan><tspan font-weight="700">MODEL</tspan>');
  });

  it('renders a card with no ports (no separator, no dots)', () => {
    const svg = graphToSvg(graph([node('n', 'NoPorts')]));
    expect(svg).toContain('>NoPorts<');
    expect(count(svg, '<circle')).toBe(0);
    expect(count(svg, '<line')).toBe(0);
  });

  it('titles a node by its type, and falls back to its id', () => {
    expect(graphToSvg(graph([node('n1', 'AddOp')]))).toContain('>AddOp<');
    expect(graphToSvg(graph([node('the-id', '')]))).toContain('>the-id<');
  });

  it('prefers a label the caller put on the node over its type', () => {
    // A serialized node has no label of its own, but `data` is open — so a
    // caller with a better name for a node (a lesson naming the step's node)
    // can say so without inventing a parallel argument.
    const svg = graphToSvg(graph([node('n', 'Conv2d', { data: { label: 'First layer' } })]));
    expect(svg).toContain('>First layer<');
    expect(svg).not.toContain('>Conv2d<');
  });

  it('truncates an overly long title with an ellipsis', () => {
    const longType = 'ThisIsAnAbsurdlyLongNodeNameThatExceedsTheLimit';
    const svg = graphToSvg(graph([node('a', longType)]));
    expect(svg).toContain('…');
    expect(svg).not.toContain(longType);
    expect(svg).toContain(`>${longType.slice(0, 27)}…<`);
  });

  it('rounds coordinates to two decimals', () => {
    const svg = graphToSvg(graph([node('a', 'A', { x: 10.333333 })]));
    expect(svg).toContain('x="10.33"');
  });

  it('escapes XML-special characters in labels and ports', () => {
    const def = mkDef('Weird', { inputs: [port('<a> & "b"', 'TENSOR')] });
    const svg = graphToSvg(
      graph([node('a', 'Weird', { data: { label: `<A> & "B" 'C'` } })]),
      [def],
    );
    expect(svg).toContain('&lt;A&gt; &amp; &quot;B&quot; &apos;C&apos;');
    expect(svg).toContain('&lt;a&gt; &amp; &quot;b&quot;');
    expect(wellFormed(svg)).toBe(true);
  });

  // ── Notes, gaps and empty graphs ─────────────────────────────────────

  it('excludes note nodes from the diagram', () => {
    const svg = graphToSvg(
      graph([node('a', 'Conv2d'), node('note1', 'note', { data: { noteContent: 'a helpful note' } })]),
    );
    expect(count(svg, 'rx="8"')).toBe(1);
    expect(svg).toContain('>Conv2d<');
    expect(svg).not.toContain('a helpful note');
  });

  it('skips edges whose endpoint is a note or a missing node', () => {
    const svg = graphToSvg(
      graph(
        [node('a', 'A'), node('note1', 'note')],
        [
          edge('e1', 'a', 'note1'), // target is a note → skipped
          edge('e2', 'a', 'ghost'), // target missing → skipped
          edge('e3', 'phantom', 'a'), // source missing → skipped
        ],
      ),
    );
    expect(count(svg, 'marker-end=')).toBe(0);
    expect(count(svg, '<marker')).toBe(0);
  });

  it('produces a minimal background-only SVG when there are no drawable nodes', () => {
    const svg = graphToSvg(graph([node('note1', 'note')]));
    expect(wellFormed(svg)).toBe(true);
    expect(svg).toContain('width="96" height="96"'); // 2 * PADDING
    expect(svg).not.toContain('rx="8"');
    expect(count(svg, 'marker-end=')).toBe(0);
  });

  // ── Edge colour ──────────────────────────────────────────────────────

  it('colours an edge by the data type its source port carries', () => {
    // A serialized edge has no stroke of its own — the editor's inline style
    // never survives serialization — so the source port names the type.
    const def = mkDef('Src', { outputs: [port('m', 'MODEL')] });
    const svg = graphToSvg(
      graph(
        [node('a', 'Src'), node('b', 'B', { x: 300 })],
        [edge('e1', 'a', 'b', { sourceHandle: 'm' })],
      ),
      [def],
    );
    const model = DATA_TYPE_COLORS_ON_LIGHT.MODEL!;
    expect(svg).toContain(`stroke="${model}"`);
    expect(svg).toContain(`id="arrow-${model.replace('#', '')}"`);
    expect(svg).toContain(`marker-end="url(#arrow-${model.replace('#', '')})"`);
  });

  it('paints the type hue in the theme being exported, not the canvas one', () => {
    const def = mkDef('Src', { outputs: [port('m', 'MODEL')] });
    const g = graph(
      [node('a', 'Src'), node('b', 'B', { x: 300 })],
      [edge('e1', 'a', 'b', { sourceHandle: 'm' })],
    );
    expect(graphToSvg(g, [def], { theme: 'dark' })).toContain('stroke="#2196F3"'); // canvas MODEL
    expect(graphToSvg(g, [def])).toContain(`stroke="${DATA_TYPE_COLORS_ON_LIGHT.MODEL}"`);
  });

  it('uses the theme edge colour when preserveEdgeColors is false', () => {
    const def = mkDef('Src', { outputs: [port('m', 'MODEL')] });
    const svg = graphToSvg(
      graph(
        [node('a', 'Src'), node('b', 'B', { x: 300 })],
        [edge('e1', 'a', 'b', { sourceHandle: 'm' })],
      ),
      [def],
      { preserveEdgeColors: false },
    );
    expect(svg).not.toContain(`stroke="${DATA_TYPE_COLORS_ON_LIGHT.MODEL}"`);
    expect(svg).toContain(`stroke="${DIAGRAM_THEMES.light.edgeStroke}"`);
  });

  it('falls back to the neutral wire for an edge whose type cannot be resolved', () => {
    const svg = graphToSvg(
      graph([node('a', 'A'), node('b', 'B', { x: 300 })], [edge('e1', 'a', 'b')]),
    );
    expect(svg).toContain(`stroke="${DIAGRAM_THEMES.light.edgeStroke}"`);
  });

  it('deduplicates arrowhead markers across edges that share a colour', () => {
    const def = mkDef('Mid', { inputs: [port('i', 'MODEL')], outputs: [port('m', 'MODEL')] });
    const svg = graphToSvg(
      graph(
        [node('a', 'Mid'), node('b', 'Mid', { x: 300 }), node('c', 'Mid', { x: 600 })],
        [
          edge('e1', 'a', 'b', { sourceHandle: 'm', targetHandle: 'i' }),
          edge('e2', 'b', 'c', { sourceHandle: 'm', targetHandle: 'i' }),
        ],
      ),
      [def],
    );
    expect(count(svg, 'marker-end=')).toBe(2);
    expect(count(svg, '<marker')).toBe(1);
  });

  // ── Themes and node accents ──────────────────────────────────────────

  it('honours the dark theme', () => {
    const def = mkDef('Op', { inputs: [port('x')] }); // a port so node text colour is exercised
    const svg = graphToSvg(graph([node('a', 'Op')]), [def], { theme: 'dark' });
    expect(svg).toContain(`fill="${DIAGRAM_THEMES.dark.background}"`);
    expect(svg).toContain(`fill="${DIAGRAM_THEMES.dark.nodeFill}"`);
    expect(svg).toContain(`fill="${DIAGRAM_THEMES.dark.nodeText}"`);
  });

  it('defaults to the light theme', () => {
    expect(graphToSvg(graph([node('a', 'A')]))).toContain(
      `fill="${DIAGRAM_THEMES.light.background}"`,
    );
  });

  it('colours a preset node with the preset gold accent', () => {
    // Sourced from the shared palette rather than restated, so a future tune of
    // the gold does not need this literal edited in two places.
    const g = graph([node('p', 'preset:MyBlock')]);
    expect(graphToSvg(g)).toContain(`stroke="${DIAGRAM_THEMES.light.presetColor}"`);
    expect(graphToSvg(g, [], { theme: 'dark' })).toContain(
      `stroke="${DIAGRAM_THEMES.dark.presetColor}"`,
    );
  });

  it('colours a node by its category, in the exported theme', () => {
    const defs = [mkDef('Conv2d', { category: 'CNN' })];
    const g = graph([node('c', 'Conv2d')]);
    expect(graphToSvg(g, defs)).toContain(`stroke="${CATEGORY_COLORS_ON_LIGHT.CNN}"`);
    expect(graphToSvg(g, defs, { theme: 'dark' })).toContain(`stroke="${CATEGORY_COLORS.CNN}"`);
    // The two themes must not be the same palette wearing two names — that is
    // the bug the light palette was introduced to fix (CodefyUI core#227).
    expect(CATEGORY_COLORS_ON_LIGHT.CNN).not.toBe(CATEGORY_COLORS.CNN);
  });

  it('falls back to the theme Utility hue for an unknown category', () => {
    const defs = [mkDef('Odd', { category: 'Nonexistent' })];
    const g = graph([node('u', 'Odd')]);
    expect(graphToSvg(g, defs)).toContain(`stroke="${CATEGORY_COLORS_ON_LIGHT.Utility}"`);
    expect(graphToSvg(g, defs, { theme: 'dark' })).toContain(`stroke="${CATEGORY_COLORS.Utility}"`);
  });

  it('falls back to the theme Utility hue when the catalog has no definition', () => {
    expect(graphToSvg(graph([node('n', 'Unknown')]))).toContain(
      `stroke="${CATEGORY_COLORS_ON_LIGHT.Utility}"`,
    );
  });
});

// ── Contrast of the exported diagram ──────────────────────────────────
//
// The palettes in `theme.ts` are a copy, and a copy is exactly where a hex
// gets mistyped. These measure what the renderer actually paints rather than
// what a constant claims, so a value that arrived wrong fails here — and so
// does a correct palette wired up to the wrong theme.
//
// The light theme is the default, so it is the one that ends up in a lesson.
// Drawing the app's category hues on white is what CodefyUI core#227 was
// about: seven of the fourteen were under 3:1 as a border and all fourteen
// under 4.5:1 as the card's title, which is painted in the same colour.

/** WCAG 2.1 relative luminance, straight from the definition. */
function luminance(hex: string): number {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

/** WCAG 2.1 contrast ratio between two opaque colours. */
function contrastRatio(a: string, b: string): number {
  const [la, lb] = [luminance(a), luminance(b)];
  return (Math.max(la!, lb!) + 0.05) / (Math.min(la!, lb!) + 0.05);
}

/** The border colour the renderer actually paints on a node card. */
function renderedCardStroke(svg: string): string {
  const m = svg.match(/<rect [^>]*\brx="8"[^>]*\bstroke="(#[0-9a-fA-F]{3,6})"/);
  if (!m) throw new Error('no node card found in the rendered SVG');
  return m[1]!;
}

/** The colour of an edge line the renderer actually paints. */
function renderedEdgeStroke(svg: string): string {
  const m = svg.match(/<path d="M[^"]*" fill="none" stroke="(#[0-9a-fA-F]{3,6})"/);
  if (!m) throw new Error('no edge found in the rendered SVG');
  return m[1]!;
}

const THEMES: DiagramThemeName[] = ['light', 'dark'];
const CATEGORIES = Object.keys(CATEGORY_COLORS);
const everyCategoryInEveryTheme = THEMES.flatMap((theme) =>
  CATEGORIES.map((category) => [theme, category] as const),
);

describe('rendered diagram contrast', () => {
  it('checks all fourteen categories, so a new one cannot slip in unmeasured', () => {
    expect(CATEGORIES).toHaveLength(14);
    expect(Object.keys(CATEGORY_COLORS_ON_LIGHT)).toEqual(CATEGORIES);
    expect(everyCategoryInEveryTheme).toHaveLength(28);
  });

  it.each(everyCategoryInEveryTheme)(
    '%s theme: the %s card border clears 3:1 on the card it outlines, and its title 4.5:1',
    (theme, category) => {
      const svg = graphToSvg(graph([node('n', 'X')]), [mkDef('X', { category })], { theme });
      const stroke = renderedCardStroke(svg);
      // WCAG 1.4.11: a border is what identifies the card as an object.
      expect(contrastRatio(stroke, DIAGRAM_THEMES[theme].nodeFill)).toBeGreaterThanOrEqual(3);
      // The title is painted in the same hue, so the hue is also text and WCAG
      // 1.4.3 applies. This is the stricter bar and the one every category
      // failed in the light theme before core#227.
      const title = svg.match(/font-weight="700" fill="(#[0-9a-fA-F]{3,6})"/);
      expect(title).not.toBeNull();
      expect(title![1]).toBe(stroke);
      expect(contrastRatio(title![1]!, DIAGRAM_THEMES[theme].nodeFill)).toBeGreaterThanOrEqual(4.5);
    },
  );

  it.each(THEMES)('%s theme: the brand and fallback accents clear 4.5:1 too', (theme) => {
    const fill = DIAGRAM_THEMES[theme].nodeFill;
    const preset = graphToSvg(graph([node('p', 'preset:Block')]), [], { theme });
    expect(contrastRatio(renderedCardStroke(preset), fill)).toBeGreaterThanOrEqual(4.5);

    const unknown = graphToSvg(graph([node('u', 'X')]), [mkDef('X', { category: 'Nope' })], {
      theme,
    });
    expect(contrastRatio(renderedCardStroke(unknown), fill)).toBeGreaterThanOrEqual(4.5);

    // A Start card carries its own fill, so it is measured against that.
    const start = graphToSvg(graph([node('s', 'Start')]), [], { theme });
    expect(
      contrastRatio(renderedCardStroke(start), DIAGRAM_THEMES[theme].startFill),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it.each(THEMES)('%s theme: port label ink clears 4.5:1 on the card', (theme) => {
    const svg = graphToSvg(graph([node('n', 'X')]), [mkDef('X', { inputs: [port('x')] })], {
      theme,
    });
    const ink = svg.match(/font-size="11.5" fill="(#[0-9a-fA-F]{3,6})"/);
    expect(ink).not.toBeNull();
    expect(contrastRatio(ink![1]!, DIAGRAM_THEMES[theme].nodeFill)).toBeGreaterThanOrEqual(4.5);
  });

  const DATA_TYPES = Object.keys(DATA_TYPE_COLORS_ON_LIGHT);
  const everyTypeInEveryTheme = THEMES.flatMap((theme) =>
    DATA_TYPES.map((dataType) => [theme, dataType] as const),
  );

  it.each(everyTypeInEveryTheme)(
    '%s theme: a %s edge clears 3:1 against the page it is drawn on',
    (theme, dataType) => {
      const def = mkDef('Src', { outputs: [port('o', dataType)] });
      const svg = graphToSvg(
        graph(
          [node('a', 'Src'), node('b', 'B', { x: 300 })],
          [edge('e', 'a', 'b', { sourceHandle: 'o' })],
        ),
        [def],
        { theme },
      );
      // An edge says two nodes are connected. Before it can mean anything by
      // its hue it has to be visible as a line: LIST measured 1.51:1 on white.
      expect(
        contrastRatio(renderedEdgeStroke(svg), DIAGRAM_THEMES[theme].background),
      ).toBeGreaterThanOrEqual(3);
    },
  );

  it.each(THEMES)('%s theme: the neutral wire and trigger edge clear 3:1', (theme) => {
    const page = DIAGRAM_THEMES[theme].background;
    const plain = graphToSvg(
      graph([node('a', 'A'), node('b', 'B', { x: 300 })], [edge('e', 'a', 'b')]),
      [],
      { theme },
    );
    expect(contrastRatio(renderedEdgeStroke(plain), page)).toBeGreaterThanOrEqual(3);

    const trigger = graphToSvg(
      graph(
        [node('s', 'Start'), node('t', 'T', { x: 300 })],
        [edge('e', 's', 't', { sourceHandle: 'trigger', targetHandle: '__trigger' })],
      ),
      [],
      { theme },
    );
    expect(contrastRatio(renderedEdgeStroke(trigger), page)).toBeGreaterThanOrEqual(3);
  });
});

// ── A fixed frame, so a lesson's step pictures line up ────────────────
//
// This is the reason the renderer is vendored rather than reused. A lesson
// draws one picture per step and each step holds a few more nodes than the
// last; left to itself the renderer crops every picture to its own contents,
// so the graph appears to jump around between steps instead of growing in
// place. `computeViewBox` over the finished graph gives every step the same
// frame.

describe('viewBox', () => {
  const defs = [
    mkDef('Src', { outputs: [port('o', 'MODEL')] }),
    mkDef('Mid', { inputs: [port('i', 'MODEL')], outputs: [port('o', 'MODEL')] }),
    mkDef('Dst', { inputs: [port('i', 'MODEL')] }),
  ];
  const full = graph(
    [
      node('a', 'Src', { x: 0, y: 0 }),
      node('b', 'Mid', { x: 300, y: 120 }),
      node('c', 'Dst', { x: 600, y: 240 }),
    ],
    [
      edge('e1', 'a', 'b', { sourceHandle: 'o', targetHandle: 'i' }),
      edge('e2', 'b', 'c', { sourceHandle: 'o', targetHandle: 'i' }),
    ],
  );

  it('computes the box a caller would pass: the cards, plus the outer padding', () => {
    // One card, no ports: MIN_W(160) wide, TITLE_H(34) + EMPTY_BODY(12) tall,
    // and PADDING(48) of air on every side.
    expect(computeViewBox(graph([node('n', 'Bare', { x: 0, y: 0 })]))).toEqual({
      x: -48,
      y: -48,
      width: 256,
      height: 142,
    });
  });

  it('computes a zero-content box for a graph with nothing to draw', () => {
    expect(computeViewBox(graph([]))).toEqual({ x: -48, y: -48, width: 96, height: 96 });
    expect(computeViewBox(graph([node('n', 'note')]))).toEqual({
      x: -48,
      y: -48,
      width: 96,
      height: 96,
    });
  });

  it('sizes the box from the catalog, because ports make cards taller', () => {
    const bare = computeViewBox(graph([node('n', 'Mid')]));
    const withPorts = computeViewBox(graph([node('n', 'Mid')]), defs);
    expect(withPorts.height).toBeGreaterThan(bare.height);
  });

  it('is the box the renderer computes for itself, so passing it changes nothing', () => {
    expect(graphToSvg(full, defs, { viewBox: computeViewBox(full, defs) })).toBe(
      graphToSvg(full, defs),
    );
  });

  it('lets a supplied box win over the computed one', () => {
    const supplied = { x: -500, y: -400, width: 2000, height: 1500 };
    const svg = graphToSvg(full, defs, { viewBox: supplied });
    expect(svg).toContain('width="2000" height="1500"');
    expect(viewBoxAttr(svg)).toBe('0 0 2000 1500');
    // The frame's origin is what the drawing is offset by: graph point
    // (-500, -400) lands at the top-left corner of the picture.
    expect(frameTransform(svg)).toBe('translate(500,400)');
    expect(svg).toContain(`<rect width="2000" height="1500" fill="${DIAGRAM_THEMES.light.background}"`);
  });

  it('honours a box smaller than the graph, because the frame is the caller\'s call', () => {
    const svg = graphToSvg(full, defs, { viewBox: { x: 0, y: 0, width: 100, height: 80 } });
    expect(svg).toContain('width="100" height="80"');
    expect(frameTransform(svg)).toBe('translate(0,0)');
  });

  it('frames two different subsets of one graph identically', () => {
    // The whole point: step 1 shows two nodes, step 2 shows three, and the two
    // must be croppable into the same slot of a lesson page.
    const box = computeViewBox(full, defs);
    const early = graph(full.nodes.slice(0, 2), full.edges.slice(0, 1));
    const late = graph(full.nodes, full.edges);

    const earlySvg = graphToSvg(early, defs, { viewBox: box });
    const lateSvg = graphToSvg(late, defs, { viewBox: box });

    expect(viewBoxAttr(earlySvg)).toBe(viewBoxAttr(lateSvg));
    // The viewBox alone does not pin the framing down — the origin lives in
    // the group transform — so assert that too, and then the coordinates.
    expect(frameTransform(earlySvg)).toBe(frameTransform(lateSvg));
    const earlyCards = parseCards(earlySvg);
    const lateCards = parseCards(lateSvg);
    expect(Object.keys(earlyCards)).toEqual(['Src', 'Mid']);
    expect(Object.keys(lateCards)).toEqual(['Src', 'Mid', 'Dst']);
    expect(earlyCards.Src).toEqual(lateCards.Src);
    expect(earlyCards.Mid).toEqual(lateCards.Mid);
  });

  it('would have re-cropped those two subsets without the override', () => {
    // The negative half of the test above: this is the behaviour being fixed,
    // so if the renderer ever stops re-cropping on its own the override has
    // silently become a no-op and both halves should be revisited.
    const early = graph(full.nodes.slice(0, 2), full.edges.slice(0, 1));
    const late = graph(full.nodes, full.edges);
    expect(viewBoxAttr(graphToSvg(early, defs))).not.toBe(viewBoxAttr(graphToSvg(late, defs)));
  });
});

// ── Parameters in the card ────────────────────────────────────────────
//
// The editor's exporter left parameter values out on purpose: it produced one
// clean structural diagram of a finished graph. A lesson is the other case —
// a step often IS a parameter ("set out_channels to 32"), and a picture that
// cannot show it is not illustrating the step it sits under. So this is opt-in
// and the architecture overview keeps the original behaviour by default.

describe('showParams', () => {
  const intParam = (name: string, dflt: number) => ({
    name,
    param_type: 'int' as const,
    default: dflt,
    description: '',
    options: [],
    min_value: null,
    max_value: null,
  });
  const convDef = mkDef('Conv2d', {
    category: 'CNN',
    inputs: [port('x', 'TENSOR')],
    outputs: [port('out', 'TENSOR')],
    // Deliberately the reverse of the graph's order used below.
    params: [intParam('kernel_size', 3), intParam('out_channels', 16)],
  });
  const conv = (params: Record<string, unknown>) =>
    graph([node('n', 'Conv2d', { data: { params } })]);

  it('renders no parameter text by default', () => {
    const svg = graphToSvg(conv({ out_channels: 32 }), [convDef]);
    expect(svg).not.toContain('out_channels');
    expect(svg).not.toContain(' = ');
  });

  it('renders no parameter text when asked for none', () => {
    const svg = graphToSvg(conv({ out_channels: 32 }), [convDef], { showParams: false });
    expect(svg).not.toContain('out_channels');
  });

  it('renders each set parameter as "name = value", the value in bold', () => {
    const svg = graphToSvg(conv({ out_channels: 32 }), [convDef], { showParams: true });
    expect(svg).toContain('<tspan>out_channels = </tspan><tspan font-weight="700">32</tspan>');
    expect(wellFormed(svg)).toBe(true);
  });

  it('keeps the graph key order, not the definition order', () => {
    // `data.params` is what the graph says the node is set to, and its order is
    // the order the lesson built it in. The catalog lists these two the other
    // way round, so a renderer reading the definition would swap them.
    const svg = graphToSvg(conv({ out_channels: 32, kernel_size: 5 }), [convDef], {
      showParams: true,
    });
    expect(svg.indexOf('out_channels')).toBeLessThan(svg.indexOf('kernel_size'));
    const reversed = graphToSvg(conv({ kernel_size: 5, out_channels: 32 }), [convDef], {
      showParams: true,
    });
    expect(reversed.indexOf('kernel_size')).toBeLessThan(reversed.indexOf('out_channels'));
  });

  it('gives each parameter its own row below the ports, and a rule to separate them', () => {
    const withParams = graphToSvg(conv({ out_channels: 32, kernel_size: 5 }), [convDef], {
      showParams: true,
    });
    const without = graphToSvg(conv({ out_channels: 32, kernel_size: 5 }), [convDef]);
    // Two more ROW_H(20) rows than the same card without them.
    expect(parseCards(withParams).Conv2d!.h).toBe(parseCards(without).Conv2d!.h + 40);
    // Title rule + input/output divider, plus a ports/params divider.
    expect(count(without, '<line')).toBe(2);
    expect(count(withParams, '<line')).toBe(3);
    // Parameter rows sit below every port row.
    const paramY = Number(withParams.match(/y="([0-9.]+)"[^>]*><tspan>out_channels/)![1]);
    expect(paramY).toBeGreaterThan(Math.max(...dotYs(withParams)));
  });

  it('gives a port-less node a titled band once it has parameters to show', () => {
    // With nothing in its body the title is centred in the whole card; with
    // parameters there is a body, so the title belongs in its band again.
    const g = graph([node('n', 'Seed', { data: { params: { seed: 1234 } } })]);
    const bare = graphToSvg(g, []);
    const shown = graphToSvg(g, [], { showParams: true });
    expect(titleY(bare, 'Seed')).toBeCloseTo(parseCards(bare).Seed!.h / 2, 5);
    expect(titleY(shown, 'Seed')).toBeCloseTo(34 / 2, 5); // TITLE_H / 2
    expect(shown).toContain('<tspan font-weight="700">1234</tspan>');
  });

  it('truncates a long value instead of letting it overflow the card', () => {
    // The real offender is `SequentialModel.layers`, which is an entire nested
    // architecture serialized into one JSON string.
    const long = 'x'.repeat(400);
    const atCap = 'y'.repeat(40);
    const longSvg = graphToSvg(
      graph([node('n', 'Model', { data: { params: { layers: long } } })]),
      [],
      { showParams: true },
    );
    const capSvg = graphToSvg(
      graph([node('n', 'Model', { data: { params: { layers: atCap } } })]),
      [],
      { showParams: true },
    );
    expect(longSvg).not.toContain(long);
    expect(longSvg).toContain('…');
    // Both are past the cap, so both cards come out the same width: the value
    // has stopped growing the card, which is what "does not overflow" means.
    expect(parseCards(longSvg).Model!.w).toBe(parseCards(capSvg).Model!.w);
    expect(parseCards(longSvg).Model!.w).toBeLessThan(400);
    // And the text that IS drawn fits inside the card it is drawn in: the row
    // as rendered — name in normal weight, value in bold — measured at the
    // 11.5px body size against the card width less its horizontal padding.
    // The card is sized from this same estimate, so what this pins down is
    // that the sizing used the TRUNCATED row and not the 400-character one.
    const row = longSvg.match(/<tspan>([^<]*)<\/tspan><tspan font-weight="700">([^<]*)</)!;
    const drawn = row[1]!.length * 11.5 * 0.55 + row[2]!.length * 11.5 * 0.62;
    expect(drawn).toBeLessThanOrEqual(parseCards(longSvg).Model!.w - 24); // 2 * PAD_H
  });

  it('truncates a long parameter name too', () => {
    const name = 'an_absurdly_long_parameter_name_nobody_would_write';
    const svg = graphToSvg(graph([node('n', 'Op', { data: { params: { [name]: 1 } } })]), [], {
      showParams: true,
    });
    expect(svg).not.toContain(name);
    expect(svg).toContain('…');
  });

  it('skips a parameter nothing has set', () => {
    // `null` is the editor's "no value", and a row saying `scheduler = null`
    // teaches nothing that the row's absence does not.
    const svg = graphToSvg(
      graph([
        node('n', 'Op', { data: { params: { lr: 0.001, scheduler: null, warmup: undefined } } }),
      ]),
      [],
      { showParams: true },
    );
    expect(svg).toContain('<tspan>lr = </tspan>');
    expect(svg).not.toContain('scheduler');
    expect(svg).not.toContain('warmup');
  });

  it('renders non-string values readably', () => {
    const svg = graphToSvg(
      graph([node('n', 'Op', { data: { params: { shuffle: true, ratio: 0.5, sizes: [2, 3] } } })]),
      [],
      { showParams: true },
    );
    expect(svg).toContain('<tspan font-weight="700">true</tspan>');
    expect(svg).toContain('<tspan font-weight="700">0.5</tspan>');
    expect(svg).toContain('<tspan font-weight="700">[2,3]</tspan>');
  });

  it('escapes a parameter name and value', () => {
    const svg = graphToSvg(
      graph([node('n', 'Op', { data: { params: { '<k>': 'a & "b"' } } })]),
      [],
      { showParams: true },
    );
    expect(svg).toContain('&lt;k&gt; = ');
    expect(svg).toContain('a &amp; &quot;b&quot;');
    expect(wellFormed(svg)).toBe(true);
  });

  it('is accounted for by computeViewBox, so a framed lesson still fits', () => {
    const g = conv({ out_channels: 32, kernel_size: 5 });
    const plain = computeViewBox(g, [convDef]);
    const shown = computeViewBox(g, [convDef], { showParams: true });
    expect(shown.height).toBe(plain.height + 40); // two more rows
    expect(graphToSvg(g, [convDef], { showParams: true, viewBox: shown })).toBe(
      graphToSvg(g, [convDef], { showParams: true }),
    );
  });
});

// ── A node type the catalog does not know ─────────────────────────────
//
// The editor's version read a node's ports off a `definition` object attached
// to the node itself, so a node always had one. Here the ports come from a
// separate catalog, and the two can disagree: a plugin whose nodes are not
// installed on this machine, a graph saved before a node was renamed, a
// catalog fetched a moment too early. None of those is a reason to throw away
// the whole picture — a lesson would rather show a slightly poorer diagram
// than no diagram — so an unknown type still renders, with the ports its own
// edges prove it must have.

describe('a node type missing from the catalog', () => {
  it('renders instead of throwing', () => {
    const g = graph([node('n', 'somebody:NotInstalled')], []);
    expect(() => graphToSvg(g)).not.toThrow();
    expect(graphToSvg(g)).toContain('>somebody:NotInstalled<');
  });

  it('renders no ports when no edge implies any', () => {
    const svg = graphToSvg(graph([node('n', 'Unknown')]));
    expect(count(svg, '<circle')).toBe(0);
    expect(count(svg, '<line')).toBe(0);
  });

  it('takes its ports from the handles its edges attach to', () => {
    // The graph is evidence: an edge into `plugin:Mystery` at handle `x` says
    // the node has an input called `x`, whatever the catalog does or does not
    // know about it.
    const svg = graphToSvg(
      graph(
        [
          node('a', 'Src'),
          node('m', 'plugin:Mystery', { x: 300 }),
          node('b', 'Dst', { x: 600 }),
        ],
        [
          edge('e1', 'a', 'm', { sourceHandle: 'o', targetHandle: 'x' }),
          edge('e2', 'm', 'b', { sourceHandle: 'y', targetHandle: 'i' }),
        ],
      ),
      [mkDef('Src', { outputs: [port('o')] }), mkDef('Dst', { inputs: [port('i')] })],
    );
    // Implied ports carry no data type — ANY is the honest answer for a port
    // nothing has declared.
    expect(hasPortLabel(svg, 'x', 'ANY')).toBe(true);
    expect(hasPortLabel(svg, 'y', 'ANY')).toBe(true);
    // One implied input and one implied output on the unknown card, and no
    // more: two rows means h = TITLE_H(34) + PAD_V*2(16) + 2*ROW_H(40).
    expect(parseCards(svg)['plugin:Mystery']!.h).toBe(90);
    // Four dots in all — the two implied, plus one on each known neighbour.
    expect(count(svg, '<circle')).toBe(4);
  });

  it('anchors the edges at those implied rows rather than the card centre', () => {
    const svg = graphToSvg(
      graph(
        [node('m', 'Mystery'), node('b', 'Dst', { x: 400 })],
        [
          edge('e1', 'm', 'b', { sourceHandle: 'first', targetHandle: 'i' }),
          edge('e2', 'm', 'b', { sourceHandle: 'second', targetHandle: 'i' }),
        ],
      ),
      [mkDef('Dst', { inputs: [port('i')] })],
    );
    const paths = edgePaths(svg);
    // Two implied outputs, no inputs: rows 0 and 1 → 34+8+0.5*20 = 52 and 72.
    expect(paths[0]!.startsWith('M160,52')).toBe(true);
    expect(paths[1]!.startsWith('M160,72')).toBe(true);
  });

  it('lists an implied port once, in the order the edges first mention it', () => {
    const svg = graphToSvg(
      graph(
        [node('a', 'A'), node('m', 'Mystery', { x: 300 })],
        [
          edge('e1', 'a', 'm', { targetHandle: 'zebra' }),
          edge('e2', 'a', 'm', { targetHandle: 'alpha' }),
          edge('e3', 'a', 'm', { targetHandle: 'zebra' }), // a second wire into the same port
        ],
      ),
    );
    expect(count(svg, '<circle')).toBe(2); // zebra and alpha, not three ports
    expect(svg.indexOf('zebra')).toBeLessThan(svg.indexOf('alpha'));
  });

  it('does not mistake a trigger wire or a handleless edge for a port', () => {
    const svg = graphToSvg(
      graph(
        [node('s', 'Start'), node('m', 'Mystery', { x: 300 }), node('z', 'Other', { x: 600 })],
        [
          edge('e1', 's', 'm', { sourceHandle: 'trigger', targetHandle: '__trigger' }),
          edge('e2', 'm', 'z'), // no handles at all
        ],
      ),
    );
    expect(count(svg, '<circle')).toBe(0);
    expect(svg).not.toContain('__trigger');
  });

  it('leaves a known node alone: the catalog is what its ports are', () => {
    // The mirror of the rule above. A definition that exists is authoritative,
    // so an edge drawn to a handle it does not declare must not conjure a row
    // — that edge is a fault to see in the picture, not to paper over.
    const svg = graphToSvg(
      graph(
        [node('a', 'A'), node('k', 'Known', { x: 300 })],
        [edge('e1', 'a', 'k', { targetHandle: 'not_a_port' })],
      ),
      [mkDef('Known', { inputs: [port('real', 'TENSOR')] })],
    );
    expect(hasPortLabel(svg, 'real', 'TENSOR')).toBe(true);
    expect(svg).not.toContain('not_a_port');
    expect(count(svg, '<circle')).toBe(1);
  });

  it('draws the rest of the graph normally around it', () => {
    const svg = graphToSvg(
      graph(
        [node('a', 'Src'), node('m', 'Mystery', { x: 300 }), node('b', 'Dst', { x: 600 })],
        [
          edge('e1', 'a', 'm', { sourceHandle: 'o', targetHandle: 'x' }),
          edge('e2', 'm', 'b', { sourceHandle: 'y', targetHandle: 'i' }),
        ],
      ),
      [
        mkDef('Src', { category: 'Data', outputs: [port('o', 'DATASET')] }),
        mkDef('Dst', { category: 'CNN', inputs: [port('i', 'TENSOR')] }),
      ],
    );
    expect(wellFormed(svg)).toBe(true);
    expect(count(svg, 'rx="8"')).toBe(3);
    expect(count(svg, 'marker-end=')).toBe(2);
    // The known neighbours keep their own hues; the unknown one wears Utility.
    expect(svg).toContain(`stroke="${CATEGORY_COLORS_ON_LIGHT.Data}"`);
    expect(svg).toContain(`stroke="${CATEGORY_COLORS_ON_LIGHT.CNN}"`);
    expect(svg).toContain(`stroke="${CATEGORY_COLORS_ON_LIGHT.Utility}"`);
  });

  it('is sized into the frame like any other card', () => {
    const g = graph(
      [node('a', 'A'), node('m', 'Mystery', { x: 300 })],
      [edge('e1', 'a', 'm', { targetHandle: 'x' })],
    );
    // The implied row makes the card taller, and computeViewBox has to agree
    // with the renderer about that or a framed lesson would clip it.
    expect(graphToSvg(g, [], { viewBox: computeViewBox(g) })).toBe(graphToSvg(g));
    expect(computeViewBox(g).height).toBeGreaterThan(
      computeViewBox(graph([node('a', 'A'), node('m', 'Mystery', { x: 300 })])).height,
    );
  });
});

// ── Properties the two jobs depend on ─────────────────────────────────

describe('the rendered SVG', () => {
  const defs = [
    mkDef('Dataset', { category: 'Data', outputs: [port('dataset', 'DATASET')] }),
    mkDef('DataLoader', {
      category: 'Data',
      inputs: [port('dataset', 'DATASET')],
      outputs: [port('dataloader', 'DATALOADER')],
    }),
  ];
  const g = graph(
    [
      node('s', 'Start', { x: -280, y: 200 }),
      node('d', 'Dataset', { x: -40, y: 200, data: { params: { name: 'MNIST', split: 'train' } } }),
      node('l', 'DataLoader', { x: 220, y: 200, data: { params: { batch_size: 64 } } }),
    ],
    [
      edge('t', 's', 'd', { sourceHandle: 'trigger', targetHandle: '__trigger' }),
      edge('e', 'd', 'l', { sourceHandle: 'dataset', targetHandle: 'dataset' }),
    ],
  );

  it('is byte-identical for the same input, every time', () => {
    // A lesson regenerates its pictures whenever it is rebuilt, and a picture
    // that differs byte for byte is a diff in somebody's repository for no
    // reason. Nothing here may depend on iteration luck, a clock, or a random.
    const once = graphToSvg(g, defs, { showParams: true });
    for (let i = 0; i < 5; i++) {
      expect(graphToSvg(g, defs, { showParams: true })).toBe(once);
    }
    // Same graph, differently ordered object keys in the options.
    expect(graphToSvg(g, defs, { theme: 'light', showParams: true })).toBe(once);
  });

  it('is self-contained: nothing to fetch, no font to install', () => {
    const svg = graphToSvg(g, defs, { showParams: true });
    // The SVG namespace URI is an identifier, not an address — nothing
    // dereferences it — so it is the one http:// allowed, and every other
    // absolute URL would be a request a reader's machine has to make.
    const withoutNamespace = svg.replace(/xmlns="http:\/\/www\.w3\.org\/2000\/svg"/g, '');
    expect(withoutNamespace).not.toContain('http://');
    expect(withoutNamespace).not.toContain('https://');
    // No external font, no embedded font, no stylesheet, no image.
    expect(svg).not.toContain('@font-face');
    expect(svg).not.toContain('@import');
    expect(svg).not.toContain('<style');
    expect(svg).not.toContain('<image');
    expect(svg).not.toContain('xlink:href');
    expect(svg).not.toContain('.woff');
    expect(svg).not.toContain('.ttf');
    // The only url() is the internal arrowhead reference.
    const urls = [...svg.matchAll(/url\(([^)]*)\)/g)].map((m) => m[1]!);
    expect(urls.length).toBeGreaterThan(0);
    expect(urls.every((u) => u.startsWith('#arrow-'))).toBe(true);
    // Type is asked for by generic family, so it renders wherever it is opened.
    expect(svg).toContain('-apple-system');
    expect(svg).toContain('sans-serif');
  });

  it('parses as XML, ports and parameters and all', () => {
    expect(wellFormed(graphToSvg(g, defs, { showParams: true }))).toBe(true);
    expect(wellFormed(graphToSvg(g, defs, { theme: 'dark' }))).toBe(true);
  });
});

describe('the rest of the public surface', () => {
  it('accepts layout: "preserve" and draws exactly the same picture', () => {
    // The option survives only so a call site can say out loud that the
    // positions are the graph's. There is nothing else it could be, which is
    // why the type has no other value — and why this asserts a no-op.
    const g = graph([node('a', 'A', { x: 40, y: 60 })]);
    expect(graphToSvg(g, [], { layout: 'preserve' })).toBe(graphToSvg(g));
  });

  it('reads the pixel size back out of a rendered SVG', () => {
    // What the rasterizer sizes its canvas from, so it is worth pinning: a
    // rendered diagram, an unmeasurable one, and one that is not ours at all.
    const svg = graphToSvg(graph([node('a', 'A')]));
    expect(svgDimensions(svg)).toEqual({ width: 256, height: 142 });
    expect(svgDimensions('<svg></svg>')).toEqual({ width: 0, height: 0 });
    expect(svgDimensions('<svg width="12.5" height="7">')).toEqual({ width: 12.5, height: 7 });
  });

  it('sizes itself to the frame, so the caller can predict the PNG', () => {
    const box = { x: -10, y: -20, width: 640, height: 480 };
    expect(svgDimensions(graphToSvg(graph([node('a', 'A')]), [], { viewBox: box }))).toEqual({
      width: 640,
      height: 480,
    });
  });
});
