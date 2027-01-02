import KofiLink from './KofiLink';
import { wordingFor, type KofiLang } from '../lib/kofi';

/** Wavy edge drawn as an SVG, top and bottom of the box. */
const WAVE = 'M0 7Q24 0 49 7T98 7T147 7T196 7T245 7T294 7T343 7T390 7V14H0Z';

/**
 * The Ko-fi tip box (PLAYBOOK section 5.10). Goes ABOVE the footer card on every page, never inside it. Web only.
 * `photoSrc` is the Becks photo in the app's public folder (copy `assets/becks.jpg`).
 * `lang` is the page language ("en", "fr" or "es"): the box uses that language's wording and marks it for screen readers.
 */
export default function TipBox({ photoSrc, lang = 'en' }: { photoSrc: string; lang?: KofiLang }) {
  const WORDING = wordingFor(lang);
  return (
    <section className="kofi-box-wrap" aria-labelledby="kofi-box-heading" lang={lang}>
      <div className="kofi-box">
        <svg className="kofi-wave kofi-wave-top" viewBox="0 0 390 14" preserveAspectRatio="none" aria-hidden="true"><path d={WAVE} /></svg>
        <p className="kofi-hearts" aria-hidden="true">♥ ♥ ♥</p>
        <div className="kofi-box-body">
          <img src={photoSrc} alt="Becks" width={64} height={64} className="kofi-box-photo" loading="lazy" decoding="async" />
          <div>
            <h2 id="kofi-box-heading" className="kofi-box-heading">{WORDING.footerHeading}</h2>
            <p>{WORDING.footer}</p>
          </div>
        </div>
        <KofiLink spot="footer" look="filled" label={WORDING.footerLink} lang={lang} />
        <svg className="kofi-wave kofi-wave-bottom" viewBox="0 0 390 14" preserveAspectRatio="none" aria-hidden="true"><path d={WAVE} /></svg>
      </div>
    </section>
  );
}
