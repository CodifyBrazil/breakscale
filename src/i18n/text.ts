import { LOCALE, type Locale } from './locale';
import { UI_PT_BR } from './pt-BR/ui';

/**
 * Interface strings, without React, so modules the MCP server and the web
 * workers also load (breakCopy, the timeline) can translate too. `t.ts`
 * re-exports all of this and adds `tn` for sentences with markup.
 *
 * The key is the English text itself, so a component still reads as English
 * where it is written and an untranslated string simply shows in English.
 * Placeholders are `{name}`, filled from `vars`.
 *
 * Only explanations are translated. Technical terms (p99, cache, load
 * balancer, Slots per instance and the other labels the inspector shows) stay
 * as they are on screen, so a step that says "raise Slots per instance" still
 * names the field the reader can see.
 */

export const DICTIONARIES: Record<Locale, Readonly<Record<string, string>>> = {
  en: {},
  'pt-BR': UI_PT_BR,
};

export const PLACEHOLDER = /\{(\w+)\}/g;

/** Translate for an explicit locale. `t` is this for the page's own locale. */
export function translate(
  locale: Locale,
  text: string,
  vars?: Readonly<Record<string, string | number>>,
): string {
  const template = DICTIONARIES[locale][text] ?? text;
  if (!vars) return template;
  return template.replace(PLACEHOLDER, (whole, name: string) =>
    name in vars ? String(vars[name]) : whole,
  );
}

export function t(
  text: string,
  vars?: Readonly<Record<string, string | number>>,
): string {
  return translate(LOCALE, text, vars);
}

/** Whole-number formatting in the page's locale: 1,000 or 1.000. */
export function formatInt(n: number): string {
  return n.toLocaleString(LOCALE === 'pt-BR' ? 'pt-BR' : 'en-US');
}
