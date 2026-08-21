import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import type { ActivateFn, CodefyUIPluginAPI } from './sdk';
import { PLUGIN_ID, REQUIRED_API_VERSION } from './pluginMetadata';
import { App } from './ui/App';
import { createTranslator, detectLocale } from './ui/i18n';

/**
 * The editor calls this once per page load.
 *
 * The UI lives in a FLOATING widget rather than a dock panel, deliberately: a
 * dock panel's tab is owned by the host and there is no way to focus it from a
 * plugin, which would leave the toolbar button with nothing to do. A floating
 * widget is ours to show and hide, so the button is a real toggle.
 */
function Shell({ api, host }: { api: CodefyUIPluginAPI; host: HTMLElement }) {
  const [open, setOpen] = React.useState(true);

  React.useEffect(() => {
    host.style.display = open ? '' : 'none';
  }, [host, open]);

  React.useEffect(() => {
    // The toolbar button lives outside React, so it toggles through a ref the
    // effect publishes. Re-registering on every `open` change keeps the
    // closure's view of the state current without a store.
    const dispose = api.ui.addToolbarButton({
      id: PLUGIN_ID,
      icon: '◈',
      tooltip: createTranslator(detectLocale())('toolbar.tooltip'),
      onClick: () => setOpen((v) => !v),
    });
    return dispose;
  }, [api]);

  if (!open) return null;
  return <App api={api} onClose={() => setOpen(false)} />;
}

const activate: ActivateFn = (api) => {
  const t = createTranslator(detectLocale());

  // Hard gate. `getView()` is what tells us the user is inside a block before
  // we write; without it the pipeline would happily bury a lesson inside
  // somebody's subgraph. Refuse loudly rather than degrade silently.
  if (api.apiVersion < REQUIRED_API_VERSION || typeof api.graph.getView !== 'function') {
    api.ui.toast(
      t('gate.tooOld', { required: REQUIRED_API_VERSION, actual: api.apiVersion }),
      'error',
    );
    return;
  }

  const host = api.ui.addFloatingWidget({ id: 'main' });
  host.setAttribute('aria-label', t('panel.title'));
  createRoot(host).render(
    <React.StrictMode>
      <Shell api={api} host={host} />
    </React.StrictMode>,
  );
};

export default activate;
