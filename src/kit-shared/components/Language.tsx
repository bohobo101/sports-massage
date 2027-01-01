'use client';
import { useSyncExternalStore } from 'react';
import { LANG_KEY, LANG_NAMES, LANGS, detectLang, parseLang, type Lang } from '../lib/lang';

const listeners = new Set<() => void>();

function saved(): Lang | null {
  try {
    return parseLang(window.localStorage.getItem(LANG_KEY));
  } catch {
    return null;
  }
}

const read = (): Lang => saved() ?? detectLang();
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
  listeners.forEach((l) => l());
}

/** The language for screen text: the saved choice, else the device language. */
export const useLang = (): Lang => useSyncExternalStore(subscribe, read, () => 'en' as Lang);

/** False until the learner has picked a language on this device. */
export const useLangChosen = (): boolean => useSyncExternalStore(subscribe, () => saved() !== null, () => true);

/** Radio group to choose a language. Names are in their own language, with `lang` set so screen readers say them correctly. */
export function LanguageChoice({ offer = LANGS, legend, name = 'app-lang' }: { offer?: readonly Lang[]; legend: string; name?: string }) {
  const current = useLang();
  return (
    <fieldset className="lang-choice">
      <legend>{legend}</legend>
      {offer.map((code) => (
        <label key={code}>
          <input type="radio" name={name} value={code} checked={current === code} onChange={() => setLang(code)} />{' '}
          <span lang={code}>{LANG_NAMES[code]}</span>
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
          <button key={code} type="button" lang={code} onClick={() => setLang(code)}>{LANG_NAMES[code]}</button>
        ))}
      </div>
    </section>
  );
}
