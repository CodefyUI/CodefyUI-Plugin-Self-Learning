/**
 * Two locales, one flat dictionary, no dependency.
 *
 * The editor stores the user's choice in `localStorage['codefyui-locale']`
 * (see the host's `frontend/src/i18n/index.ts`); we read the same key so the
 * plugin follows the editor rather than asking again. The GENERATED lesson's
 * language is a separate setting — a teacher running an English editor may
 * still want Traditional-Chinese material.
 */
export type Locale = 'zh-TW' | 'en';

const LOCALE_KEY = 'codefyui-locale';

export function detectLocale(): Locale {
  try {
    const stored = window.localStorage.getItem(LOCALE_KEY);
    if (stored === 'en' || stored === 'zh-TW') return stored;
  } catch {
    // Private mode, or storage disabled. Fall through to the browser.
  }
  return navigator.language?.startsWith('zh') ? 'zh-TW' : 'en';
}

const EN = {
  'panel.title': 'Self-Learning',
  'panel.subtitle': 'Turn a problem into a step-by-step lesson',
  'toolbar.tooltip': 'Self-Learning — lesson generator',
  'status.ready': 'Ready',
  'status.apiVersion': 'Editor plugin API',
  'status.nodeTypes': 'Node types available',
  'status.graph': 'Canvas',
  'status.graphCount': '{nodes} nodes, {edges} edges',
  'status.location': 'You are',
  'status.atTopLevel': 'on the graph',
  'status.insideBlock': 'inside {path}',
  'gate.tooOld':
    'This plugin needs a newer CodefyUI: plugin API {required} or later, but this editor reports {actual}.',
  'canvas.busyWarning':
    'The canvas is not empty. Generating a lesson replaces it — open a new tab first.',
  'canvas.empty': 'Canvas is empty — ready to generate.',
} as const;

export type MessageKey = keyof typeof EN;

const ZH: Record<MessageKey, string> = {
  'panel.title': '自學教材',
  'panel.subtitle': '把一個題目變成一步一步的教材',
  'toolbar.tooltip': '自學教材產生器',
  'status.ready': '就緒',
  'status.apiVersion': '編輯器外掛介面版本',
  'status.nodeTypes': '可用節點種類',
  'status.graph': '畫布',
  'status.graphCount': '{nodes} 個節點、{edges} 條連線',
  'status.location': '你目前在',
  'status.atTopLevel': '主圖層',
  'status.insideBlock': '{path} 區塊裡',
  'gate.tooOld': '這個外掛需要較新的 CodefyUI：外掛介面要 {required} 版以上，但這個編輯器回報的是 {actual}。',
  'canvas.busyWarning': '畫布上還有東西。產生教材會蓋掉它——請先開一個新分頁。',
  'canvas.empty': '畫布是空的，可以開始產生。',
};

export function createTranslator(locale: Locale) {
  const table = locale === 'en' ? EN : ZH;
  return function t(key: MessageKey, vars?: Record<string, string | number>): string {
    const raw: string = table[key] ?? EN[key];
    if (!vars) return raw;
    return raw.replace(/\{(\w+)\}/g, (whole, name: string) =>
      name in vars ? String(vars[name]) : whole,
    );
  };
}

export type Translator = ReturnType<typeof createTranslator>;
