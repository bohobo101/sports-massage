import { useT } from '../src/i18n';
import { useState } from 'react';
import { STANDARD } from '../lib/standard';

const KEY = 'kit:savePromptDismissed';

/**
 * "Save your progress" card (PLAYBOOK section 5.15). One inline card, never a banner or pop-up, never steals focus.
 * Show it on the home and progress screens to signed-out people who have started. "Not now" hides it for the visit.
 * Wording is a suggestion until B3x approves it.
 */
export default function SavePrompt({ signInHref = '/account' }: { signInHref?: string }) {
  const t = useT();
  const w = STANDARD.savePrompt;
  const [hidden, setHidden] = useState(() => typeof window !== 'undefined' && window.sessionStorage.getItem(KEY) === '1');
  if (hidden) return null;
  return (
    <section className="kit-card kit-save" aria-labelledby="kit-save-h">
      <h2 id="kit-save-h">{t(w.heading)}</h2>
      <p>{t(w.body)}</p>
      <div className="kit-row">
        <a className="kit-btn kit-primary" href={signInHref}>{t(w.action)}</a>
        <button type="button" className="kit-link-btn" onClick={() => { window.sessionStorage.setItem(KEY, '1'); setHidden(true); }}>{t(w.dismiss)}</button>
      </div>
    </section>
  );
}
