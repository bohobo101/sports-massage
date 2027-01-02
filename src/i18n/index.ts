import { useLang } from '../kit-shared/components/Language';
import { tr } from '../kit-shared/lib/lang';
import { DICTS as SCREEN } from './text';
import { MODULE_TITLES } from './modules';

const DICTS = { fr: { ...SCREEN.fr, ...MODULE_TITLES.fr }, es: { ...SCREEN.es, ...MODULE_TITLES.es }, de: { ...SCREEN.de, ...MODULE_TITLES.de } };

/** Fills {name} placeholders, e.g. t('{n} waiting', { n: 2 }). */
function fill(text: string, vars?: Record<string, string | number>): string {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (m, key: string) => (key in vars ? String(vars[key]) : m));
}

/** Fills {name} placeholders, e.g. t('{n} waiting', { n: 2 }). */
function fill(text: string, vars?: Record<string, string | number>): string {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (m, key: string) => (key in vars ? String(vars[key]) : m));
}

/** Returns t("English text") in the learner's language (kit `lang` bundle, PLAYBOOK section 4.8). */
export function useT() {
  const lang = useLang();
  return (en: string, vars?: Record<string, string | number>) => {
    // Error messages end with their code in brackets: translate the words and keep the code.
    const code = en.match(/^(.*) (\((?:auth|app)\/[\w-]+\)|\((?:permission-denied|unavailable)\))$/);
    return code ? `${tr(lang, code[1], DICTS)} ${code[2]}` : fill(tr(lang, en, DICTS), vars);
  };
}
export { LanguageChoice, LanguageAsk } from '../kit-shared/components/Language';
export { ASK_HEADINGS } from './text';
