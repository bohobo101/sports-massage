import { kofiUrl, recordClick } from '../lib/kofi';
import { trackEvent } from '../lib/analytics';

/** Small Ko-fi link in the header, top right. In the flow, never over content. Short wording on phones, full line on wide screens. Web only. */
export default function HeaderTip({ web = true }: { web?: boolean }) {
  if (!web) return null;
  return (
    <a className="kit-header-tip" href={kofiUrl('header')} target="_blank" rel="noopener" data-placement="header"
      onClick={() => { recordClick(); trackEvent('kofi_click', { placement: 'header' }); }}>
      <span aria-hidden="true">☕</span>
      <span className="kit-header-tip-full">Free with no ads, in this economy!? </span>
      <span>Treat Becks to a cup of tea</span>
      <span aria-hidden="true">↗</span><span className="kit-sr-only"> (opens Ko-fi in a new tab)</span>
    </a>
  );
}
