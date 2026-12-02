import type { Challenge } from '../sim/challenge';
import { INCIDENTS as INCIDENTS_EN, type Incident } from '../sim/incidents';
import { LOCALE, type Locale } from './locale';
import type { IncidentOverlay } from './types';
import { INCIDENTS_PT_BR } from './pt-BR/incidents';

export { captionAt } from '../sim/incidents';

/**
 * The real outages in the page's language: the story, the captions and the
 * brief. The source title stays as published, since it names the article the
 * link opens, and the scene, timings and goals are the engine's. An incident
 * whose story, captions or hints changed shape upstream stays English.
 */

export const INCIDENT_OVERLAYS: Readonly<
  Record<Locale, Readonly<Record<string, IncidentOverlay>>>
> = {
  en: {},
  'pt-BR': INCIDENTS_PT_BR,
};

export function localizeIncidents(
  incidents: readonly Incident[],
  locale: Locale,
): Incident[] {
  const overlay = INCIDENT_OVERLAYS[locale];
  return incidents.map((i) => {
    const o = overlay[i.id];
    if (
      !o ||
      o.story.length !== i.story.length ||
      o.captions.length !== i.captions.length ||
      o.brief.hints.length !== i.brief.hints.length
    )
      return i;
    const brief: Challenge = {
      ...i.brief,
      name: o.brief.name,
      brief: o.brief.brief,
      hints: [...o.brief.hints],
      lesson: o.brief.lesson,
    };
    return {
      ...i,
      name: o.name,
      date: o.date,
      tagline: o.tagline,
      story: [...o.story],
      simNote: o.simNote,
      captions: i.captions.map((c, k) => ({ ...c, text: o.captions[k]! })),
      brief,
    };
  });
}

export const INCIDENTS: readonly Incident[] = localizeIncidents(INCIDENTS_EN, LOCALE);

export const INCIDENT_BRIEFS: readonly Challenge[] = INCIDENTS.map((i) => i.brief);

export function incidentById(id: string): Incident | undefined {
  return INCIDENTS.find((i) => i.id === id);
}
