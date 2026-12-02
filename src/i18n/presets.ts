import type { Annotation } from '../sim/annotations';
import { PRESETS as PRESETS_EN, type Preset } from '../sim/presets';
import type { Topology } from '../sim/types';
import { LOCALE, type Locale } from './locale';
import type { PresetOverlay } from './types';
import { ANNOTATIONS_PT_BR, PRESETS_PT_BR } from './pt-BR/presets';

/**
 * The examples in the page's language.
 *
 * Like the challenges, translated where the app reads them so src/sim stays
 * free of the interface. Names stay English: nearly every one is the concept
 * itself. Only the tagline, the description and the canvas notes and section
 * labels change; nodes, edges and settings are the engine's.
 */

export const PRESET_OVERLAYS: Readonly<
  Record<Locale, Readonly<Record<string, PresetOverlay>>>
> = {
  en: {},
  'pt-BR': PRESETS_PT_BR,
};

export const ANNOTATION_OVERLAYS: Readonly<
  Record<Locale, Readonly<Record<string, string>>>
> = {
  en: {},
  'pt-BR': ANNOTATIONS_PT_BR,
};

function localizeAnnotation(a: Annotation, locale: Locale): Annotation {
  const text = ANNOTATION_OVERLAYS[locale][a.id];
  if (text === undefined) return a;
  return a.kind === 'note' ? { ...a, text } : { ...a, label: text };
}

/**
 * A design with its notes and section labels translated, matched by id. A
 * note the reader wrote, or one the overlay does not know, is left alone.
 */
export function localizeAnnotations(
  topology: Topology,
  locale: Locale = LOCALE,
): Topology {
  if (!topology.annotations || locale === 'en') return topology;
  return {
    ...topology,
    annotations: topology.annotations.map((a) => localizeAnnotation(a, locale)),
  };
}

export function localizePresets(presets: readonly Preset[], locale: Locale): Preset[] {
  const overlay = PRESET_OVERLAYS[locale];
  return presets.map((p) => {
    const o = overlay[p.id];
    const topology = localizeAnnotations(p.topology, locale);
    if (!o) return topology === p.topology ? p : { ...p, topology };
    return { ...p, tagline: o.tagline, description: o.description, topology };
  });
}

export const PRESETS: Preset[] = localizePresets(PRESETS_EN, LOCALE);
