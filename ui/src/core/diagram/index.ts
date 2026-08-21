/**
 * The deterministic graph renderer: a graph in, a self-contained SVG out.
 *
 * Everything here is pure, so it belongs in `core/`. The one piece that is
 * not — turning that SVG into a PNG, which needs an `Image` and a canvas —
 * lives in `host/svgToPng.ts` instead.
 */
export { graphToSvg, computeViewBox, svgDimensions } from './render';
export {
  CATEGORY_COLORS,
  CATEGORY_COLORS_ON_LIGHT,
  DATA_TYPE_COLORS,
  DATA_TYPE_COLORS_ON_LIGHT,
  DIAGRAM_CHROME,
  DIAGRAM_THEMES,
} from './theme';
export type {
  DiagramTheme,
  DiagramThemeName,
  GraphToSvgOptions,
  ViewBox,
} from './types';
// The SDK shapes the entry points take, forwarded so a caller of this renderer
// imports one module rather than two. They are the SDK's types, not copies.
export type {
  NodeDefinition,
  PortDefinition,
  SerializedGraph,
  SerializedGraphEdge,
  SerializedGraphNode,
} from './types';
