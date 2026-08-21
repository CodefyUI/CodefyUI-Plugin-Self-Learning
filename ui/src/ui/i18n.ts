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
  'canvas.empty': 'Canvas is empty - ready to generate.',
  'replay.run': 'Replay the demo lesson',
  'replay.running': 'Replaying...',
  'replay.subtitle': 'Builds the fixture lesson on the canvas, one step at a time.',
  'replay.blocked': 'Step out of the block first - edits would land inside it.',
  'replay.backedUp': 'Your canvas was saved as {name}. Open it from File > Load to get it back.',
  'replay.backupFailed': 'Could not back up your canvas ({error}), so nothing was touched.',
  'replay.compileFailed': 'The demo lesson did not pass its own checks: {first}',
  'replay.finished': 'Replayed {ok} of {total} steps.',
  'step.pending': 'waiting',
  'step.applying': 'placing nodes',
  'step.checking': 'checking',
  'step.ok': 'ok',
  'step.failed': 'failed',
  'step.milestone': 'milestone',
  'step.mayFail': 'expected to report errors',
  'shot.taking': 'Photographing step {n} of {total}...',
  'shot.done': 'Took {n} screenshots.',
  'shot.failed': 'Screenshots failed: {error}',
  'shot.open': 'Open',
  'export.building': 'Packaging the lesson...',
  'export.ready': 'Lesson ready: {n} files.',
  'export.download': 'Download the lesson',
  'export.failed': 'Could not package the lesson: {error}',
  'run.milestone': 'Running the milestone...',
  'settings.provider': 'Provider',
  'settings.model': 'Model',
  'settings.apiKey': 'API key',
  'settings.baseUrl': 'Endpoint',
  'settings.keyPlaintext':
    'Stored in this browser, in plain text. Anything else running as you can read it.',
  'settings.loadModels': 'List the models',
  'settings.loadingModels': 'Asking...',
  'settings.modelsFailed': 'Could not list the models: {error}',
  'settings.codexSignedIn': 'Signed in to ChatGPT {account}',
  'settings.codexSignedOut':
    'Not signed in. Sign in to ChatGPT from the editor Settings; this provider needs no key.',
  'compose.problem': 'What should the lesson teach?',
  'compose.placeholder': 'Train a small CNN on MNIST and plot the loss',
  'compose.generate': 'Generate a lesson',
  'compose.building': 'Building the graph, turn {turn} of {max}...',
  'compose.decomposing': 'Splitting it into teaching steps...',
  'compose.buildFailed': 'Could not build a working graph: {reason}',
  'compose.needsProblem': 'Type what the lesson should teach first.',
  'compose.settings': 'Model settings',
  'compose.demo': 'Or replay the built-in demo',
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
  'replay.run': '重播示範課程',
  'replay.running': '重播中...',
  'replay.subtitle': '把示範課程一步一步蓋在畫布上。',
  'replay.blocked': '請先離開區塊——在區塊裡編輯會蓋在裡面。',
  'replay.backedUp': '你原本的畫布已存成 {name}，可以從「檔案 > 載入」拿回來。',
  'replay.backupFailed': '備份失敗（{error}），所以什麼都沒有動。',
  'replay.compileFailed': '示範課程沒通過自己的檢查：{first}',
  'replay.finished': '{total} 步中完成了 {ok} 步。',
  'step.pending': '等待中',
  'step.applying': '放節點',
  'step.checking': '檢查中',
  'step.ok': '完成',
  'step.failed': '失敗',
  'step.milestone': '里程碑',
  'step.mayFail': '這一步預期會報錯',
  'shot.taking': '正在拍第 {n} 步，共 {total} 步...',
  'shot.done': '拍好 {n} 張截圖。',
  'shot.failed': '截圖失敗：{error}',
  'shot.open': '開啟',
  'export.building': '正在打包教材...',
  'export.ready': '教材完成，共 {n} 個檔案。',
  'export.download': '下載教材',
  'export.failed': '打包失敗：{error}',
  'run.milestone': '正在執行里程碑...',
  'settings.provider': '服務商',
  'settings.model': '模型',
  'settings.apiKey': 'API 金鑰',
  'settings.baseUrl': '端點網址',
  'settings.keyPlaintext': '金鑰以明文存在這個瀏覽器裡，任何以你的身分執行的程式都讀得到。',
  'settings.loadModels': '列出可用模型',
  'settings.loadingModels': '查詢中...',
  'settings.modelsFailed': '查不到模型清單：{error}',
  'settings.codexSignedIn': '已登入 ChatGPT {account}',
  'settings.codexSignedOut': '尚未登入。請在編輯器的設定裡登入 ChatGPT，這個服務商不需要金鑰。',
  'compose.problem': '這堂課要教什麼？',
  'compose.placeholder': '用 MNIST 訓練一個小型卷積網路，並把損失畫出來',
  'compose.generate': '產生教材',
  'compose.building': '正在建圖，第 {turn} 輪，最多 {max} 輪...',
  'compose.decomposing': '正在拆成教學步驟...',
  'compose.buildFailed': '建不出可以執行的圖：{reason}',
  'compose.needsProblem': '請先寫下這堂課要教什麼。',
  'compose.settings': '模型設定',
  'compose.demo': '或者重播內建的示範課程',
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
