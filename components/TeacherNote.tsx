import { useId, useRef, useState, type FormEvent } from 'react';
import { ErrorMessage, SuccessMessage } from './Message';

const MAX = 2000;

/**
 * Teacher feedback (teacher role only). A button stays on every page. It opens a short form that
 * records the page, the lesson (if any) and the text. The app only hides it for everyone else:
 * `teacherFeedback/` is protected by `firestore.rules`, which check the `roles/{uid}` document.
 */
export default function TeacherNote({ page, lessonId, uid, send }:
  { page: string; lessonId?: string; uid: string; send: (d: { message: string; page: string; lessonId?: string; uid: string }) => Promise<void> }) {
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
          <h2 id={`${id}-title`}>Teacher feedback</h2>
          <p className="kit-hint">This goes to the top of the pile. It is about: {lessonId ? `lesson ${lessonId}` : page}.</p>
          <form onSubmit={submit} noValidate>
            {error && (
              <div className="kit-error-summary" ref={summary} tabIndex={-1} role="alert">
                <h3>There is a problem</h3>
                <ul><li><a href={`#${id}-message`}>{error}</a></li></ul>
              </div>
            )}
            <label htmlFor={`${id}-message`}>Your note</label>
            {error && <p className="kit-error">{error}</p>}
            <textarea id={`${id}-message`} ref={field} rows={4} value={message} maxLength={MAX + 1}
              onChange={(e) => setMessage(e.target.value)} />
            <div className="actions">
              <button type="submit" className="kit-btn kit-primary" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending' : 'Send note'}
              </button>
              <button type="button" className="kit-btn" onClick={close}>Close</button>
            </div>
            {status === 'sent' && <SuccessMessage>Thank you. Your note is saved.</SuccessMessage>}
            {status === 'error' && <ErrorMessage>Your note did not send. Try again.</ErrorMessage>}
          </form>
        </section>
      )}
      <button ref={button} type="button" className="teacher-note-toggle" aria-expanded={open} onClick={toggle}>
        {open ? 'Hide teacher feedback' : 'Teacher feedback'}
      </button>
    </div>
  );
}
