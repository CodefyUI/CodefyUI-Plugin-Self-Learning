import React from 'react';
import { createLlmPort } from '../../host/hostLlm';
import { loadSettings, saveSettings, type LlmSettings } from '../../host/settingsStore';
import type { CodefyUIPluginAPI } from '../../sdk/types';
import type { Translator } from '../i18n';

/**
 * Where the model and the credential live.
 *
 * The editor has nowhere to keep an LLM key - searching the host for
 * `/api/llm/chat` returns nothing, and only the codex sign-in endpoints are
 * used anywhere - so this plugin owns it, in localStorage, in plain text. That
 * is a fact the person typing the key is entitled to before they type it, so
 * it is on screen next to the field rather than in a document nobody opens.
 */
const PROVIDERS = [
  { id: 'openai-codex', needsKey: false },
  { id: 'openai', needsKey: true },
  { id: 'anthropic', needsKey: true },
  { id: 'openrouter', needsKey: true },
  { id: 'custom', needsKey: true },
] as const;

export function SettingsPanel({ api, t }: { api: CodefyUIPluginAPI; t: Translator }) {
  const [settings, setSettings] = React.useState<LlmSettings>(() => loadSettings(api));
  const [models, setModels] = React.useState<string[]>([]);
  const [codex, setCodex] = React.useState<{ signedIn: boolean; account?: string } | null>(null);
  const [loading, setLoading] = React.useState(false);

  const needsKey = PROVIDERS.find((p) => p.id === settings.provider)?.needsKey ?? true;

  React.useEffect(() => {
    if (settings.provider !== 'openai-codex') return;
    let cancelled = false;
    void createLlmPort(api).codexStatus().then((s) => { if (!cancelled) setCodex(s); });
    return () => { cancelled = true; };
  }, [api, settings.provider]);

  function update(patch: Partial<LlmSettings>) {
    const next = { ...settings, ...patch };
    setSettings(next);
    saveSettings(api, next);
  }

  async function refreshModels() {
    setLoading(true);
    try {
      const list = await createLlmPort(api).listModels(
        settings.provider,
        settings.apiKey || undefined,
        settings.baseUrl || undefined,
      );
      setModels(list);
      // A stale default model is one dropdown change; a default that is not in
      // the catalogue at all is a request that fails for a reason the teacher
      // cannot see, so move off it as soon as we know better.
      if (list.length > 0 && !list.includes(settings.model)) update({ model: list[0]! });
    } catch (err) {
      api.ui.toast(
        t('settings.modelsFailed', { error: err instanceof Error ? err.message : String(err) }),
        'error',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="sl-settings">
      <label className="sl-field">
        <span>{t('settings.provider')}</span>
        <select
          value={settings.provider}
          onChange={(e) => update({ provider: e.target.value })}
        >
          {PROVIDERS.map((p) => <option key={p.id} value={p.id}>{p.id}</option>)}
        </select>
      </label>

      {settings.provider === 'openai-codex' && codex && (
        <p className="sl-note" data-tone={codex.signedIn ? 'ok' : 'warn'}>
          {codex.signedIn
            ? t('settings.codexSignedIn', { account: codex.account ?? '' })
            : t('settings.codexSignedOut')}
        </p>
      )}

      {settings.provider === 'custom' && (
        <label className="sl-field">
          <span>{t('settings.baseUrl')}</span>
          <input
            type="url"
            value={settings.baseUrl ?? ''}
            onChange={(e) => update({ baseUrl: e.target.value })}
            placeholder="https://..."
          />
        </label>
      )}

      {needsKey && (
        <label className="sl-field">
          <span>{t('settings.apiKey')}</span>
          <input
            type="password"
            value={settings.apiKey}
            onChange={(e) => update({ apiKey: e.target.value })}
            autoComplete="off"
          />
          <small className="sl-warn">{t('settings.keyPlaintext')}</small>
        </label>
      )}

      <label className="sl-field">
        <span>{t('settings.model')}</span>
        {models.length > 0 ? (
          <select value={settings.model} onChange={(e) => update({ model: e.target.value })}>
            {models.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        ) : (
          <input
            type="text"
            value={settings.model}
            onChange={(e) => update({ model: e.target.value })}
          />
        )}
      </label>

      <button className="sl-secondary" onClick={refreshModels} disabled={loading}>
        {loading ? t('settings.loadingModels') : t('settings.loadModels')}
      </button>
    </section>
  );
}
