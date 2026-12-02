import type { Challenge } from '../sim/challenge';
import { CHALLENGES as CHALLENGES_EN } from '../sim/challenges';
import { INCIDENT_BRIEFS } from './incidents';
import { LOCALE, type Locale } from './locale';
import type { ChallengeOverlay } from './types';
import { CHALLENGES_PT_BR } from './pt-BR/challenges';

/**
 * The challenges in the page's language.
 *
 * src/sim stays free of anything the interface needs, so the briefs are
 * translated here, where the app reads them, rather than in the engine. Only
 * the words change: goals, load, faults, budget and ids are the engine's, and
 * the check judges exactly what it judged before. A brief the overlay does not
 * cover, or whose hints changed upstream, stays English.
 */

export const CHALLENGE_OVERLAYS: Readonly<
  Record<Locale, Readonly<Record<string, ChallengeOverlay>>>
> = {
  en: {},
  'pt-BR': CHALLENGES_PT_BR,
};

export function localizeChallenges(
  challenges: readonly Challenge[],
  locale: Locale,
): Challenge[] {
  const overlay = CHALLENGE_OVERLAYS[locale];
  return challenges.map((c) => {
    const o = overlay[c.id];
    if (!o || o.hints.length !== c.hints.length) return c;
    return {
      ...c,
      name: o.name,
      brief: o.brief,
      hints: [...o.hints],
      lesson: o.lesson,
    };
  });
}

export const CHALLENGES: Challenge[] = localizeChallenges(CHALLENGES_EN, LOCALE);

const BY_ID: ReadonlyMap<string, Challenge> = new Map(CHALLENGES.map((c) => [c.id, c]));

/** A brief by id, the real incidents' included. */
export function challengeById(id: string): Challenge | undefined {
  return BY_ID.get(id) ?? INCIDENT_BRIEFS.find((c) => c.id === id);
}
