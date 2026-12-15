import { useEffect, useState, type ReactNode } from 'react';
import { canShowCard, tipPath, load, recordClick, recordDonated, recordShown, shownThisSession, WORDING } from '../lib/kofi';
import { trackEvent } from '../lib/analytics';

/**
 * The timed Ko-fi card (PLAYBOOK section 5.10). Inline, never a pop-up, never takes focus.
 * Render it only at a calm moment (the home page or a success screen), never mid-task,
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
    <section className="kit-card kit-support" aria-label={WORDING.heading}>
      {photoSrc && <img className="kit-support-photo" src={photoSrc} alt="Becks, who makes this app" width={48} height={48} />}
      <div><h2 className="kit-support-heading">{WORDING.heading}</h2>{children ?? <p>{WORDING.cardBody}</p>}</div>
      <div className="kit-row">
        <a className="kit-btn kit-primary" href={tipPath('card')} target="_blank" rel="noopener"
          onClick={() => { recordClick(); trackEvent('kofi_click', { placement }); setShow(false); }}>
          <span aria-hidden="true">☕</span> {WORDING.cardButton}<span className="kit-ext" aria-hidden="true"> ↗</span><span className="kit-sr-only">{WORDING.newTab}</span>
        </a>
        <button type="button" className="kit-link-btn" onClick={() => hide(false)}><span aria-hidden="true">😔</span> {WORDING.dismiss}</button>
        <button type="button" className="kit-link-btn" onClick={() => hide(true)}><span aria-hidden="true">😇</span> {WORDING.donated}</button>
      </div>
    </section>
  );
}
