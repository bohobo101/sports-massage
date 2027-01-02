import KofiLink from './KofiLink';
import { NBSP, wordingFor, type KofiLang } from '../lib/kofi';

/**
 * Static Support section for the Account (or Settings) page (PLAYBOOK section 5.10). Always shown. Web only.
 * Signed note in Becks' own voice: the one place "me" means the developer (PLAYBOOK section 4.1).
 * `className` is the app's own card class, so the section takes that app's surface, border and band.
 */
export default function SupportSection({ photoSrc, className = '', lang = 'en' }: { photoSrc: string; className?: string; lang?: KofiLang }) {
  const WORDING = wordingFor(lang);
  return (
    <section className={`${className} kofi-card`.trim()} aria-labelledby="kofi-support-heading">
      <img className="kofi-card-photo" src={photoSrc} alt="Becks, who makes this app" width={48} height={48} loading="lazy" decoding="async" />
      <div>
        <h2 id="kofi-support-heading" className="kofi-card-heading">{WORDING.supportHeading}</h2>
        <p>{WORDING.supportNote}{NBSP}<span aria-hidden="true">❤</span></p>
      </div>
      <div className="kofi-actions"><KofiLink spot="support" look="filled" label={WORDING.cardButton} lang={lang} /></div>
    </section>
  );
}
