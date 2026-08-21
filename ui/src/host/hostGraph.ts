import type { ApplyResult, CodefyUIPluginAPI, GraphOp } from '../sdk/types';
import type { GraphLocation, GraphPort } from './ports';

/**
 * Thrown instead of writing into a block the user has open.
 *
 * This is the most expensive silent failure available to this plugin, so it is
 * a refusal rather than a warning. `getGraph()` always answers with the whole
 * graph, but `applyOperations` writes into whichever canvas is on screen — so
 * inside a block, a lesson build would empty the BLOCK, fill the BLOCK with
 * lesson nodes, then validate the whole graph and hand the model a wall of
 * errors about the user's untouched top level. The agent would burn its entire
 * budget failing to fix a graph it cannot see, and nothing in the operation
 * vocabulary could restore what the block used to contain.
 */
export class BlockOpenError extends Error {
  readonly path: string[];

  constructor(path: string[]) {
    super(
      `Refusing to edit the canvas: the block ${path.join(' > ')} is open, and edits would land inside it. ` +
        'Step out to the graph first.',
    );
    this.name = 'BlockOpenError';
    this.path = path;
  }
}

export function createGraphPort(api: CodefyUIPluginAPI): GraphPort {
  const location = (): GraphLocation => {
    const view = api.graph.getView();
    return { atTopLevel: view.atTopLevel, path: view.path.map((level) => level.name) };
  };

  return {
    snapshot: () => api.graph.getGraph(),
    definitions: () => api.graph.getNodeDefinitions(),
    location,
    apply(ops: GraphOp[]): ApplyResult {
      // Read live on every batch, not once per run. The canvas stays fully
      // interactive while a lesson is generating, so the user can step into a
      // block between two batches and a cached answer would be a lie.
      const where = location();
      if (!where.atTopLevel) throw new BlockOpenError(where.path);
      return api.graph.applyOperations(ops);
    },
  };
}
