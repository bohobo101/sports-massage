'use client';
import { useEffect, useState } from 'react';
import { canShowCard, countCardView, load, recordDonated, recordShown, shownThisSession, NBSP, wordingFor, type KofiLang } from '../lib/kofi';
import KofiLink from './KofiLink';

/**
 * The timed Ko-fi card (PLAYBOOK section 5.10). Inline, never a pop-up, never takes focus. Web only.
 * Render it only at a calm moment (a success screen or the home page), never mid-task,
 * in a quiz or during sign-in (pass `blocked`).
 * `className` is the app's own card class, so the card takes that app's surface, border and band.
 */
export default function SupportCard({ actionsDone, photoSrc, className = '', blocked = false, lang = 'en' }:
  { actionsDone: number; photoSrc: string; className?: string; blocked?: boolean; lang?: KofiLang }) {
  const WORDING = wordingFor(lang);
  const [show, setShow] = useState(false);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (blocked || !canShowCard(load(), actionsDone, shownThisSession())) return;
    recordShown();
    countCardView();
    setShow(true);
  }, [actionsDone, blocked]);

  if (!show) return note ? <p className="kofi-sr" role="status">{note}</p> : null;

  const hide = (donated: boolean) => {
    if (donated) recordDonated();
    setNote(donated ? WORDING.donatedNote : WORDING.dismissNote);
    setShow(false);
  };

  return (
    <section className={`${className} kofi-card`.trim()} aria-labelledby="kofi-card-heading" lang={lang}>
      <img className="kofi-card-photo" src={photoSrc} alt="Becks, who makes this app" width={48} height={48} loading="lazy" decoding="async" />
      <div>
        <h2 id="kofi-card-heading" className="kofi-card-heading">{WORDING.heading}</h2>
        <p>{WORDING.cardBody}{NBSP}<span aria-hidden="true">❤</span></p>
      </div>
      <div className="kofi-actions">
        <KofiLink spot="card" look="filled" label={WORDING.cardButton} onClick={() => setShow(false)} lang={lang} />
        <button type="button" className="kofi-text-btn" onClick={() => hide(false)}><span aria-hidden="true">😔</span> <span className="kofi-label">{WORDING.dismiss}</span></button>
        <button type="button" className="kofi-text-btn" onClick={() => hide(true)}><span aria-hidden="true">😇</span> <span className="kofi-label">{WORDING.donated}</span></button>
      </div>
    </section>
  );
}
