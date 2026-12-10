import { kofiUrl, recordClick, WORDING } from '../lib/kofi';
import { trackEvent } from '../lib/analytics';

/**
 * Static Support section for the Account (or Settings) page (PLAYBOOK section 5.10). Always shown, web only.
 * Signed note in Becks' own voice: the one place "I" means the developer (PLAYBOOK section 4.1).
 */
export default function SupportSection({ photoSrc }: { photoSrc?: string }) {
  return (
    <section className="kit-card kit-support" aria-labelledby="kit-support-title">
      {photoSrc && <img className="kit-support-photo" src={photoSrc} alt="Becks, who makes this app" width={64} height={64} />}
      <div><h2 id="kit-support-title" className="kit-support-heading">Psst, do you like this app?</h2><p>{WORDING.supportNote}</p></div>
      <div className="kit-row">
        <a className="kit-btn kit-primary" href={kofiUrl('account')} target="_blank" rel="noopener"
          onClick={() => { recordClick(); trackEvent('kofi_click', { placement: 'account' }); }}>
          <span aria-hidden="true">☕</span> {WORDING.cardButton} <span className="kit-ext" aria-hidden="true"> ↗</span><span className="kit-sr-only">{WORDING.newTab}</span>
        </a>
      </div>
    </section>
  );
}
