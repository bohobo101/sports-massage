import { useId, useState } from 'react';

/**
 * Password field (PLAYBOOK section 13). Shown by default with a 'Hide password' toggle.
 * Use inside a real <form> with an email or username field so password managers can save it.
 * `mode="new"` for sign-up and reset, `"current"` for sign-in.
 */
export default function PasswordField({ value, onChange, mode = 'current', error, hint }:
  { value: string; onChange: (v: string) => void; mode?: 'current' | 'new'; error?: string | null; hint?: string }) {
  const id = useId();
  const [hidden, setHidden] = useState(false);
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  return (
    <div className="kit-field">
      <label htmlFor={`${id}-pw`}>Password</label>
      {hint && <p className="kit-hint" id={`${id}-hint`}>{hint}</p>}
      {error && <p className="kit-error" id={`${id}-error`}>{error}</p>}
      <input id={`${id}-pw`} name="password" type={hidden ? 'password' : 'text'}
        autoComplete={mode === 'new' ? 'new-password' : 'current-password'}
        autoCapitalize="off" autoCorrect="off" spellCheck={false}
        value={value} onChange={(e) => onChange(e.target.value)}
        aria-describedby={describedBy} aria-invalid={!!error || undefined} required />
      <label className="kit-show-pw">
        <input type="checkbox" checked={hidden} onChange={(e) => setHidden(e.target.checked)} /> Hide password
      </label>
    </div>
  );
}
