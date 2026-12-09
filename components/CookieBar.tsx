import { useState } from 'react';
import { getConsent, setConsent, type Consent } from '../lib/analytics';

/**
 * Slim cookie bar, cello wording (PLAYBOOK section 4). Fixed to the bottom, never blocks the page.
 * Accept and decline are equally prominent. The choice is announced to screen readers.
 * Reopen it from the footer with <Footer onChangeCookies={...}> by bumping `reopenKey`.
 */
export default function CookieBar({ appName, gaId, privacyHref = '/privacy', reopenKey = 0 }:
  { appName: string; gaId: string; privacyHref?: string; reopenKey?: number }) {
  const [open, setOpen] = useState(() => getConsent() === null);
  const [done, setDone] = useState<Consent | null>(null);
  const [seenKey, setSeenKey] = useState(reopenKey);
  if (reopenKey !== seenKey) { setSeenKey(reopenKey); setOpen(true); setDone(null); }

  const choose = (v: Consent) => { setConsent(v, gaId); setDone(v); setOpen(false); };

  return (
    <>
      {open && (
        <section className="kit-cookie" aria-labelledby="kit-cookie-title">
          <p id="kit-cookie-desc">
            <strong id="kit-cookie-title" className="kit-cookie-title">Help make {appName} better</strong>{' '}
            Your progress is saved either way. Can we also count which lessons get used, so we can improve the tricky ones? No adverts, ever.{' '}
            <a href={privacyHref}>Read the privacy notice</a>
          </p>
          <div className="kit-cookie-actions">
            <button type="button" className="kit-btn" aria-describedby="kit-cookie-desc" onClick={() => choose('granted')}>Yep, fine with me</button>
            <button type="button" className="kit-btn" aria-describedby="kit-cookie-desc" onClick={() => choose('denied')}>No thanks</button>
          </div>
        </section>
      )}
      <p className="kit-sr-only" role="status">
        {done === 'granted' && 'You’ve accepted analytics cookies. You can change this in the footer.'}
        {done === 'denied' && 'You’ve rejected analytics cookies. You can change this in the footer.'}
      </p>
    </>
  );
}
