import { useT } from '../src/i18n';
import { useId, useState } from 'react';
import { explainError } from '../lib/errors';

const CONFIRM_WORD = 'delete';

/**
 * Delete account (PLAYBOOK section 8): a clear warning, type "delete" to confirm, then a fresh identity check
 * inside `onDelete` (re-authenticate with Google or the password before deleting). Required in every app with sign-in.
 */
export default function DeleteAccount({ onDelete, needsPassword, showHeading = true }:
  { onDelete: (password?: string) => Promise<void>; needsPassword: boolean; showHeading?: boolean }) {
  const t = useT();
  const id = useId();
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (!open) return <button type="button" className="kit-btn kit-danger" onClick={() => setOpen(true)}>{t('Delete my account')}</button>;

  const go = async () => {
    if (busy) return; // ignore double taps; buttons are never greyed out
    if (typed.trim().toLowerCase() !== CONFIRM_WORD) { setError(t('Type {word} to confirm', { word: CONFIRM_WORD })); return; }
    if (needsPassword && !password) { setError(t('Enter your password')); return; }
    setBusy(true); setError('');
    try { await onDelete(needsPassword ? password : undefined); } catch (e) { setError(`${t('Your account couldn’t be deleted.')} ${t(explainError(e))}`); setBusy(false); }
  };

  return (
    <section className="kit-card kit-danger-zone" aria-labelledby={showHeading ? `${id}-h` : undefined} aria-label={showHeading ? undefined : t('Delete your account')}>
      {showHeading && <h3 id={`${id}-h`}>{t('Delete your account')}</h3>}
      <p className="kit-warning"><strong>{t('This can’t be undone.')}</strong> {t('Your account and all your saved progress will be deleted from every device.')}</p>
      <div className="kit-field">
        <label htmlFor={`${id}-word`}>{t('Type')} <strong>{CONFIRM_WORD}</strong> {t('to confirm')}</label>
        <input id={`${id}-word`} autoComplete="off" autoCapitalize="off" spellCheck={false} value={typed} onChange={(e) => setTyped(e.target.value)} />
      </div>
      {needsPassword && (
        <div className="kit-field">
          <label htmlFor={`${id}-pw`}>{t('Your password')}</label>
          <input id={`${id}-pw`} type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
      )}
      {error && <p className="kit-error" role="alert">{error}</p>}
      <div className="kit-row">
        <button type="button" className="kit-btn kit-danger" onClick={go}>{busy ? t('Deleting, please wait') : t('Delete my account')}</button>
        {/* Cancel is a link-style button, not a second big button (PLAYBOOK section 17) */}
        <button type="button" className="kit-link-btn" onClick={() => { setOpen(false); setTyped(''); setPassword(''); setError(''); }}>{t('Cancel')}</button>
      </div>
    </section>
  );
}
