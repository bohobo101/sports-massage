'use client';
import { useSyncExternalStore, type ReactNode } from 'react';
import { LANG_KEY, LANG_NAMES, LANGS, detectLang, langPath, parseLang, pathLang, type Lang } from '../lib/lang';

const listeners = new Set<() => void>();

function saved(): Lang | null {
  try {
    return parseLang(window.localStorage.getItem(LANG_KEY));
  } catch {
    return null;
  }
}

let addresses = false;

/**
 * For an app that gives each language its own address (/fr/, /es/, /de/; PLAYBOOK section 4.9). Call once before the first render.
 * The address then wins over the saved choice, and choosing a language moves to that address.
 */
export function enableLangPaths(): void {
  addresses = true;
}

const fromAddress = (): Lang | null => (addresses ? pathLang(window.location.pathname) : null);
const read = (): Lang => fromAddress() ?? saved() ?? detectLang();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

/** Saves the learner's choice and updates every screen that uses it. */
export function setLang(lang: Lang): void {
  try {
    window.localStorage.setItem(LANG_KEY, lang);
  } catch {
    /* private mode: the choice lasts for this visit only */
  }
  if (addresses) {
    const { pathname, search, hash } = window.location;
    const next = langPath(lang, pathname);
    if (next !== pathname) {
      window.location.assign(next + search + hash);
      return;
    }
  }
  listeners.forEach((l) => l());
}

/** The language for screen text: the saved choice, else the device language. */
export const useLang = (): Lang => useSyncExternalStore(subscribe, read, () => 'en' as Lang);

/** False until the learner has picked a language on this device. */
export const useLangChosen = (): boolean => useSyncExternalStore(subscribe, () => saved() !== null, () => true);

/**
 * Flags as inline SVG, one per language (a suggestion, B3x to approve). Not emoji: flag emoji show as letters on some Windows
 * machines. Decorative only: the language name beside each flag says which one it is.
 */
const FLAG_SVG: Record<Lang, ReactNode> = {
  en: (
    <>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0 0L60 30M60 0L0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0L60 30M60 0L0 30" stroke="#C8102E" strokeWidth="2" />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
    </>
  ),
  fr: (
    <>
      <rect width="20" height="30" fill="#0055A4" />
      <rect x="20" width="20" height="30" fill="#fff" />
      <rect x="40" width="20" height="30" fill="#EF4135" />
    </>
  ),
  es: (
    <>
      <rect width="60" height="30" fill="#AA151B" />
      <rect y="7.5" width="60" height="15" fill="#F1BF00" />
    </>
  ),
  de: (
    <>
      <rect width="60" height="10" fill="#000" />
      <rect y="10" width="60" height="10" fill="#DD0000" />
      <rect y="20" width="60" height="10" fill="#FFCE00" />
    </>
  ),
};

/** A small flag for one language, 24 by 15 pixels. */
export function LangFlag({ code }: { code: Lang }) {
  return (
    <svg className="lang-flag" width="24" height="15" viewBox="0 0 60 30" aria-hidden="true" focusable="false">
      {FLAG_SVG[code]}
    </svg>
  );
}

/** A globe for the "Language" menu item and the Settings heading. Decorative. */
export function GlobeIcon() {
  return (
    <svg className="lang-globe" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 3 2.6 15 0 18M12 3c-2.6 3-2.6 15 0 18" />
    </svg>
  );
}

/** Radio group to choose a language. Names are in their own language, with `lang` set so screen readers say them correctly. English is always listed. */
export function LanguageChoice({ offer = LANGS, legend, name = 'app-lang' }: { offer?: readonly Lang[]; legend: string; name?: string }) {
  const current = useLang();
  return (
    <fieldset className="lang-choice">
      <legend>
        <GlobeIcon /> {legend}
      </legend>
      {offer.map((code) => (
        <label key={code}>
          <input type="radio" name={name} value={code} checked={current === code} onChange={() => setLang(code)} />{' '}
          <LangFlag code={code} /> <span lang={code}>{LANG_NAMES[code]}</span>
        </label>
      ))}
    </fieldset>
  );
}

/**
 * First visit on a device that is not in English: asks once which language to use. Nothing shows when the learner has chosen,
 * or when the device language is English. Pass the heading in each language the app offers (suggested wording, B3x to approve).
 */
export function LanguageAsk({ headings, offer = LANGS }: { headings: Partial<Record<Lang, string>>; offer?: readonly Lang[] }) {
  const chosen = useLangChosen();
  const device = detectLang();
  if (chosen || device === 'en' || !offer.includes(device)) return null;
  const heading = headings[device] ?? headings.en ?? '';
  return (
    <section aria-labelledby="lang-ask-h" className="lang-ask">
      <h2 id="lang-ask-h" lang={device}>{heading}</h2>
      <div className="lang-ask-buttons">
        {[device, ...offer.filter((c) => c !== device)].map((code) => (
          <button key={code} type="button" lang={code} onClick={() => setLang(code)}>
            <LangFlag code={code} /> {LANG_NAMES[code]}
          </button>
        ))}
      </div>
    </section>
  );
}
