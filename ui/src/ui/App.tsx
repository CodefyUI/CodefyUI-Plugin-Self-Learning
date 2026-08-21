import React from 'react';
import type { CodefyUIPluginAPI } from '../sdk';
import { createTranslator, detectLocale, type Translator } from './i18n';
import { ReplayPanel } from './panels/ReplayPanel';

/**
 * Stage 0 shell: proves the plugin is alive and wired to the live editor.
 *
 * Every fact shown here is one the pipeline will later depend on — the API
 * version, the node catalog, what is on the canvas, and whether the user is
 * standing inside a block. Showing them now means a broken assumption is
 * visible before any code relies on it.
 */
export function App({ api, onClose }: { api: CodefyUIPluginAPI; onClose: () => void }) {
  const t: Translator = React.useMemo(() => createTranslator(detectLocale()), []);
  const [tick, setTick] = React.useState(0);

  // The editor fires this for our own writes too, so it is a repaint signal,
  // not an "the user did something" signal. Stage 5 adds the suppression
  // window that tells those apart.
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

      <ReplayPanel api={api} t={t} />
    </div>
  );
}
