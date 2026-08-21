/**
 * The lesson document — the contract between "what the LLM produced" and
 * "what the teacher downloads".
 *
 * Two properties matter more than any individual field.
 *
 * BYTES ARE NEVER IN HERE. Screenshots are referenced by key and live in a
 * separate LessonBundle.assets map. That keeps a Lesson a few tens of
 * kilobytes: diffable, printable, and safe to persist into api.storage, which
 * is localStorage-backed and would choke on base64 PNGs.
 *
 * steps[].ops ARE DERIVED, NOT AUTHORED. They are produced from a graph that
 * has already been validated and run, by derive.ts. The model never writes a
 * graph operation for a lesson step, so a lesson cannot contain a hallucinated
 * node type, port name, or parameter value.
 */
import type { GraphOp, SerializedGraph } from '../../sdk/types';

export const LESSON_FORMAT = 'codefyui.self-learning.lesson';
export const LESSON_VERSION = 1;

/**
 * How a lesson names a node.
 *
 * Real node ids come from crypto.randomUUID() and change on every add, so a
 * lesson that referred to them would only replay in the session that produced
 * it. A ref is assigned by the plugin from the final graph — readable, stable,
 * and the same string in the ops, the prose, and the answer key.
 */
export type NodeRef = string;

export type Locale = 'zh-TW' | 'en';

// -- the document ----------------------------------------------------------

export interface Lesson {
  format: typeof LESSON_FORMAT;
  version: typeof LESSON_VERSION;
  /** Slug. Drives every filename in the archive, so ASCII only. */
  id: string;
  locale: Locale;
  title: string;
  /** The teacher's own words, verbatim, in whatever language they typed. */
  problem: string;
  /** The problem restated in the lesson's locale. */
  problemRestated: string;
  audience: string;
  estimatedMinutes: number;
  prerequisites: string[];
  goals: LearningGoal[];
  /** Deduped, in first-use order. Drives the first-use English annotation. */
  glossary: GlossaryTerm[];
  steps: LessonStep[];
  /** The graph that was proven to run. Replaying every step reproduces it. */
  finalGraph: SerializedGraph;
  exercise: Exercise;
  provenance: Provenance;
}

export interface LearningGoal {
  id: string;
  text: string;
  /** Step ids that deliver this goal, so the renderer can cross-link. */
  steps: string[];
}

export interface GlossaryTerm {
  zh: string;
  en: string;
  /** One sentence, in the lesson's locale. */
  gloss: string;
  firstUsedIn: string;
}

// -- steps -----------------------------------------------------------------

export interface LessonStep {
  /** Stable, ASCII, slug — e.g. step-03-conv-block. */
  id: string;
  /** 1-based. */
  index: number;
  title: string;
  /** One line for the contents list. */
  summary: string;
  /** Teaching prose, Markdown, in the lesson's locale. */
  body: string;

  /**
   * The batch that turns the previous canvas state into this one. Every node
   * is addressed by NodeRef; refs.ts rewrites them to real ids at replay.
   */
  ops: GraphOp[];
  /** Refs added here, in order. Drives the "adds: Conv2d, ReLU" caption. */
  introduces: NodeRef[];
  /** Refs whose parameters are revealed here rather than at creation. */
  reveals: NodeRef[];

  checkpoint: StepCheckpoint;
  expected: ExpectedOutcome;

  /** Filled by the replay pass; absent until then. */
  verification?: StepVerification;
  screenshot?: ScreenshotRef;
}

export type StepCheckpoint =
  /** Structural only — do not even call validate. */
  | { kind: 'skip' }
  /** Must validate clean. A failure here fails the lesson. */
  | { kind: 'validate' }
  /**
   * The graph is deliberately incomplete here. We still validate and record
   * the errors: "running now reports an error, because Start is not connected
   * yet" is teaching material, not a defect, and a lesson that hides it
   * teaches the wrong lesson.
   */
  | { kind: 'may-fail'; because: string }
  /** Milestone: actually submit the prefix graph and require success. */
  | { kind: 'run'; options: RunOptions; timeoutMs: number };

export interface RunOptions {
  /** cpu, auto, cuda, cuda:N or mps — the server's own accepted pattern. */
  device: string;
  seed?: number | null;
  deterministic?: boolean;
  verbose?: boolean;
}

export interface ExpectedOutcome {
  /** One line, lesson locale: what the canvas should look like now. */
  canvas: string;
  /** Milestones only. */
  metrics?: MetricExpectation[];
}

