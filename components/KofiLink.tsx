import { kofiUrl, recordClick, WORDING } from '../lib/kofi';
import { trackEvent } from '../lib/analytics';

/** Persistent passive Ko-fi link for the footer and account settings. Always shown. Web only. */
export default function KofiLink({ placement, label = WORDING.footerLink }: { placement: string; label?: string }) {
  return (
    <a className="kit-kofi" href={kofiUrl(placement)} target="_blank" rel="noopener" data-placement={placement}
      onClick={() => { recordClick(); trackEvent('kofi_click', { placement }); }}>
      <span aria-hidden="true">☕</span> {label}<span className="kit-ext" aria-hidden="true"> ↗</span><span className="kit-sr-only">{WORDING.newTab}</span>
    </a>
  );
}
