/**
 * Language choice for screen text (PLAYBOOK section 4.8). Pure rules, no React: see components/Language.tsx for the hooks and controls.
 * English is the source text. A missing translation shows English, so a gap never breaks a screen.
 * Each app keeps its own dictionaries and passes them in; nothing here is app copy.
 */
export const LANGS = ['en', 'fr', 'es', 'de'] as const;
export type Lang = (typeof LANGS)[number];

/** Each language's name in that language (playbook 4.7). */
export const LANG_NAMES: Record<Lang, string> = { en: 'English', fr: 'Français', es: 'Español', de: 'Deutsch' };

/** The key in localStorage for the saved choice. Each app has its own origin, so one key is enough. */
export const LANG_KEY = 'app:lang';

export type Dictionaries = Partial<Record<Exclude<Lang, 'en'>, Record<string, string>>>;

export const parseLang = (value: unknown): Lang | null =>
  typeof value === 'string' && (LANGS as readonly string[]).includes(value) ? (value as Lang) : null;

const PREFIXED = LANGS.filter((l) => l !== 'en');

/** The language an address is written in: "/fr/..." is French. Null for an address with no language, which is English or the learner's choice. */
export function pathLang(pathname: string): Lang | null {
  return PREFIXED.find((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)) ?? null;
}

/** The same page in another language: English has no prefix, so ("es", "/fr/pieces/") is "/es/pieces/" and ("en", ...) is "/pieces/". */
export function langPath(lang: Lang, pathname: string): string {
  const current = pathLang(pathname);
  const rest = current ? pathname.slice(current.length + 1) || '/' : pathname;
  return lang === 'en' ? rest : `/${lang}${rest}`;
}

/** The device language, when the kit supports it; English otherwise. */
export function detectLang(language: string = typeof navigator !== 'undefined' ? navigator.language || '' : ''): Lang {
  const code = language.toLowerCase().slice(0, 2);
  return parseLang(code) ?? 'en';
}

/** The screen text for a learner. `dictionaries` holds only the languages the app translates. */
export function tr(lang: Lang, english: string, dictionaries: Dictionaries = {}): string {
  if (lang === 'en') return english;
  return dictionaries[lang]?.[english] ?? english;
}

/** Picks the singular or plural line for a count. Each app writes both lines in full (no placeholders). */
export function trCount(lang: Lang, n: number, forms: { one: string; other: string }, dictionaries: Dictionaries = {}): string {
  const form = n === 1 ? forms.one : forms.other;
  return tr(lang, form, dictionaries);
}