export interface MetricExpectation {
  name: string;
  min?: number;
  max?: number;
  note?: string;
}

export interface StepVerification {
  attemptedAt: string;
  applied: { ok: number; failed: OpFailure[] };
  validate?: { valid: boolean; errors: string[] };
  run?: {
    runId: string;
    status: 'succeeded' | 'failed' | 'cancelled' | 'interrupted' | 'timeout';
    durationMs: number;
    finalMetrics: Record<string, number>;
    /** Expectations that did not hold, rendered verbatim into the report. */
    unmet: string[];
  };
  outcome: 'ok' | 'soft-fail' | 'hard-fail';
}

export interface OpFailure {
  index: number;
  op: GraphOp;
  error: string;
}

export interface ScreenshotRef {
  /** Key into LessonBundle.assets, and the path inside the archive. */
  asset: string;
  width: number;
  height: number;
  /** Locale alt text — accessibility, and the fallback when the image is gone. */
  alt: string;
  /** Refs introduced this step, for the caption. */
  highlight: NodeRef[];
}

// -- exercise --------------------------------------------------------------

export interface Exercise {
  /** What the student receives. Deliberately does NOT validate. */
  starterGraph: SerializedGraph;
  /**
   * The complete graph. Duplicated from Lesson.finalGraph so the answer file
   * still stands alone when handed out separately from the lesson.
   */
  answerGraph: SerializedGraph;
  /** 2-4 nodes, in the order a student should restore them. */
  removed: RemovedNode[];
  /** Instructions, in the lesson's locale. */
  brief: string;
  /** hints[i] belongs to removed[i]: a nudge first, then near-answer. */
  hints: string[];
  /** How the gaps are marked in starterGraph. */
  placeholders: 'none' | 'note';
}

export interface RemovedNode {
  ref: NodeRef;
  /** The node's id in finalGraph and answerGraph. */
  nodeId: string;
  nodeType: string;
  /** THE ANSWER. Must never appear in starterGraph. */
  params: Record<string, unknown>;
  position: { x: number; y: number };
  edges: RemovedEdge[];
  /** Locale: why this node matters — the point of the gap. */
  rationale: string;
}

export interface RemovedEdge {
  source: string;
  sourceHandle: string;
  target: string;
  targetHandle: string;
  /** True when the removed node was the source end. */
  outgoing: boolean;
}

// -- provenance ------------------------------------------------------------

export interface Provenance {
  createdAt: string;
  pluginVersion: string;
  codefyuiApiVersion: number;
  llm: { provider: string; model: string; reasoningEffort?: string };
  build: { toolRounds: number; validateCalls: number; runCalls: number; repairs: number };
  /** A lesson only replays faithfully against a compatible catalog. */
  catalog: { nodeCount: number; hash: string };
}

// -- the bundle: document plus bytes, deliberately separate -----------------

export interface LessonAsset {
  mime:
    | 'image/png'
    | 'image/svg+xml'
    | 'application/json'
    | 'text/markdown'
    | 'text/html'
    | 'text/plain';
  bytes: Uint8Array;
}

export interface LessonBundle {
  lesson: Lesson;
  assets: Record<string, LessonAsset>;
}

// -- the intermediate the model actually produces ---------------------------

/**
 * What the decompose phase asks the LLM for: a grouping and prose, never
 * operations and never an order it invented. compile.ts turns this plus the
 * final graph into a Lesson, or into errors specific enough to feed back.
 */
export interface LessonPlanDraft {
  title: string;
  problemRestated: string;
  audience: string;
  estimatedMinutes: number;
  prerequisites: string[];
  goals: { id: string; text: string; steps: string[] }[];
  steps: PlanDraftStep[];
  exercise: {
    removeRefs: NodeRef[];
    brief: string;
    hints: string[];
    rationales: Record<NodeRef, string>;
  };
}

export interface PlanDraftStep {
  id: string;
  title: string;
  summary: string;
  body: string;
  /** The nodes this step introduces. Together, a partition of the graph. */
  refs: NodeRef[];
  /** Parameters deliberately deferred to this step rather than set at add. */
  setParams?: { ref: NodeRef; keys: string[] }[];
  checkpoint: 'skip' | 'validate' | 'may-fail' | 'run';
  mayFailBecause?: string;
  expectedCanvas: string;
  expectedMetrics?: MetricExpectation[];
  terms: { zh: string; en: string; gloss: string }[];
}
