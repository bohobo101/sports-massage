import { useId, useState } from 'react';

const CONFIRM_WORD = 'delete';

/**
 * Delete account (PLAYBOOK section 8): a clear warning, type "delete" to confirm, then a fresh identity check
 * inside `onDelete` (re-authenticate with Google or the password before deleting). Required in every app with sign-in.
 */
export default function DeleteAccount({ onDelete, needsPassword }:
  { onDelete: (password?: string) => Promise<void>; needsPassword: boolean }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (!open) return <button type="button" className="kit-btn kit-danger" onClick={() => setOpen(true)}>Delete my account</button>;

  const go = async () => {
    if (busy) return; // ignore double taps; buttons are never greyed out
    if (typed.trim().toLowerCase() !== CONFIRM_WORD) { setError(`Type ${CONFIRM_WORD} to confirm`); return; }
    if (needsPassword && !password) { setError('Enter your password'); return; }
    setBusy(true); setError('');
    try { await onDelete(needsPassword ? password : undefined); } catch { setError('Your account could not be deleted. Sign in again, then try once more.'); setBusy(false); }
  };

  return (
    <section className="kit-card kit-danger-zone" aria-labelledby={`${id}-h`}>
      <h3 id={`${id}-h`}>Delete your account</h3>
      <p className="kit-warning"><strong>This cannot be undone.</strong> Your account and all your saved progress will be deleted from every device.</p>
      <div className="kit-field">
        <label htmlFor={`${id}-word`}>Type <strong>{CONFIRM_WORD}</strong> to confirm</label>
        <input id={`${id}-word`} autoComplete="off" autoCapitalize="off" spellCheck={false} value={typed} onChange={(e) => setTyped(e.target.value)} />
      </div>
      {needsPassword && (
        <div className="kit-field">
          <label htmlFor={`${id}-pw`}>Your password</label>
          <input id={`${id}-pw`} type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
      )}
      {error && <p className="kit-error" role="alert">{error}</p>}
      <div className="kit-row">
        <button type="button" className="kit-btn kit-danger" onClick={go}>{busy ? 'Deleting, please wait' : 'Delete my account'}</button>
        <button type="button" className="kit-btn" onClick={() => { setOpen(false); setTyped(''); setPassword(''); }}>Cancel</button>
      </div>
    </section>
  );
}
