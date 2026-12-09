import { useEffect, useState, type ReactNode } from 'react';
import { canShowCard, kofiUrl, load, recordClick, recordDonated, recordShown, shownThisSession, WORDING } from '../lib/kofi';
import { trackEvent } from '../lib/analytics';

/**
 * The timed Ko-fi card (PLAYBOOK section 5). Inline, never a pop-up, never takes focus.
 * Render it only at an achievement moment (after a lesson, on the home page), never mid-task,
 * in a quiz, during sign-in, or while the cookie bar is open (pass `blocked`).
 */
export default function SupportCard({ actionsDone, placement, photoSrc, blocked = false, children }:
  { actionsDone: number; placement: string; photoSrc?: string; blocked?: boolean; children?: ReactNode }) {
  const [show, setShow] = useState(false);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (blocked || !canShowCard(load(), actionsDone, shownThisSession())) return;
    recordShown();
    trackEvent('donate_prompt_view', { placement });
    setShow(true);
  }, [actionsDone, blocked, placement]);

  if (!show) return note ? <p className="kit-sr-only" role="status">{note}</p> : null;

  const hide = (donated: boolean) => {
    if (donated) recordDonated();
    trackEvent(donated ? 'donate_prompt_donated' : 'donate_prompt_dismiss', { placement });
    setNote(donated ? 'Thank you. You won’t see this message again.' : 'Message hidden.');
    setShow(false);
  };

  return (
    <section className="kit-card kit-support" aria-label="Support the app">
      {photoSrc && <img className="kit-support-photo" src={photoSrc} alt="Becks, who makes this app" width={64} height={64} />}
      <div>{children ?? <p>If you like this web app, treat Becks to a cup of tea.</p>}</div>
      <div className="kit-row">
        <a className="kit-btn kit-primary" href={kofiUrl(placement)} target="_blank" rel="noopener"
          onClick={() => { recordClick(); trackEvent('kofi_click', { placement }); setShow(false); }}>
          <span aria-hidden="true">☕</span> {WORDING.cardButton}<span className="kit-ext" aria-hidden="true"> ↗</span><span className="kit-sr-only">{WORDING.newTab}</span>
        </a>
        <button type="button" className="kit-btn" onClick={() => hide(false)}><span aria-hidden="true">😔</span> {WORDING.dismiss}</button>
        <button type="button" className="kit-btn kit-quiet" onClick={() => hide(true)}>{WORDING.donated}</button>
      </div>
      <p className="kit-support-feedback">Is there something you’d like to see in the app? Let us know in the <a href="/feedback">feedback form</a>. We read every message.</p>
    </section>
  );
}
