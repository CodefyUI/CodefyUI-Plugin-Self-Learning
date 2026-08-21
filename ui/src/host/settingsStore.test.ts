import { describe, expect, it } from 'vitest';
import { clearApiKey, DEFAULT_SETTINGS, loadSettings, saveSettings } from './settingsStore';
import type { CodefyUIPluginAPI } from '../sdk/types';

/**
 * The real `api.storage` is localStorage namespaced by plugin id. This is the
 * same three methods over an object, so a test can seed a stored value —
 * including a corrupt one, which is most of what these tests are about.
 */
function fakeApi(seed: Record<string, string> = {}) {
  const store: Record<string, string> = { ...seed };
  const api = {
    storage: {
      get: (key: string) => store[key] ?? null,
      set: (key: string, value: string) => {
        store[key] = value;
      },
      remove: (key: string) => {
        delete store[key];
      },
    },
  } as unknown as CodefyUIPluginAPI;
  return { api, store };
}

describe('llm settings store', () => {
  it('round-trips what was saved', () => {
    const { api } = fakeApi();
    const settings = {
      provider: 'anthropic',
      model: 'claude-sonnet-4-6',
      apiKey: 'sk-ant-secret',
      reasoningEffort: 'high',
      baseUrl: 'https://example.invalid/v1',
    };

    saveSettings(api, settings);

    expect(loadSettings(api)).toEqual(settings);
  });

  it('defaults to the ChatGPT sign-in, because it is the only provider that needs no key', () => {
    // A first-run user has pasted nothing anywhere. Every other provider would
    // fail its first request with an auth error that looks like a bug in this
    // plugin; `openai-codex` authenticates through a sign-in the editor
    // already knows how to drive.
    const { api } = fakeApi();

    const settings = loadSettings(api);

    expect(settings.provider).toBe('openai-codex');
    expect(settings.apiKey).toBe('');
    expect(settings.model).toBeTruthy();
    expect(settings).toEqual(DEFAULT_SETTINGS);
  });

  it('hands back a fresh object each time, not the shared defaults', () => {
    // A caller editing the object it was handed must not rewrite the defaults
    // for everybody else who loads afterwards.
    const { api } = fakeApi();

    const first = loadSettings(api);
    first.apiKey = 'sk-typed-into-a-form';

    expect(loadSettings(api).apiKey).toBe('');
    expect(DEFAULT_SETTINGS.apiKey).toBe('');
  });
});

describe('llm settings store: damaged storage', () => {
  const STORAGE_KEY = 'llm-settings';

  it('falls back to defaults when the stored value is not JSON', () => {
    // localStorage is shared with anything else on this origin and survives
    // upgrades of this plugin. Throwing here would take out the panel on
    // mount, and the user would have no way to reach the control that fixes
    // it — the settings UI is the thing that failed to open.
    const { api } = fakeApi({ [STORAGE_KEY]: '{"provider": "anthro' });

    expect(loadSettings(api)).toEqual(DEFAULT_SETTINGS);
  });

  it('falls back to defaults when the stored value is JSON but not an object', () => {
    for (const raw of ['null', '42', '"openai"', '["openai"]', 'true']) {
      const { api } = fakeApi({ [STORAGE_KEY]: raw });
      expect(loadSettings(api), `stored: ${raw}`).toEqual(DEFAULT_SETTINGS);
    }
  });

  it('replaces individual fields of the wrong type and keeps the sound ones', () => {
    // A partially-written object is what a half-finished migration or a
    // hand-edited storage entry looks like. The parts that make sense are
    // still worth honouring.
    const { api } = fakeApi({
      [STORAGE_KEY]: JSON.stringify({
        provider: 'anthropic',
        model: 42,
        apiKey: null,
        reasoningEffort: { effort: 'high' },
        baseUrl: ['http://localhost'],
      }),
    });

    expect(loadSettings(api)).toEqual({
      provider: 'anthropic',
      model: DEFAULT_SETTINGS.model,
      apiKey: '',
    });
  });

  it('keeps no half-written extra keys from a stored object', () => {
    const { api } = fakeApi({
      [STORAGE_KEY]: JSON.stringify({ provider: 'openai', temperature: 0.7, junk: true }),
    });

    expect(loadSettings(api)).toEqual({ ...DEFAULT_SETTINGS, provider: 'openai' });
  });
});

describe('llm settings store: clearApiKey', () => {
  it('empties the key and leaves every other setting alone', () => {
    // This is the "forget my key" control. It has to be believable: a user who
    // presses it and then finds their provider and model reset will assume it
    // did something else as well.
    const { api } = fakeApi();
    saveSettings(api, {
      provider: 'openrouter',
      model: 'anthropic/claude-sonnet-4.6',
      apiKey: 'sk-or-secret',
      reasoningEffort: 'medium',
      baseUrl: 'https://openrouter.ai/api/v1',
    });

    clearApiKey(api);

    expect(loadSettings(api)).toEqual({
      provider: 'openrouter',
      model: 'anthropic/claude-sonnet-4.6',
      apiKey: '',
      reasoningEffort: 'medium',
      baseUrl: 'https://openrouter.ai/api/v1',
    });
  });

  it('leaves no trace of the key in storage, not merely out of the loaded object', () => {
    const { api, store } = fakeApi();
    saveSettings(api, { provider: 'openai', model: 'gpt-5.6-sol', apiKey: 'sk-secret' });

    clearApiKey(api);

    expect(JSON.stringify(store)).not.toContain('sk-secret');
  });

  it('does nothing dramatic when there was never anything stored', () => {
    const { api } = fakeApi();

    expect(() => clearApiKey(api)).not.toThrow();
    expect(loadSettings(api)).toEqual(DEFAULT_SETTINGS);
  });
});
