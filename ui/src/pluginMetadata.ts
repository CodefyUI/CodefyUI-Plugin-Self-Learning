/** Single source of truth for who we are — mirrored in cdui.plugin.toml. */
export const PLUGIN_ID = 'self-learning';
export const PLUGIN_VERSION = '0.1.0';

/**
 * `api.graph.getView()` arrived in apiVersion 4. The pipeline writes to the
 * canvas, and writing while the user stands inside a block lands the lesson
 * somewhere they are not looking — so without `getView` we refuse to run at
 * all rather than corrupt a block.
 */
export const REQUIRED_API_VERSION = 4;
