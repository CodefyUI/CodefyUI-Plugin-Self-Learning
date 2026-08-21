# Changelog

All notable changes to CodefyUI-Self-Learning are recorded here. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- **Stage 0 — the plugin shell.** A floating panel, toggled from a toolbar
  button, that reports the four facts the whole pipeline depends on: the
  editor's plugin API version, how many node types the catalog holds, what is
  on the canvas, and whether the user is standing inside a block. Showing them
  before anything relies on them means a broken assumption is visible on day
  one rather than mid-generation.
- **A hard gate on plugin API version 4.** `api.graph.getView()` is what tells
  the plugin the user is inside a subgraph block. Writing a lesson while a block
  is open buries it somewhere the user is not looking, and the operation
  vocabulary has no way to put it back — so an older editor gets a toast and no
  plugin, rather than a plugin that can quietly destroy work.
- **A drift guard on the vendored SDK.** `ui/src/sdk/types.ts` is copied
  verbatim from the host contract; `scripts/sync-sdk.mjs` refreshes it and
  records a hash, and a test fails if the copy is edited by hand. A second test
  names the specific apiVersion-4 members the pipeline needs, so a future sync
  that drops one explains itself instead of only failing a hash comparison.
