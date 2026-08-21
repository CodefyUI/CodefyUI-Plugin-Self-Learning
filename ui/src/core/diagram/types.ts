/**
 * The shapes the diagram renderer works in.
 *
 * The renderer draws a graph the plugin already holds, so its entry points are
 * typed against the SDK's serialized shapes — `SerializedGraph` and friends,
 * the exact bytes `api.graph.getGraph()` answers with — rather than against
 * the editor's live React Flow nodes. Those are re-exported here so a caller
 * imports one module rather than two, and so the renderer's surface reads as a
 * single contract.
 *
 * Everything else below is the renderer's own vocabulary: what a theme is made
 * of, what a frame is, and what the caller may ask for.
 */
import type {
  NodeDefinition,
  PortDefinition,
  SerializedGraph,
  SerializedGraphEdge,
  SerializedGraphNode,
} from '../../sdk/types';

export type {
  NodeDefinition,
  PortDefinition,
  SerializedGraph,
  SerializedGraphEdge,
  SerializedGraphNode,
};

export type DiagramThemeName = 'light' | 'dark';

/**
 * Everything the renderer needs to paint one theme. A theme owns its own
 * category and data-type palettes rather than sharing the editor's, because
 * the editor's are tuned for a near-black canvas; see `theme.ts` for the
 * measurements.
 */
export interface DiagramTheme {
  /** Page behind the whole diagram. */
  background: string;
  /** Fill of an ordinary node card. */
  nodeFill: string;
  /** Port-label and parameter ink on the card. */
  nodeText: string;
  /** Neutral wire, used when an edge's data type is unknown. */
  edgeStroke: string;
  /** Card border and title, by node category. */
  categoryColors: Record<string, string>;
  /** Port dots and data-carrying wires, by data type (uppercase keys). */
  typeColors: Record<string, string>;
  /** A node whose category is unknown, or which has no definition at all. */
  fallbackColor: string;
  /** Reusable-subgraph (preset) accent. */
  presetColor: string;
  /** Start/entry node accent: border, title and trigger edges. */
  startColor: string;
  /** Start/entry node card fill. */
  startFill: string;
}

/**
 * A rectangle in GRAPH coordinates — the same space node positions live in —
 * describing what the picture frames. It already includes the outer padding,
 * so the box {@link computeViewBox} returns is exactly the box the renderer
 * would have computed for itself.
 */
export interface ViewBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface GraphToSvgOptions {
  /** Visual theme of the exported diagram. Defaults to `light` (document-friendly). */
  theme?: DiagramThemeName;
  /**
   * Colour each edge by the data type it carries, read from the source port in
   * the definition catalog. Defaults to `true` — which data type flows along a
   * wire is most of what the picture is teaching. Set false for a single
   * neutral wire colour.
   */
  preserveEdgeColors?: boolean;
  /**
   * Frame to draw, overriding the box computed from the nodes being rendered.
   *
   * A lesson renders one picture per step, and each step holds a few more
   * nodes than the last. Left to itself the renderer re-crops every one of
   * them to its own contents, so the graph appears to jump around between
   * steps instead of growing in place. Pass the same box — from
   * {@link computeViewBox} over the finished graph — to every step and the
   * frame holds still while the graph fills it in.
   *
   * Absent, the renderer computes the box from the entries it was given,
   * exactly as it did before this option existed.
   */
  viewBox?: ViewBox;
  /**
   * Draw each node's set parameters inside its card, in the order the graph's
   * own `data.params` lists them. Defaults to `false`.
   *
   * The architecture picture at the top of a lesson wants a clean structural
   * diagram, which is why this is off by default. A step picture often wants
   * the opposite: the step being taught IS a parameter ("set out_channels to
   * 32"), and a picture that cannot show it is not illustrating the step.
   */
  showParams?: boolean;
  /**
   * Only `preserve`, and only so a call site can say so out loud.
   *
   * The editor's exporter also offered an `auto` mode that re-ran a dagre
   * layout. This renderer always draws nodes where the graph puts them: the
   * positions are decided upstream, by the pipeline that builds the graph, and
   * every step picture has to agree with the canvas screenshot beside it. An
   * auto-layout would move a node between two steps for reasons that have
   * nothing to do with what the lesson just did.
   */
  layout?: 'preserve';
}
