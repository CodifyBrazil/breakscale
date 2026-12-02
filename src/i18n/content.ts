import type { PathTrack } from '../content/learningPath';
import type { ExampleTask } from '../learn/exampleTask';
import type { Locale } from './locale';
import type { ExampleTaskOverlay, LearningPathOverlay } from './types';
import { LEARNING_PATH_PT_BR } from './pt-BR/learningPath';
import { EXAMPLE_TASKS_PT_BR } from './pt-BR/exampleTasks';

/**
 * Lay a translation over the English content. The glossary's own overlay
 * lives in ./glossary.ts, because the build reads the glossary from Node.
 *
 * Every function here returns the English input unchanged for 'en', and for
 * any entry the overlay does not cover, so a new glossary entry or task step
 * written upstream shows in English until someone translates it rather than
 * disappearing. Only words are replaced: ids, terms, aliases, conditions and
 * everything else the engine or the tests rely on are kept as they are.
 */

export const LEARNING_PATH_OVERLAYS: Readonly<
  Record<Locale, LearningPathOverlay | null>
> = {
  en: null,
  'pt-BR': LEARNING_PATH_PT_BR,
};

export const EXAMPLE_TASK_OVERLAYS: Readonly<
  Record<Locale, Readonly<Record<string, ExampleTaskOverlay>>>
> = {
  en: {},
  'pt-BR': EXAMPLE_TASKS_PT_BR,
};

export function localizeLearningPath(
  tracks: readonly PathTrack[],
  locale: Locale,
): readonly PathTrack[] {
  const overlay = LEARNING_PATH_OVERLAYS[locale];
  if (!overlay) return tracks;
  return tracks.map((track) => {
    const t = overlay.tracks[track.id];
    return {
      ...track,
      ...(t ? { title: t.title, about: t.about } : {}),
      steps: track.steps.map((step) => {
        const learn = overlay.steps[`${step.kind}:${step.id}`];
        return learn ? { ...step, learn } : step;
      }),
    };
  });
}

export function localizeExampleTasks(
  tasks: readonly ExampleTask[],
  locale: Locale,
): readonly ExampleTask[] {
  const overlay = EXAMPLE_TASK_OVERLAYS[locale];
  return tasks.map((task) => {
    const o = overlay[task.presetId];
    // A task whose steps changed upstream keeps its English text until the
    // translation is brought back in line, rather than pairing words with
    // the wrong step.
    if (!o || o.steps.length !== task.steps.length) return task;
    return {
      ...task,
      goal: o.goal,
      learned: o.learned,
      steps: task.steps.map((step, i) => ({ ...step, text: o.steps[i] })),
    };
  });
}
