'use client';
import { useState } from 'react';

const HIDE_PREFIX = 'kit-notice-hidden:';

/** True when the person has chosen "Hide this message" for this notice on this device. */
export function isNoticeHidden(key: string): boolean {
  try { return localStorage.getItem(HIDE_PREFIX + key) === '1'; } catch { return false; }
}

/** Remember "Hide this message" on this device. Storage may be blocked: then it hides for this visit only. */
export function hideNotice(key: string): void {
  try { localStorage.setItem(HIDE_PREFIX + key, '1'); } catch { /* hide for this visit only */ }
}

/**
 * Shown only when the browser has blocked a permission the app needs (PLAYBOOK section 5.25).
 * Says what does not work and what still works, offers a retry, and gives site-settings steps when
 * a retry does nothing. Never relies on colour and never asks again on a timer.
 * Copy is from the Cello app and is a suggestion until B3x approves it (section 1).
 */
export default function PermissionNotice({ id, title, what, stillWorks, buttonLabel, onRetry, onHide }: {
  id: string;
  title: string;
  what: string;
  stillWorks: string;
  buttonLabel: string;
  onRetry: () => void | Promise<void>;
  onHide: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const titleId = `${id}-title`;
  const hintId = `${id}-hint`;

  async function retry() {
    if (busy) return; // busy taps are ignored, never disabled (section 5.1)
    setBusy(true);
    try { await onRetry(); } finally { setBusy(false); }
  }

  return (
    <section className="kit-permission" aria-labelledby={titleId}>
      <h2 id={titleId}>{title}</h2>
      <p>{what}</p>
      <p>{stillWorks}</p>
      <div className="kit-row">
        <button type="button" className="kit-btn kit-primary" onClick={retry} aria-describedby={hintId}>{buttonLabel}</button>
        <button type="button" className="kit-link-btn" onClick={() => { hideNotice(id); onHide(); }}>Hide this message</button>
      </div>
      <p id={hintId}>If nothing happens, your browser needs you to change the site setting yourself. Open your browser's site settings for this website, allow the permission, then reload this page.</p>
    </section>
  );
}
