import React from 'react';
import type { CodefyUIPluginAPI } from '../sdk';
import { createTranslator, detectLocale, type Translator } from './i18n';
import { ComposePanel } from './panels/ComposePanel';
import { ReplayPanel } from './panels/ReplayPanel';
import { SettingsPanel } from './panels/SettingsPanel';

/**
 * The panel.
 *
 * The four facts along the top are not decoration: they are the assumptions
 * the whole pipeline rests on — the plugin API version, the node catalog it
 * will offer the model, what is on the canvas it is about to take over, and
 * whether the user is standing inside a block. Showing them means a broken one
 * is visible before a generation runs into it.
 */
export function App({ api, onClose }: { api: CodefyUIPluginAPI; onClose: () => void }) {
  const t: Translator = React.useMemo(() => createTranslator(detectLocale()), []);
  const [tick, setTick] = React.useState(0);

  // The editor fires this for our own writes too, so it is a repaint signal
  // rather than an "the user did something" signal.
  React.useEffect(() => api.graph.onGraphChanged(() => setTick((n) => n + 1)), [api]);

  const graph = React.useMemo(() => api.graph.getGraph(), [api, tick]);
  const view = React.useMemo(() => api.graph.getView(), [api, tick]);
  const nodeTypes = React.useMemo(() => api.graph.getNodeDefinitions().length, [api, tick]);

  const nodeCount = graph.nodes.length;
  const edgeCount = graph.edges.length;
  const empty = nodeCount === 0 && edgeCount === 0;

  return (
    <div className="sl-root">
      <div className="sl-header">
        <div>
          <h2 className="sl-title">{t('panel.title')}</h2>
          <p className="sl-subtitle">{t('panel.subtitle')}</p>
        </div>
        <button className="sl-close" onClick={onClose} aria-label="close" title="close">
          ✕
        </button>
      </div>

      <dl className="sl-facts">
        <dt>{t('status.apiVersion')}</dt>
        <dd>{api.apiVersion}</dd>
        <dt>{t('status.nodeTypes')}</dt>
        <dd>{nodeTypes}</dd>
        <dt>{t('status.graph')}</dt>
        <dd>{t('status.graphCount', { nodes: nodeCount, edges: edgeCount })}</dd>
        <dt>{t('status.location')}</dt>
        <dd>
          {view.atTopLevel
            ? t('status.atTopLevel')
            : t('status.insideBlock', { path: view.path.map((p) => p.name).join(' > ') })}
        </dd>
      </dl>

      <p className="sl-note" data-tone={empty ? 'ok' : 'warn'}>
        {empty ? t('canvas.empty') : t('canvas.busyWarning')}
      </p>

      <ComposePanel api={api} t={t} />

      <details className="sl-disclosure">
        <summary>{t('compose.settings')}</summary>
        <SettingsPanel api={api} t={t} />
      </details>

      <details className="sl-disclosure">
        <summary>{t('compose.demo')}</summary>
        <ReplayPanel api={api} t={t} />
      </details>
    </div>
  );
}
