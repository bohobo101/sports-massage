import { useLang } from '../kit-shared/components/Language';
import { useT } from '../i18n';
import { STANDARD } from '../../lib/standard';
import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import DeleteAccount from '../../components/DeleteAccount';
import SupportSection from '../kit-shared/components/SupportSection';
import becks from '../../assets/becks.jpg';
import PasswordField from '../../components/PasswordField';
import { passwordProblem } from '../../lib/password';
import { useAuth } from '../auth';
import { explainError } from '../errors';
import { navigate } from '../router';

export default function Account() {
  const t = useT();
  const { ready, user } = useAuth();
  if (!ready) return <><h1>{t('Your account')}</h1><p role="status">{t('Checking whether you’re signed in, please wait')}</p></>;
  return user ? <SignedIn /> : <SignIn />;
}

function SignedIn() {
  const t = useT();
  const lang = useLang();
  const { user, api } = useAuth();
  return (
    <>
      <h1>{t('Your account')}</h1>
      <p>{t('You’re signed in as')} <strong>{user!.email ?? user!.name ?? t('a guest')}</strong></p>
      <p>{t('Your progress is saved to your account, so you can use it on any device.')}</p>
      <button type="button" className="kit-btn" onClick={() => void api.signOut()}>{t('Sign out')}</button>
      {user!.owner && <p><a href="/superusers">{t('Manage superusers')}</a></p>}

      <SupportSection lang={lang} photoSrc={becks} className="kit-card" />

      <h2>{t('Delete your account')}</h2>
      <p>{t('This deletes your account and everything saved to it.')}</p>
      <DeleteAccount showHeading={false} needsPassword={user!.method === 'password'}
        onDelete={async (pw) => { await api.deleteAccount(pw); navigate('/?deleted=1'); }} />
    </>
  );
}

type Mode = 'sign-in' | 'create';

