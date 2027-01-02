import { useT } from '../src/i18n';
import { useId, useState } from 'react';
import { useAuth } from '../src/auth';
import type { Lesson, Section } from '../src/lessons/types';
import { ErrorMessage, SuccessMessage } from './Message';

/** Kinds of problem a learner can flag. Suggested wording, awaiting B3x. */
const ISSUES = ['The fact looks wrong', 'It’s hard to understand', 'Something else'] as const;

/**
 * Lets a signed-in person flag a problem with one section's facts. It goes through the feedback form
 * path (as "Something to fix"), so the note reaches the teacher check. Never greyed out: extra taps are ignored while sending.
 */
export default function ReportFact({ lesson, section }: { lesson: Lesson; section: Section }) {
  const t = useT();
  const { user, api } = useAuth();
  const [open, setOpen] = useState(false);
  const [issue, setIssue] = useState<(typeof ISSUES)[number]>(ISSUES[0]);
  const [note, setNote] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const panel = useId();
  const noteId = useId();

  const send = async () => {
    if (status === 'sending' || !user) return;
    setStatus('sending');
    try {
      await api.sendFeedback({
        kind: 'fix', uid: user.uid, images: [],
        message: `Fact report: ${lesson.code} ${lesson.title}, section "${section.heading}". ${issue}.${note.trim() ? ` ${note.trim()}` : ''}`.slice(0, 2000),
      });
      setStatus('sent'); setNote('');
    } catch { setStatus('error'); }
  };

  return (
    <div className="report-fact">
      <button type="button" className="report-toggle" aria-expanded={open} aria-controls={panel}
        onClick={() => { setOpen(!open); setStatus('idle'); }}>
        {t('Report this fact')}<span className="kit-sr-only"> {t('in {heading}', { heading: section.heading })}</span>
      </button>
      {open && (
        <div id={panel}>
          {!user ? (
            <>
              <p>{t('Please sign in to report a fact, so Becks knows who to thank or reply to.')}</p>
              <a className="kit-btn kit-primary" href="/account">{t('Sign in')}</a>
            </>
          ) : status === 'sent' ? (
            <SuccessMessage>{t('Thank you. Becks will check this section.')}</SuccessMessage>
          ) : (
            <>
              <fieldset>
                <legend>{t('What is wrong?')}</legend>
                {ISSUES.map((i) => (
                  <label key={i} className="kit-radio">
                    <input type="radio" name={`${panel}-issue`} checked={issue === i} onChange={() => setIssue(i)} />
                    <span>{i}</span>
                  </label>
                ))}
              </fieldset>
              <div className="kit-field">
                <label htmlFor={noteId}>{t('What should it say? (optional)')}</label>
                <textarea id={noteId} rows={3} maxLength={500} value={note} onChange={(e) => setNote(e.target.value)} />
              </div>
              <button type="button" className="kit-btn kit-primary" onClick={send}>{t('Send report')}</button>
              {status === 'sending' && <p role="status">{t('Sending, please wait')}</p>}
              {status === 'error' && <ErrorMessage>{t('That didn’t send. Check your connection and try again.')}</ErrorMessage>}
            </>
          )}
        </div>
      )}
    </div>
  );
}
