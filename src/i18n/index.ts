import { useLang } from '../kit-shared/components/Language';
import { tr } from '../kit-shared/lib/lang';
import { DICTS } from './text';

/** Returns t("English text") in the learner's language (kit `lang` bundle, PLAYBOOK section 4.8). */
export function useT() {
  const lang = useLang();
  return (en: string) => tr(lang, en, DICTS);
}
export { LanguageChoice, LanguageAsk } from '../kit-shared/components/Language';
export { ASK_HEADINGS } from './text';
