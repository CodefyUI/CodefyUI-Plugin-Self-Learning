import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createTranslator, detectLocale, type MessageKey } from './i18n';

const LOCALE_KEY = 'codefyui-locale';

/**
 * `navigator.language` is read-only, so a test that wants a different browser
 * has to define its own property over it and put the original back afterwards.
 */
const REAL_LANGUAGE = Object.getOwnPropertyDescriptor(
  Object.getPrototypeOf(window.navigator),
  'language',
);

function browserSpeaks(language: string): void {
  Object.defineProperty(window.navigator, 'language', {
    value: language,
    configurable: true,
  });
}

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
  window.localStorage.clear();
  // Deleting the own property put there by browserSpeaks uncovers the
  // prototype's real getter again; the descriptor is only needed if jsdom ever
  // stops providing one.
  delete (window.navigator as { language?: string }).language;
  if (!('language' in window.navigator) && REAL_LANGUAGE) {
    Object.defineProperty(Object.getPrototypeOf(window.navigator), 'language', REAL_LANGUAGE);
  }
});

describe('translating', () => {
  it('fills a message in with the numbers it was given', () => {
    const t = createTranslator('en');

    expect(t('status.graphCount', { nodes: 3, edges: 2 })).toBe('3 nodes, 2 edges');
  });

  it('leaves a variable it was given no value for standing, rather than writing "undefined"', () => {
    // A caller that forgets one of a message's variables has written a bug,
    // and the two ways of showing it are not equally useful: "{edges}" reads
    // as a template that did not get filled in, which is what happened, while
    // "undefined edges" reads as a graph fact and would be reported as one.
    const t = createTranslator('en');

    const message = t('status.graphCount', { nodes: 3 });

    expect(message).toBe('3 nodes, {edges} edges');
    expect(message).not.toContain('undefined');
  });

  it('answers every English key in Chinese too, so the fallback never has to fire', () => {
    // `table[key] ?? EN[key]` exists for a Chinese table that lost a key: the
    // reader gets the English sentence rather than the bare key, which is at
    // least readable. TypeScript's `Record<MessageKey, string>` is what keeps
    // that unreachable from a test, so this asserts the property the fallback
    // protects instead of the fallback itself.
    //
    // The English answer coming back from the Chinese translator is the
    // symptom the fallback produces, so comparing the two is what makes a key
    // added to English and forgotten in Chinese fail HERE rather than in front
    // of a class. Every string in this dictionary is genuinely translated, so
    // an identical pair means one of the two tables did not answer.
    const en = createTranslator('en');
    const zh = createTranslator('zh-TW');

    expect(ENGLISH_KEYS.length).toBeGreaterThan(0);
    for (const key of ENGLISH_KEYS) {
      expect(typeof en(key), key).toBe('string');
      expect(typeof zh(key), key).toBe('string');
      expect(en(key), key).not.toBe('');
      expect(zh(key), key).not.toBe('');
      // Showing the key is the other failure worth naming: 'panel.title' on
      // screen tells a reader nothing except that something is broken.
      expect(zh(key), key).not.toBe(key);
      expect(zh(key), key).not.toBe(en(key));
    }
  });
});

describe('picking a locale', () => {
  it('follows the editor rather than asking the user again', () => {
    // The editor stores the user's choice under this key. Reading the same one
    // is what keeps the plugin's panel in the language the rest of the window
    // is already in.
    window.localStorage.setItem(LOCALE_KEY, 'en');
    browserSpeaks('zh-TW');

    expect(detectLocale()).toBe('en');
  });

  it('falls back to the browser when the editor stored no choice', () => {
    browserSpeaks('zh-TW');
    expect(detectLocale()).toBe('zh-TW');

    browserSpeaks('en-GB');
    expect(detectLocale()).toBe('en');
  });

  it('ignores a stored value that is not one of the two locales', () => {
    // The key is the editor's, not ours, and a future editor could store a
    // language this plugin has no strings for. Taking it at face value would
    // put the panel into a locale whose table does not exist.
    window.localStorage.setItem(LOCALE_KEY, 'ja');
    browserSpeaks('zh-TW');

    expect(detectLocale()).toBe('zh-TW');
  });

  it('survives storage that throws, which is what a private window does', () => {
    // Reading localStorage throws outright when site data is blocked. A plugin
    // that let that escape would fail to open its panel at all, over a
    // preference.
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('The operation is insecure.', 'SecurityError');
    });
    browserSpeaks('zh-TW');

    expect(() => detectLocale()).not.toThrow();
    expect(detectLocale()).toBe('zh-TW');
  });
});

/**
 * Every key the English table defines.
 *
 * The dictionary is module-private, which is right - nothing outside should be
 * indexing it - so the keys are recovered from the one place they are visible
 * from outside: a translator's own answers. Listing them here rather than
 * exporting the table keeps the test honest about what the module offers.
 */
const ENGLISH_KEYS: MessageKey[] = [
  'panel.title', 'panel.subtitle', 'toolbar.tooltip',
  'status.ready', 'status.apiVersion', 'status.nodeTypes', 'status.graph',
  'status.graphCount', 'status.location', 'status.atTopLevel', 'status.insideBlock',
  'gate.tooOld', 'canvas.busyWarning', 'canvas.empty',
  'replay.run', 'replay.running', 'replay.subtitle', 'replay.blocked',
  'replay.backedUp', 'replay.backupFailed', 'replay.compileFailed', 'replay.finished',
  'step.pending', 'step.applying', 'step.checking', 'step.ok', 'step.failed',
  'step.milestone', 'step.mayFail',
  'shot.taking', 'shot.done', 'shot.failed', 'shot.open',
  'export.building', 'export.ready', 'export.download', 'export.failed',
  'run.milestone',
  'settings.provider', 'settings.model', 'settings.apiKey', 'settings.baseUrl',
  'settings.keyPlaintext', 'settings.loadModels', 'settings.loadingModels',
  'settings.modelsFailed', 'settings.codexSignedIn', 'settings.codexSignedOut',
  'compose.problem', 'compose.placeholder', 'compose.generate', 'compose.building',
  'compose.decomposing', 'compose.buildFailed', 'compose.needsProblem',
  'compose.settings', 'compose.demo',
];
