# Architecture

## The shape of a run

```
A  build      free-form problem -> agent loop applies GraphOps on the real
              canvas -> validate clean AND at least one successful run before
              the model is allowed to finish
B  freeze     auto_layout ONCE -> read the positions back -> the layout never
              changes again for the rest of the run
C  decompose  the plugin computes the step ORDER from graph topology; the LLM
              returns only a grouping plus prose; six pure checks verify it
D  emit       screenshots, milestone verification, Markdown/HTML/ZIP/PDF
```

## Three decisions that carry the design

### The LLM never writes the lesson's graph operations

It builds the graph once, under validation, and must prove it runs. After that
it receives the finished graph and returns an ordered grouping of node
references plus the prose for each group. The operations that build step *k*
are derived by `core/lesson/derive.ts` from the graph itself: add that group's
nodes at their frozen positions with their real parameters, then connect every
edge whose endpoints now both exist.

So replaying a lesson reproduces a graph that already ran. Hallucinated node
types, wrong port names and invented parameters cannot enter the lesson,
because the lesson's operations were never authored by a model.

### Screenshots are framed once, then masked

The editor sets `onlyRenderVisibleElements`, so nodes outside the viewport are
not in the DOM at all — and a node that has just been added reports zero size
until a ResizeObserver measures it. Together those mean "add nodes, click
fit-view, screenshot" cannot be made reliable with any delay: capture early and
the framing is computed from zero-size boxes; capture late and whatever
overflowed that wrong framing has already unmounted.

So the plugin never re-frames. The complete graph stays on the canvas, fit-view
is clicked exactly once, and each step's picture is taken by hiding the nodes
and edges that step has not introduced yet — React Flow puts `data-id` on both,
so a single injected stylesheet does it. Every image shares one zoom and one
frame, so the graph appears to grow in place, and there is no convergence race
because nothing about the canvas changes between captures.

### Milestone verification never touches the canvas

`POST /api/graph/validate` and `POST /api/runs` both accept an inline graph. A
step's prefix graph is a value we already hold, so it is sent directly. The
canvas is written to twice per run — once to build, once to freeze the layout —
rather than once per step, which keeps the editor's 50-slot undo history
mostly intact.

## Layers

| Layer | Rule | Tested |
|---|---|---|
| `core/` | pure functions over plain data; no DOM, no network, no storage, no node built-ins (enforced by `core/architecture.test.ts`) | vitest, no browser |
| `host/` | every side effect, one thin function per concern, `api` passed explicitly | via fakes; `capture.ts` and `download.ts` by hand |
| `pipeline/` | the four phases and the state machine; depends only on `host/ports.ts` interfaces | vitest with fake ports |
| `ui/` | React | jsdom |

`host/ports.ts` is the seam: the orchestrator takes five interfaces, so the
whole pipeline — including "step 4 fails validation", "the milestone run times
out", "the model's grouping misses a node" — runs in a test with no editor.

## Build stages

Stage 0 is done. The rest are ordered so the LLM is the LAST dependency added:
everything downstream is proven against a hand-written lesson fixture first, so
when the model arrives the model is the only variable.

0. plugin shell, apiVersion gate, SDK drift guard — **done**
1. replay engine driven by a fixture, no LLM
2. milestone runs
3. screenshots
4. architecture diagram (vendored `exportDiagram`) as the header image and the
   automatic fallback when a capture fails its self-check
5. Markdown, glossary annotation, ZIP, download
6. printable HTML and print-to-PDF; then hole punching and the answer key
7. LLM decompose phase
8. LLM build phase
9. hardening: resume after reload, cancellation everywhere, docs
