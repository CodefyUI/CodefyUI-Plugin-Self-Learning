# Changelog

All notable changes to CodefyUI-Plugin-Self-Learning are recorded here. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- **A problem in, a lesson out.** Type what a lesson should teach; the plugin
  builds a working graph on the canvas, splits it into teaching steps,
  photographs each one, and hands back an archive: a Traditional-Chinese
  Markdown lesson, a printable HTML page, the proven graph, a hole-punched
  starter exercise, an answer key, and one screenshot per step.

- **A hard gate between the two model-driven phases.** The build phase may not
  declare itself finished until the graph both validates clean and has actually
  run — and the run happens automatically on every clean validation rather than
  being a tool the model can decline to call. Only then does the decompose
  phase see the graph, by which point it is a fact rather than a proposal.

- **The model is never asked for a lesson's graph operations.** It returns an
  ordered grouping of nodes and the prose for each group; the operations that
  build step *k* are derived from the proven graph by a pure function. So a
  lesson cannot contain a hallucinated node type, port name or parameter — not
  because the model is reliable, but because it was never asked.

- **The step order is computed, not requested.** The editor lays out with dagre
  left to right, so x is the rank; that order is then verified against the
  wiring, and a real topological sort takes over when a hand-dragged node
  disagrees with it. Six pure checks gate what the model returns, and a
  violation is repaired deterministically before the model is asked anything.

- **Milestone steps really execute**, with their metric expectations checked. A
  milestone is the lesson promising a student that pressing Run here works, so
  a milestone that fails is a hard failure of the lesson. A number outside its
  range is recorded and reported instead — the graph demonstrably ran.

- **Screenshots framed once, then masked.** The complete graph goes on the
  canvas once, is fitted once and measured once; each step's picture hides what
  that step has not introduced. Every image shares one zoom and one frame, so
  the graph appears to grow in place. The editor culls offscreen nodes and
  reports a freshly added node as zero-size until a ResizeObserver measures it,
  so the obvious add-fit-photograph loop cannot be made correct with any delay.

- **The exercise the textbook has always described but never shipped.** Two to
  four nodes are cut — never the entry point, never the last node, never two
  adjacent in the build order — and every answer is put back and checked
  against the original before a student ever sees it.

- **A hard refusal on plugin API version 4.** `api.graph.getView()` is the only
  way to learn the user has a subgraph block open, and writing into one buries
  the lesson where they are not looking, with no operation able to put it back.

- **The canvas is backed up before it is taken over**, and the run refuses to
  continue if the backup failed. Nothing in the operation vocabulary can
  recreate a note, a block, a preset instance, a teaching overlay or a renamed
  node, so a file the editor can re-open is the only way back.

- **A drift guard on the vendored SDK.** `ui/src/sdk/types.ts` is a verbatim
  copy of the host contract; a test fails on a hand edit, and a second names
  the specific members the pipeline needs so a future sync that drops one
  explains itself.
