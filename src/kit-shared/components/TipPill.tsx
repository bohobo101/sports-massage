import KofiLink from './KofiLink';
import { wordingFor, type KofiLang } from '../lib/kofi';

/** The small filled tip pill under the first intro text, never in the header bar (PLAYBOOK section 5.10). Web only. `lang` picks the wording. */
export default function TipPill({ lang = 'en' }: { lang?: KofiLang }) {
  return <p className="kofi-pill-row" lang={lang}><KofiLink spot="pill" look="pill" label={wordingFor(lang).pillLink} lang={lang} /></p>;
}
