'use client';
import { tipPath, recordClick, WORDING, type TipSpot } from '../lib/kofi';

/**
 * Every Ko-fi link in every app (PLAYBOOK section 5.10). Opens the app's own `/tip/<spot>` page in a new tab, so clicks are counted.
 * `look`: "outline" (footer box), "pill" (under the first intro text) or "filled" (the card and the Support section). Web only.
 */
export default function KofiLink({ spot, look, label, cup = false, onClick }:
  { spot: TipSpot; look: 'outline' | 'pill' | 'filled'; label: string; cup?: boolean; onClick?: () => void }) {
  return (
    <a className={`kofi-link kofi-${look}`} href={tipPath(spot)} target="_blank" rel="noopener" data-placement={spot}
      onClick={() => { recordClick(); onClick?.(); }}>
      {cup && <span aria-hidden="true">☕</span>}
      <span className="kofi-label">{label}</span>
      <svg className="kofi-ext" aria-hidden="true" focusable="false" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 2h5v5M14 2L7.5 8.5M12 9.5V13a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3.5" />
      </svg>
      <span className="kofi-sr">{WORDING.newTab}</span>
    </a>
  );
}
