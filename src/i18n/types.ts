/**
 * Shapes of a translation overlay.
 *
 * An overlay never restates structure (ids, conditions, probes, wiring): it
 * only carries the words, keyed by the id the English content already has.
 * The English modules stay the source of truth for everything else, and a
 * missing entry falls back to English rather than breaking anything.
 */

export interface KindIntroOverlay {
  what: string;
  example: string;
  useWhen: string;
}

export interface GlossaryOverlay {
  short: string;
  why: string;
  intro?: KindIntroOverlay;
}

export interface LearningPathOverlay {
  /** By track id. */
  tracks: Readonly<Record<string, { title: string; about: string }>>;
  /** By `${kind}:${id}`, the step's `learn` line. */
  steps: Readonly<Record<string, string>>;
}

export interface ExampleTaskOverlay {
  goal: string;
  learned: string;
  /** One entry per step, in order. Must match the English step count. */
  steps: readonly string[];
}

export interface ChallengeOverlay {
  name: string;
  brief: string;
  /** One per hint, in order. Must match the English hint count. */
  hints: readonly string[];
  lesson: string;
}

export interface PresetOverlay {
  tagline: string;
  description: string;
}

export interface IncidentOverlay {
  name: string;
  date: string;
  tagline: string;
  /** One per paragraph, in order. Must match the English count. */
  story: readonly string[];
  simNote: string;
  /** One per caption, in order; the times come from the English. */
  captions: readonly string[];
  brief: ChallengeOverlay;
}
