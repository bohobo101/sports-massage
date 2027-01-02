import { useT } from '../src/i18n';
import { useId, useState } from 'react';

/**
 * Password field (PLAYBOOK section 13). Shown by default, with a small eye button at the right of the field, labelled Show or Hide. The label stays the same and aria-pressed carries the state.
 * Use inside a real <form> with an email or username field so password managers can save it.
 * `mode="new"` for sign-up and reset, `"current"` for sign-in.
 */
export default function PasswordField({ value, onChange, mode = 'current', error, hint }:
  { value: string; onChange: (v: string) => void; mode?: 'current' | 'new'; error?: string | null; hint?: string }) {
  const t = useT();
  const id = useId();
  const [hidden, setHidden] = useState(false);
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  return (
    <div className="kit-field">
      <label htmlFor={`${id}-pw`}>{t('Password')}</label>
      {hint && <p className="kit-hint" id={`${id}-hint`}>{hint}</p>}
      {error && <p className="kit-error" id={`${id}-error`}>{error}</p>}
      <div className="kit-pw-row">
      <input id={`${id}-pw`} name="password" type={hidden ? 'password' : 'text'}
        autoComplete={mode === 'new' ? 'new-password' : 'current-password'}
        autoCapitalize="off" autoCorrect="off" spellCheck={false}
        value={value} onChange={(e) => onChange(e.target.value)}
        aria-describedby={describedBy} aria-invalid={!!error || undefined} required />
      <button type="button" className="kit-pw-toggle" aria-pressed={hidden} onClick={() => setHidden(!hidden)}>
        {hidden ? (
          <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 3l18 18" /><path d="M10.6 10.6a2 2 0 002.8 2.8" /><path d="M9.9 5.1A10.4 10.4 0 0112 5c6.5 0 10 7 10 7a17.6 17.6 0 01-3.2 4.1M6.6 6.6A17.4 17.4 0 002 12s3.5 7 10 7a10 10 0 005.4-1.6" />
          </svg>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" />
          </svg>
        )}
        <span>{hidden ? t('Show') : t('Hide')}</span>
      </button>
      </div>
    </div>
  );
}