function SignIn() {
  const t = useT();
  const lang = useLang();
  const { api, configured } = useAuth();
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [mode, setMode] = useState<Mode>('sign-in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<{ text: string; field?: 'email' | 'password' } | null>(null);
  const [status, setStatus] = useState<{ text: string; vars?: Record<string, string> } | null>(null);
  const [busy, setBusy] = useState(false);
  const [linkNeedsEmail, setLinkNeedsEmail] = useState(false);

  // Finish an email sign-in link if this page was opened from one.
  useEffect(() => {
    api.completeLink().then((r) => { if (r === 'needs-email') setLinkNeedsEmail(true); }).catch((e) => setError({ text: explainError(e) }));
  }, [api]);

  const focusField = (field?: 'email' | 'password') => setTimeout(() => {
    form.current?.querySelector<HTMLInputElement>(field === 'password' ? 'input[name=password]' : 'input[name=email]')?.focus();
  }, 0);

  const run = async (work: () => Promise<unknown>, waiting: string, field?: 'email' | 'password') => {
    if (busy) return; // ignore double taps; buttons are never greyed out
    setBusy(true); setError(null); setStatus({ text: waiting });
    try { await work(); setStatus(null); return true; } catch (e) {
      setStatus(null);
      const code = (e as { code?: string }).code ?? '';
      const f = code === 'auth/invalid-credential' || code.includes('password') ? 'password' : field;
      setError({ text: explainError(e), field: f });
      focusField(f);
      return false;
    } finally { setBusy(false); }
  };

  const needEmail = () => {
    if (/^\S+@\S+\.\S+$/.test(email.trim())) return false;
    setError({ text: email.trim() ? 'Enter an email address in the correct format, like name@example.com' : 'Enter your email address', field: 'email' });
    focusField('email');
    return true;
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (needEmail()) return;
    const problem = mode === 'create' ? passwordProblem(password) : password.trim() ? null : 'Enter your password';
    if (problem) { setError({ text: problem, field: 'password' }); focusField('password'); return; }
    await run(() => mode === 'create' ? api.createAccount(email.trim(), password.trim()) : api.signInPassword(email.trim(), password.trim()),
      mode === 'create' ? 'Creating your account, please wait' : 'Checking password, please wait');
  };

  const forgotten = async () => {
    if (needEmail()) return;
    if (await run(() => api.resetPassword(email.trim()), 'Sending, please wait', 'email'))
      setStatus({ text: 'If there is an account for {email}, we’ve sent it a link to set a new password', vars: { email: email.trim() } });
  };

  const sendLink = async () => {
    if (needEmail()) return;
    if (linkNeedsEmail) { await run(() => api.completeLink(email.trim()), 'Signing you in, please wait', 'email'); return; }
    if (await run(() => api.sendLink(email.trim()), 'Sending, please wait', 'email'))
      setStatus({ text: 'We’ve sent a sign-in link to {email}. Open it on this device to sign in', vars: { email: email.trim() } });
  };

  const emailError = error?.field === 'email' ? error.text : null;
  const pwError = error?.field === 'password' ? error.text : null;

  return (
    <>
      <h1>{mode === 'create' ? t('Create an account') : t('Sign in')}</h1>
      <p>{t(STANDARD.savePrompt.accountLine)}</p>
      {!configured && <p className="kit-warning">{t('Sign-in isn’t set up yet, so these buttons won’t work for now.')}</p>}
      {linkNeedsEmail && <p className="kit-warning">{t('To finish signing in, enter the email address the link was sent to, then choose ‘Email me a sign-in link’.')}</p>}
      {error && !error.field && <p className="kit-error" role="alert">{t(error.text)}</p>}

      <button type="button" className="kit-btn kit-google-btn" onClick={() => void run(() => api.signInGoogle(), 'Opening Google, please wait')}>
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M21.35 11.1H12v3.2h5.35c-.5 2.4-2.5 3.7-5.35 3.7a6 6 0 1 1 0-12c1.5 0 2.8.5 3.8 1.4l2.3-2.3A9.2 9.2 0 0 0 12 2.8a9.2 9.2 0 1 0 9.35 8.3z"/></svg>
        {t('Continue with Google')}
      </button>

      <h2>{t('Or use your email address')}</h2>
      <form ref={form} onSubmit={submit} noValidate>
        <div className="kit-field">
          <label htmlFor={`${id}-email`}>{t('Email address')}</label>
          {emailError && <p className="kit-error" id={`${id}-email-error`} role="alert">{t(emailError)}</p>}
          <input id={`${id}-email`} name="email" type="email" autoComplete={mode === 'create' ? 'email' : 'username'}
            autoCapitalize="off" autoCorrect="off" spellCheck={false} value={email} onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!emailError || undefined} aria-describedby={emailError ? `${id}-email-error` : undefined} />
        </div>
        <PasswordField value={password} onChange={setPassword} mode={mode === 'create' ? 'new' : 'current'} error={pwError && t(pwError)}
          hint={mode === 'create' ? t('At least 10 characters') : undefined} />
        {pwError && <p className="kit-sr-only" role="alert">{t(pwError)}</p>}
        <button type="submit" className="kit-btn kit-primary">{mode === 'create' ? t('Create account') : t('Sign in')}</button>
      </form>

      <p className="kit-row">
        {mode === 'sign-in' && <button type="button" className="kit-link-btn" onClick={forgotten}>{t('I’ve forgotten my password')}</button>}
        <button type="button" className="kit-link-btn" onClick={() => { setMode(mode === 'create' ? 'sign-in' : 'create'); setError(null); setStatus(null); }}>
          {mode === 'create' ? t('I already have an account') : t('I’m new here, create an account')}
        </button>
      </p>

      <details className="kit-details" open={linkNeedsEmail || undefined}>
        <summary><span className="kit-disclosure-text">{t('Sign in without a password')}</span></summary>
        <p>{t('We’ll email you a link. Open it on this device to sign in.')}</p>
        <button type="button" className="kit-btn" onClick={sendLink}>{t('Email me a sign-in link')}</button>
      </details>

      <p role="status" className="kit-status">{status && t(status.text, status.vars)}</p>
      <SupportSection lang={lang} photoSrc={becks} className="kit-card" />
    </>
  );
}
