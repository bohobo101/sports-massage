import { useT } from '../src/i18n';
import { useId, useRef, useState, type FormEvent } from 'react';
import { trackEvent } from '../lib/analytics';
import { STANDARD } from '../lib/standard';
import { MAX_IMAGES, compressImage } from '../lib/feedbackImages';
import { ErrorMessage, SuccessMessage } from './Message';

export type FeedbackKind = 'fix' | 'nice';
export interface FeedbackData { message: string; kind: FeedbackKind; uid: string; images?: string[] }

const MAX = 2000;
const KINDS: { id: FeedbackKind; label: string; hint: string }[] = [
  { id: 'fix', label: 'Something to fix', hint: 'What happened, and what did you expect?' },
  { id: 'nice', label: 'Something nice', hint: 'What did you enjoy?' },
];

/**
 * Feedback form (PLAYBOOK section 6). Sign-in required, to stop bot spam.
 * Without `uid` it shows the intro, a Sign in link and, if given, an email link for people who would rather not sign in. `send` writes to Firestore `feedback/`
 * (templates/firestore.rules checks the uid matches the signed-in person).
 */
export default function FeedbackForm({ send, uid, signInHref = '/account', contactEmail }:
  { send: (d: FeedbackData) => Promise<void>; uid?: string | null; signInHref?: string; contactEmail?: string }) {
  const t = useT();
  const id = useId();
  const [kind, setKind] = useState<FeedbackKind>('fix');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [imgNote, setImgNote] = useState('');
  const file = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const summary = useRef<HTMLDivElement>(null);
  const current = KINDS.find((k) => k.id === kind)!;

  const intro = (
    <>
      <p>{t('This app is built and maintained by one little human bean. If you spot a bug, tell us all about it and we will try to squish it.')}</p>
      <p>{t('And if you have something nice to say, we love a compliment too.')}</p>
    </>
  );

  if (!uid) return (
    <div className="kit-feedback">
      {intro}
      <p>{t(STANDARD.feedbackGuest)}</p>
      <a className="kit-btn kit-primary" href={signInHref}>{t('Sign in')}</a>
      {contactEmail && <p>{t('Rather not sign in? Email Becks at')} <a href={`mailto:${contactEmail}`}>{contactEmail}</a></p>}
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
      await send({ message: message.trim(), kind, uid, images });
      trackEvent('feedback_sent', { kind });
      setStatus('sent'); setMessage(''); setImages([]);
    } catch { setStatus('error'); }
  };

  const addFiles = async (list: FileList | null) => {
    if (!list || list.length === 0) return;
    setImgNote('');
    const room = MAX_IMAGES - images.length;
    if (room <= 0) { setImgNote(t('You can add up to {n} screenshots', { n: MAX_IMAGES })); return; }
    const picked = Array.from(list);
    if (picked.some((f) => !f.type.startsWith('image/'))) { setImgNote(t('Only screenshots and photos can be added. For a screen recording, please describe what happened')); return; }
    try {
      const next = await Promise.all(picked.slice(0, room).map(compressImage));
      setImages((cur) => [...cur, ...next]);
      if (picked.length > room) setImgNote(t('Only {room} added. The limit is {n} screenshots', { room, n: MAX_IMAGES }));
    } catch { setImgNote(t('That image couldn’t be read. Please try another')); }
    finally { if (file.current) file.current.value = ''; }
  };

  return (
    <form className="kit-feedback" onSubmit={submit} noValidate>
      {intro}
      {error && (
        <div className="kit-error-summary" ref={summary} tabIndex={-1} role="alert">
          <h2>{t('There’s a problem')}</h2>
          <ul><li><a href={`#${id}-message`}>{t(error)}</a></li></ul>
        </div>
      )}
      <fieldset>
        <legend>{t('What would you like to tell us?')}</legend>
        {KINDS.map((k) => (
          <label key={k.id} className="kit-radio">
            <input type="radio" name={`${id}-kind`} value={k.id} checked={kind === k.id} onChange={() => setKind(k.id)} /> {t(k.label)}
          </label>
        ))}
      </fieldset>
      <div className="kit-field">
        <label htmlFor={`${id}-message`}>{t('Your message')}</label>
        <p className="kit-hint" id={`${id}-hint`}>{t(current.hint)}</p>
        {error && <p className="kit-error" id={`${id}-message-error`}>{t(error)}</p>}
        <textarea id={`${id}-message`} rows={5} value={message} onChange={(e) => setMessage(e.target.value)}
          aria-describedby={`${id}-hint${error ? ` ${id}-message-error` : ''}`} aria-invalid={!!error || undefined} />
      </div>
      <div className="kit-field">
        <p className="kit-label" id={`${id}-shots`}>{t('Screenshots (optional)')}</p>
        <p className="kit-hint">{t('Up to {n}. We can’t take screen recordings yet, so a screenshot and a few words work best.', { n: MAX_IMAGES })}</p>
        <input ref={file} type="file" accept="image/*" multiple className="kit-sr-only kit-file" id={`${id}-file`} onChange={(e) => void addFiles(e.target.files)} />
        <label htmlFor={`${id}-file`} className="kit-btn kit-grey">{t('Add a screenshot')}</label>
        {imgNote && <p role="status">{imgNote}</p>}
        {images.length > 0 && (
          <ul className="kit-shots">
            {images.map((src, i) => (
              <li key={i}>
                <img src={src} alt={t('Screenshot {n}', { n: i + 1 })} />
                <button type="button" className="kit-btn kit-grey" onClick={() => setImages((cur) => cur.filter((_, j) => j !== i))}>{t('Remove screenshot {n}', { n: i + 1 })}</button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <button type="submit" className="kit-btn kit-primary">{t('Send')}</button>
      {status === 'sending' && <p role="status">{t('Sending, please wait')}</p>}
      {status === 'sent' && <SuccessMessage>{t('Thank you. Your message has been sent.')}</SuccessMessage>}
      {status === 'error' && <ErrorMessage>{t('Your message couldn’t be sent. Check your connection and try again.')}</ErrorMessage>}
    </form>
  );
}
