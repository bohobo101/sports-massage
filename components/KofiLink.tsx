import { tipPath, recordClick, WORDING, type TipSpot } from '../lib/kofi';
import { trackEvent } from '../lib/analytics';

/** Persistent passive Ko-fi link for the footer and account settings. Always shown. Web only. */
export default function KofiLink({ placement, label = WORDING.footerLink, icon = true }: { placement: TipSpot; label?: string; icon?: boolean }) {
  return (
    <a className="kit-kofi" href={tipPath(placement)} target="_blank" rel="noopener" data-placement={placement}
      onClick={() => { recordClick(); trackEvent('kofi_click', { placement }); }}>
      {icon && <><span aria-hidden="true">☕</span> </>}<span className="kit-kofi-label">{label}</span><span className="kit-ext" aria-hidden="true"> ↗</span><span className="kit-sr-only">{WORDING.newTab}</span>
    </a>
  );
}
