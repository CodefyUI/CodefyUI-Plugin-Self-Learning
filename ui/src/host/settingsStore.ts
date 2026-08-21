import type { CodefyUIPluginAPI } from '../sdk/types';

/**
 * Where this plugin's LLM credentials live, and why they live here.
 *
 * The editor has nowhere to keep them. Searching `frontend/src` for
 * `/api/llm/chat` returns nothing at all — the host uses only the codex
 * sign-in endpoints — so there is no host-side provider setting to read, and
 * no host-side key store to borrow. A plugin that wants to talk to a model
 * has to carry its own.
 *
 * **`api.storage` is plaintext localStorage**, namespaced by plugin id and
 * nothing more. An API key put here is readable by anything with a devtools
 * console on this origin, it is not encrypted, and it survives until the
 * browser profile is cleared. That is an acceptable trade for a key the user
 * pasted in themselves and can revoke — but it is not a secret store, and any
 * UI built on this owes the user that sentence in plain language next to the
 * field they type the key into.
 *
 * The key itself never reaches the server's disk: it rides along on each chat
 * request and the proxy neither persists nor logs it.
 */
export interface LlmSettings {
  provider: string;
  model: string;
  apiKey: string;
  reasoningEffort?: string;
  baseUrl?: string;
}

/**
 * `openai-codex` is the default because it is the only provider that works
 * with no key at all: it authenticates through the ChatGPT sign-in the editor
 * already drives at `/api/llm/codex/login`. Any other default would make a
 * first-run user's first request fail with an auth error that reads like a bug
 * in this plugin.
 *
 * The model is the codex catalogue's current flagship. It is a starting point
 * rather than a promise — `LlmPort.listModels` is what a settings UI should
 * offer, and a stale default here costs one dropdown change.
 */
export const DEFAULT_SETTINGS: LlmSettings = {
  provider: 'openai-codex',
  model: 'gpt-5.6-sol',
  apiKey: '',
};

const STORAGE_KEY = 'llm-settings';

/**
 * Read the stored settings, or something usable if there are none.
 *
 * Never throws. What is in localStorage was last written by some other
 * version of this plugin, or by a person with a devtools console open, and
 * whatever it turns out to be, the settings panel has to open — it is the one
 * piece of UI that could put it right, so it is the one that must not be
 * taken out by a bad value.
 */
export function loadSettings(api: CodefyUIPluginAPI): LlmSettings {
  const raw = api.storage.get(STORAGE_KEY);
  if (!raw) return { ...DEFAULT_SETTINGS };

  let stored: unknown;
  try {
    stored = JSON.parse(raw);
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
  // `null` and arrays are both `'object'`, and neither is a settings object;
  // spreading either produces something worse than the defaults.
  if (typeof stored !== 'object' || stored === null || Array.isArray(stored)) {
    return { ...DEFAULT_SETTINGS };
  }

  // Field by field rather than a spread, for two reasons: one bad value costs
  // only its own field, and nothing the caller did not ask for rides along
  // into an object that gets posted to a server.
  const record = stored as Record<string, unknown>;
  const settings: LlmSettings = {
    provider: asString(record.provider) ?? DEFAULT_SETTINGS.provider,
    model: asString(record.model) ?? DEFAULT_SETTINGS.model,
    apiKey: asString(record.apiKey) ?? DEFAULT_SETTINGS.apiKey,
  };
  // Absent rather than empty: the request schema rejects an empty
  // `reasoning_effort`, and an empty `base_url` would fail the custom
  // provider's http(s) check with a worse message than sending nothing.
  const effort = asString(record.reasoningEffort);
  if (effort) settings.reasoningEffort = effort;
  const baseUrl = asString(record.baseUrl);
  if (baseUrl) settings.baseUrl = baseUrl;
  return settings;
}

export function saveSettings(api: CodefyUIPluginAPI, settings: LlmSettings): void {
  api.storage.set(STORAGE_KEY, JSON.stringify(settings));
}

/**
 * Forget the API key, and nothing else.
 *
 * This is the "forget my key" control, so it has to be believable: a user who
 * presses it and then finds their provider and model reset will reasonably
 * conclude it did something other than what it said.
 */
export function clearApiKey(api: CodefyUIPluginAPI): void {
  saveSettings(api, { ...loadSettings(api), apiKey: '' });
}

function asString(value: unknown): string | undefined {
  return typeof value === 'string' ? value : undefined;
}
