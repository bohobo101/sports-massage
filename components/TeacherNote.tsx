import { useT } from '../src/i18n';
import { useId, useRef, useState, type FormEvent } from 'react';
import { ErrorMessage, SuccessMessage } from './Message';

const MAX = 2000;

/** A kitten drawn for this app (no outside artwork, so no licence to credit). Decorative: the words carry the meaning. */
function Kitten() {
  return (
    <svg className="teacher-note-kitten" aria-hidden="true" focusable="false" viewBox="0 0 32 32" width="24" height="24">
      <path d="M6 13 L7 3 L13 9 Z M26 13 L25 3 L19 9 Z" fill="currentColor" />
      <ellipse cx="16" cy="19" rx="11" ry="10" fill="currentColor" />
      <circle cx="12" cy="18" r="1.6" fill="#4B1E7A" />
      <circle cx="20" cy="18" r="1.6" fill="#4B1E7A" />
      <path d="M15 21.5 L17 21.5 L16 22.7 Z" fill="#4B1E7A" />
      <path d="M16 22.7 Q14.5 24.5 13 23.8 M16 22.7 Q17.5 24.5 19 23.8" fill="none" stroke="#4B1E7A" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M4 20 L9 21 M4 23 L9 22.5 M28 20 L23 21 M28 23 L23 22.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Teacher feedback (teacher role only). A button stays on every page. It opens a short form that
 * records the page, the lesson (if any) and the text. The app only hides it for everyone else:
 * `teacherFeedback/` is protected by `firestore.rules`, which check the `superusers/{uid}` document.
 */
export default function TeacherNote({ page, lessonId, uid, send }:
  { page: string; lessonId?: string; uid: string; send: (d: { message: string; page: string; lessonId?: string; uid: string }) => Promise<void> }) {
  const t = useT();
  const id = useId();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const button = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const summary = useRef<HTMLDivElement>(null);

  const toggle = () => {
    setOpen((o) => !o);
    setStatus('idle');
    setTimeout(() => field.current?.focus(), 0);
  };
  const close = () => { setOpen(false); button.current?.focus(); };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    const er = !message.trim() ? 'Enter your feedback'
      : message.length > MAX ? `Feedback must be ${MAX.toLocaleString('en-GB')} characters or fewer` : '';
    setError(er);
    if (er) { setTimeout(() => summary.current?.focus(), 0); return; }
    setStatus('sending');
    try {
      await send({ message: message.trim(), page, lessonId, uid });
      setStatus('sent'); setMessage('');
    } catch { setStatus('error'); }
  };

  return (
    <div className="teacher-note">
      {open && (
        <section className="teacher-note-panel" aria-labelledby={`${id}-title`} onKeyDown={(e) => { if (e.key === 'Escape') close(); }}>
          <h2 id={`${id}-title`}>{t('Teacher feedback')}</h2>
          <p className="kit-hint">{t('This goes to the top of the pile. It’s about:')} {lessonId ? t('lesson {id}', { id: lessonId }) : page}.</p>
          <form onSubmit={submit} noValidate>
            {error && (
              <div className="kit-error-summary" ref={summary} tabIndex={-1} role="alert">
                <h3>{t('There’s a problem')}</h3>
                <ul><li><a href={`#${id}-message`}>{t(error)}</a></li></ul>
              </div>
            )}
            <label htmlFor={`${id}-message`}>{t('Your note')}</label>
            {error && <p className="kit-error">{t(error)}</p>}
            <textarea id={`${id}-message`} ref={field} rows={4} value={message} maxLength={MAX + 1}
              onChange={(e) => setMessage(e.target.value)} />
            <div className="actions">
              <button type="submit" className="kit-btn kit-primary">
                {status === 'sending' ? t('Sending') : t('Send note')}
              </button>
              <button type="button" className="kit-btn" onClick={close}>{t('Close')}</button>
            </div>
            {status === 'sent' && <SuccessMessage>{t('Thank you. Your note is saved.')}</SuccessMessage>}
            {status === 'error' && <ErrorMessage>{t('Your note didn’t send. Try again.')}</ErrorMessage>}
          </form>
        </section>
      )}
      <button ref={button} type="button" className="teacher-note-toggle" aria-expanded={open} onClick={toggle}>
        <Kitten />
        {open ? t('Hide teacher feedback') : t('Teacher feedback')}
      </button>
    </div>
  );
}
