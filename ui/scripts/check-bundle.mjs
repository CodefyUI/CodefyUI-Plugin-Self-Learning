// Load the shipped module as the editor would, not the unbundled test sources.
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { JSDOM } from 'jsdom';
import { waitFor } from '@testing-library/react';

const dir = new URL('../../frontend/', import.meta.url);
assert.deepEqual(await readdir(dir), ['index.js']);
const js = await readFile(new URL('index.js', dir));
const { window } = new JSDOM('<main></main>', { url: 'https://editor.invalid/' });
const { document } = window;
Object.assign(globalThis, { window, document });
try {
  const { default: activate } = await import(`data:text/javascript;base64,${js.toString('base64')}`);
  assert.equal(typeof activate, 'function');
  assert.match(document.head.textContent, /\.sl-root/);
  const panel = document.querySelector('main');
  const toasts = [];
  let toggle;
  const api = {
    apiVersion: 4, pluginId: 'self-learning',
    graph: {
      getGraph: () => ({ nodes: [], edges: [] }), getNodeDefinitions: () => [],
      getView: () => ({ atTopLevel: true, path: [] }), onGraphChanged: () => () => {},
    },
    storage: { get: () => null },
    ui: {
      addFloatingWidget({ id }) { assert.equal(id, 'main'); return panel; },
      addToolbarButton({ onClick }) { toggle = onClick; return () => {}; },
      toast(_message, type) { toasts.push(type); },
    },
  };
  activate({ ...api, apiVersion: 3 });
  assert.deepEqual(toasts, ['error']);
  assert.equal(panel.childElementCount, 0);
  activate(api);
  await waitFor(() => assert.equal(typeof toggle, 'function'), { container: panel });
  panel.querySelector('.sl-close').click();
  await waitFor(() => assert.equal(panel.style.display, 'none'), { container: panel });
  toggle();
  await waitFor(() => assert.ok(panel.querySelector('.sl-root')), { container: panel });
  assert.equal(panel.style.display, '');
  console.log('Production plugin: version gate, stylesheet, widget and toolbar OK');
} finally {
  window.close();
}
