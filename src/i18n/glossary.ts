import type { GlossaryEntry } from '../content/glossary.ts';
import type { Locale } from './locale.ts';
import type { GlossaryOverlay } from './types.ts';
import { GLOSSARY_PT_BR } from './pt-BR/glossary.ts';

/**
 * Lay a translation over the English glossary.
 *
 * Kept apart from ./content.ts, with explicit `.ts` imports and nothing from
 * the DOM, because vite.config.ts reads the glossary in Node to write the
 * static /glossary page, and that page stays English.
 *
 * Only `short`, `why` and the beginner card change. The term, aliases and
 * links are kept, so search still finds "p99" and a tooltip still names the
 * label the reader sees on screen. An entry the overlay does not cover stays
 * English rather than disappearing.
 */

export const GLOSSARY_OVERLAYS: Readonly<
  Record<Locale, Readonly<Record<string, GlossaryOverlay>>>
> = {
  en: {},
  'pt-BR': GLOSSARY_PT_BR,
};

export function localizeGlossary(
  entries: readonly GlossaryEntry[],
  locale: Locale,
): GlossaryEntry[] {
  const overlay = GLOSSARY_OVERLAYS[locale];
  return entries.map((entry) => {
    const o = overlay[entry.id];
    if (!o) return entry;
    return {
      ...entry,
      short: o.short,
      why: o.why,
      ...(entry.intro && o.intro ? { intro: { ...entry.intro, ...o.intro } } : {}),
    };
  });
}
