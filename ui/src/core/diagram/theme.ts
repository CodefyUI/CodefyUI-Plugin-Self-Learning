/**
 * The diagram palettes, copied from CodefyUI's `frontend/src/styles/theme.ts`.
 *
 * In the editor those values are a TypeScript mirror of `styles/tokens.css`,
 * kept in sync by a test that parses the CSS. This plugin has neither the CSS
 * nor that test, and it cannot read the editor's variables either: an exported
 * SVG is a standalone file that resolves no `var()`. So the values are copied
 * outright, and the copy is held honest by the contrast assertions in
 * `render.test.ts` — they measure what the renderer actually paints, so a hex
 * mistyped on the way over fails the same way a bad palette would.
 *
 * There are two palettes for the same fourteen categories on purpose. The
 * canvas set is tuned for a near-black page; on the white card the light theme
 * draws by default, those hues measured 2.15:1 to 3.09:1 as a border and all
 * fourteen were under the 4.5:1 they need as the card's title text, which is
 * painted in the same colour (CodefyUI core#227). The `_ON_LIGHT` sets are the
 * same hues converted to OKLCH, hue held, lightness lowered until they clear
 * the bar — so a reader still recognises the colour they know from the app.
 */
import type { DiagramTheme, DiagramThemeName } from './types';

/** Node category hues, tuned for the editor's near-black canvas. */
export const CATEGORY_COLORS: Record<string, string> = {
  CNN: '#4caf50',
  RNN: '#2397f3',
  Transformer: '#c279ce',
  LLM: '#a78bfa',
  Diffusion: '#ee60a6',
  Classical: '#f59e0b',
  RL: '#ff9800',
  Data: '#00bcd4',
  Training: '#f66358',
  IO: '#a78f86',
  'Data Flow': '#ff6f00',
  Utility: '#8097a2',
  Normalization: '#26a69a',
  'Tensor Operations': '#838fcf',
};

/** The same fourteen categories, darkened for a white page. */
export const CATEGORY_COLORS_ON_LIGHT: Record<string, string> = {
  CNN: '#1a8626',
  RNN: '#0077c8',
  Transformer: '#9f58ab',
  LLM: '#7f61cc',
  Diffusion: '#c93d86',
  Classical: '#7e4e00',
  RL: '#a96300',
  Data: '#018091',
  Training: '#d14039',
  IO: '#866f66',
  'Data Flow': '#ad4900',
  Utility: '#617782',
  Normalization: '#008278',
  'Tensor Operations': '#6570ad',
};

/**
 * Port-dot and wire hues for the canvas, keyed by uppercase data-type name.
 *
 * TRIGGER is deliberately absent: control flow is not data, and the renderer
 * paints a trigger edge in the theme's Start green instead of a type hue.
 */
export const DATA_TYPE_COLORS: Record<string, string> = {
  TENSOR: '#4CAF50',
  MODEL: '#2196F3',
  DATASET: '#FF9800',
  DATALOADER: '#9C27B0',
  OPTIMIZER: '#F44336',
  LOSS_FN: '#E91E63',
  SCALAR: '#00BCD4',
  STRING: '#8BC34A',
  IMAGE: '#FF5722',
  LIST: '#CDDC39',
  ANY: '#9E9E9E',
  TRANSFORM: '#FFE082',
};

/**
 * The same data types darkened for a white page.
 *
 * Held to the 3:1 graphic bar rather than 4.5:1, because the hue is never
 * drawn as text and the type it stands for is spelled out in bold beside both
 * of its ports. A wire still has to be visible as a line before its colour can
 * mean anything at all, and the canvas LIST measured 1.51:1 on white.
 */
export const DATA_TYPE_COLORS_ON_LIGHT: Record<string, string> = {
  TENSOR: '#40a445',
  MODEL: '#2095f2',
  DATASET: '#d27c00',
  DATALOADER: '#9c27b0',
  OPTIMIZER: '#f44336',
  LOSS_FN: '#e91e63',
  SCALAR: '#029fb3',
  STRING: '#6aa01f',
  IMAGE: '#ff5722',
  LIST: '#8d9800',
  ANY: '#919191',
  // Deliberately NOT lightened alongside the canvas TRANSFORM. This palette is
  // drawn on a white page and held to 3:1 there; a lighter amber measures
  // 2.6:1 or worse. Same hue as the canvas value, darkened — which is what a
  // light-export colour is.
  TRANSFORM: '#b78901',
};

/**
 * Non-category chrome for each theme — the page, the card, the port-label ink,
 * the default wire, and the two nodes that carry a brand rather than a
 * category (preset gold, Start green).
 */
export const DIAGRAM_CHROME = {
  light: {
    page: '#ffffff',
    card: '#ffffff',
    ink: '#0f172a',
    wire: '#64748b',
    preset: '#956e00',
    start: '#00712f',
    startFill: '#dcfce7',
  },
  dark: {
    page: '#0a0a0a',
    card: '#1e1e1e',
    ink: '#e5e7eb',
    wire: '#888888',
    preset: '#d4a017',
    start: '#22c55e',
    startFill: '#1f3c2a',
  },
} as const;

/**
 * Everything the renderer needs to paint one theme, assembled from the
 * palettes above.
 *
 * A theme owns its own category and data-type palettes rather than sharing one
 * set between the two, for the contrast reason spelled out at the top of this
 * file. Nothing below is a literal: the point of copying the token layer is to
 * mirror it, not to fork it.
 */
export const DIAGRAM_THEMES: Record<DiagramThemeName, DiagramTheme> = {
  light: {
    background: DIAGRAM_CHROME.light.page,
    nodeFill: DIAGRAM_CHROME.light.card,
    nodeText: DIAGRAM_CHROME.light.ink,
    edgeStroke: DIAGRAM_CHROME.light.wire,
    categoryColors: CATEGORY_COLORS_ON_LIGHT,
    typeColors: DATA_TYPE_COLORS_ON_LIGHT,
    // An uncategorised node reads as plumbing, so it wears the Utility hue —
    // the same substitution the editor's own fallbacks make.
    fallbackColor: CATEGORY_COLORS_ON_LIGHT.Utility!,
    presetColor: DIAGRAM_CHROME.light.preset,
    startColor: DIAGRAM_CHROME.light.start,
    startFill: DIAGRAM_CHROME.light.startFill,
  },
  dark: {
    background: DIAGRAM_CHROME.dark.page,
    nodeFill: DIAGRAM_CHROME.dark.card,
    nodeText: DIAGRAM_CHROME.dark.ink,
    edgeStroke: DIAGRAM_CHROME.dark.wire,
    categoryColors: CATEGORY_COLORS,
    typeColors: DATA_TYPE_COLORS,
    fallbackColor: CATEGORY_COLORS.Utility!,
    presetColor: DIAGRAM_CHROME.dark.preset,
    startColor: DIAGRAM_CHROME.dark.start,
    startFill: DIAGRAM_CHROME.dark.startFill,
  },
};
