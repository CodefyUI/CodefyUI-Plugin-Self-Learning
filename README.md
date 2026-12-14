# CodefyUI-Plugin-Self-Learning

Turn a free-form machine-learning problem into a step-by-step CodefyUI lesson.

You type a problem — *"train a CNN on MNIST and report its accuracy"*. An LLM
builds a working graph on the canvas and proves it runs. The plugin then derives
the teaching steps **from that proven graph**, screenshots each one, and hands
you a Traditional-Chinese Markdown lesson, a printable HTML page, the final
graph, and a hole-punched starter exercise with its answer key — as one
downloadable archive.

> Status: early. Stage 0 (the plugin shell) works; the pipeline is being built
> in the order recorded in `docs/architecture.md`.

## Why the LLM does not write the lesson's graph edits

The model builds the graph once, under validation, and is asked to **run** it.
After that it never emits another graph operation. It receives the finished
graph and returns only an ordered grouping of nodes plus the prose for each
group; the operations that build step *k* are derived from the graph by a pure
function. Replaying the lesson therefore reproduces a graph that already ran,
and every structural property of the lesson is checked mechanically rather than
trusted.

## Install

```
cdui plugin install CodefyUI/CodefyUI-Plugin-Self-Learning
```

Requires CodefyUI with plugin API version 4 or later (`api.graph.getView`). The
plugin refuses to load on anything older rather than risk writing a lesson into
a subgraph block the user happens to have open.

## Develop

```
cd ui && pnpm install
pnpm run build          # type-check, bundle, smoke-test ../frontend/index.js
pnpm run test           # vitest
cdui plugin dev .       # link + watch + hot-reload, no page refresh needed
```

The editor imports the production ESM directly. Edit `ui/src` and commit the rebuilt `frontend/index.js`; users do not need Node to install it. The offline build check exercises the shipped version gate, styles and toolbar toggle against a mock editor, without generating a lesson.

`ui/src/sdk/types.ts` is a verbatim copy of the host's
`frontend/src/plugins/contract.ts`. Do not edit it by hand — a test fails if you
do. Refresh it with `node scripts/sync-sdk.mjs <path-to-CodefyUI>`.

## Licence

MIT. See `LICENSE`.
