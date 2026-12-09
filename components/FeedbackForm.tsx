import { useId, useRef, useState, type FormEvent } from 'react';
import { trackEvent } from '../lib/analytics';
import { ErrorMessage, SuccessMessage } from './Message';

export type FeedbackKind = 'fix' | 'nice';
export interface FeedbackData { message: string; kind: FeedbackKind; uid: string }

const MAX = 2000;
const KINDS: { id: FeedbackKind; label: string; hint: string }[] = [
  { id: 'fix', label: 'Something to fix', hint: 'What happened, and what did you expect?' },
  { id: 'nice', label: 'Something nice', hint: 'What did you enjoy?' },
];

/**
 * Feedback form (PLAYBOOK section 6). Sign-in required, to stop bot spam.
 * Without `uid` it shows the intro and a Sign in link. `send` writes to Firestore `feedback/`
 * (templates/firestore.rules checks the uid matches the signed-in person).
 */
export default function FeedbackForm({ send, uid, signInHref = '/account' }:
  { send: (d: FeedbackData) => Promise<void>; uid?: string | null; signInHref?: string }) {
  const id = useId();
  const [kind, setKind] = useState<FeedbackKind>('fix');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const summary = useRef<HTMLDivElement>(null);
  const current = KINDS.find((k) => k.id === kind)!;

  const intro = (
    <>
      <p>This app is built and maintained by one little human bean. If you spot a bug, tell us all about it and we will try to squish it.</p>
      <p>And if you have something nice to say, we love a compliment too.</p>
    </>
  );

  if (!uid) return (
    <div className="kit-feedback">
      {intro}
      <p>Please sign in to send a message, so Becks knows who to thank or reply to.</p>
      <a className="kit-btn kit-primary" href={signInHref}>Sign in</a>
    </div>
  );

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return; // ignore double taps; buttons are never greyed out
    const er = !message.trim() ? 'Enter your feedback'
      : message.length > MAX ? `Feedback must be ${MAX.toLocaleString('en-GB')} characters or fewer` : '';
    setError(er);
    if (er) { setTimeout(() => summary.current?.focus(), 0); return; }
    setStatus('sending');
    try {
      await send({ message: message.trim(), kind, uid });
      trackEvent('feedback_sent', { kind });
      setStatus('sent'); setMessage('');
    } catch { setStatus('error'); }
  };

  return (
    <form className="kit-feedback" onSubmit={submit} noValidate>
      {intro}
      {error && (
        <div className="kit-error-summary" ref={summary} tabIndex={-1} role="alert">
          <h2>There is a problem</h2>
          <ul><li><a href={`#${id}-message`}>{error}</a></li></ul>
        </div>
      )}
      <fieldset>
        <legend>What would you like to tell us?</legend>
        {KINDS.map((k) => (
          <label key={k.id} className="kit-radio">
            <input type="radio" name={`${id}-kind`} value={k.id} checked={kind === k.id} onChange={() => setKind(k.id)} /> {k.label}
          </label>
        ))}
      </fieldset>
      <div className="kit-field">
        <label htmlFor={`${id}-message`}>Your message</label>
        <p className="kit-hint" id={`${id}-hint`}>{current.hint}</p>
        {error && <p className="kit-error" id={`${id}-message-error`}>{error}</p>}
        <textarea id={`${id}-message`} rows={5} value={message} onChange={(e) => setMessage(e.target.value)}
          aria-describedby={`${id}-hint${error ? ` ${id}-message-error` : ''}`} aria-invalid={!!error || undefined} />
      </div>
      <button type="submit" className="kit-btn kit-primary">Send</button>
      {status === 'sending' && <p role="status">Sending, please wait</p>}
      {status === 'sent' && <SuccessMessage>Thank you. Your message has been sent.</SuccessMessage>}
      {status === 'error' && <ErrorMessage>Your message could not be sent. Check your connection and try again.</ErrorMessage>}
    </form>
  );
}
