/**
 * Which language the interface speaks.
 *
 * The locale is read once, at boot, and never changes while the page is open.
 * Changing it writes the choice and reloads. That is a deliberate trade: the
 * content modules (glossary, learning path, example tasks) are plain constants
 * that dozens of components import directly, and resolving them once at load
 * keeps every one of those imports untouched, rather than threading a locale
 * through a context that would re-render the canvas ten times a second.
 *
 * Precedence: a `?lang=` parameter, then the stored choice, then the browser's
 * own languages. Anything unrecognised falls back to English, which is also
 * what every test sees, since jsdom reports `en-US`.
 */

export type Locale = 'en' | 'pt-BR';

export const LOCALES: readonly { value: Locale; label: string }[] = [
  { value: 'en', label: 'English' },
  { value: 'pt-BR', label: 'Português' },
];

export const LOCALE_KEY = 'breakscale.locale.v1';

/** Map a language tag to a supported locale, or null when it is not one. */
export function parseLocale(tag: string | null | undefined): Locale | null {
  if (!tag) return null;
  const s = tag.trim().toLowerCase().replace('_', '-');
  if (s === 'en' || s.startsWith('en-')) return 'en';
  if (s === 'pt' || s.startsWith('pt-')) return 'pt-BR';
  return null;
}

/** The pure part of the choice, so it can be tested without a window. */
export function detectLocale(
  search: string,
  stored: string | null,
  languages: readonly string[],
): Locale {
  const param = parseLocale(new URLSearchParams(search).get('lang'));
  if (param) return param;
  const saved = parseLocale(stored);
  if (saved) return saved;
  for (const lang of languages) {
    const found = parseLocale(lang);
    if (found) return found;
  }
  return 'en';
}

/**
 * The little of `window` this module reads. Declared here rather than taken
 * from the DOM library, because vite.config.ts imports the glossary, and so
 * this file, in Node, where there is no window and no DOM types.
 */
interface BrowserLike {
  location: { search: string; href: string; replace(url: string): void };
  navigator: { language: string; languages?: readonly string[] };
  localStorage?: {
    getItem(key: string): string | null;
    setItem(key: string, value: string): void;
  };
}

function browser(): BrowserLike | undefined {
  return (globalThis as { window?: BrowserLike }).window;
}

function readLocale(): Locale {
  try {
    const w = browser();
    if (!w) return 'en';
    const nav = w.navigator;
    const languages = nav.languages?.length ? nav.languages : [nav.language];
    return detectLocale(
      w.location.search,
      w.localStorage?.getItem(LOCALE_KEY) ?? null,
      languages,
    );
  } catch {
    return 'en';
  }
}

/** The locale this page load runs in. */
export const LOCALE: Locale = readLocale();

/** Store a new locale and reload, carrying it in `?lang=` as well. */
export function setLocale(locale: Locale): void {
  const w = browser();
  if (!w || locale === LOCALE) return;
  try {
    w.localStorage?.setItem(LOCALE_KEY, locale);
  } catch {
    // Blocked storage: the URL below still carries the choice for this visit.
  }
  const url = new URL(w.location.href);
  url.searchParams.set('lang', locale);
  w.location.replace(url.toString());
}
