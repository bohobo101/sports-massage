import { useT } from '../i18n';
import { useState, type FormEvent } from 'react';
import { questionById, useLessonData } from '../lessons';
import type { Lesson } from '../lessons/types';
import LessonsLoading from '../components/LessonsLoading';
import { reorderOptions } from '../lessons/retest';
import { dueQuestionIds } from '../lessons/review';
import { readLearning, recordReview } from '../lessons/store';

function ReviewItem({ id, lessons }: { id: string; lessons: Lesson[] }) {
  const t = useT();
  // Answers are shuffled once, when the question first appears
  const [found] = useState(() => {
    const f = questionById(id, lessons);
    return f && { ...f, question: reorderOptions(f.question) };
  });
  const [choice, setChoice] = useState<number | undefined>(undefined);
  const [checked, setChecked] = useState<boolean | null>(null);
  if (!found) return null;
  const { question: q, lesson } = found;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (choice === undefined) return;
    const correct = choice === q.answer;
    setChecked(correct);
    recordReview(q.id, correct);
  };

  return (
    <li className="kit-card review-item">
      <p className="lesson-meta">{t('From {code} {title}', { code: lesson.code, title: lesson.title })}</p>
      <form onSubmit={submit} noValidate>
        <fieldset>
          <legend><strong>{q.prompt}</strong></legend>
          {q.options.map((opt, oi) => (
            <label key={opt} className="quiz-option">
              <input type="radio" name={q.id} value={oi} checked={choice === oi} disabled={checked !== null}
                onChange={() => setChoice(oi)} />
              <span>{opt}</span>
            </label>
          ))}
        </fieldset>
        {checked === null && <button type="submit" className="vote-btn">{t('Check this answer')}</button>}
      </form>
      {checked !== null && (
        <div role="status">
          <p><span aria-hidden="true">{checked ? '✓ ' : '✗ '}</span>
            <strong>{checked ? t('Right') : t('Wrong')}.</strong> {t('The right answer is:')} {q.options[q.answer]}</p>
          <p>{q.explanation}</p>
          <p className="kit-hint">{checked ? t('This question will come back later to check it stuck.') : t('This question will come back soon.')}</p>
        </div>
      )}
    </li>
  );
}

export default function Review() {
  const t = useT();
  const data = useLessonData();
  return data ? <ReviewView lessons={data.LESSONS} /> : <LessonsLoading />;
}

function ReviewView({ lessons }: { lessons: Lesson[] }) {
  const t = useT();
  // Fixed when the page opens, so an answered question stays on screen until the learner leaves.
  const [ids] = useState(() => dueQuestionIds(readLearning().cards, Date.now()));
  return (
    <>
      <h1>{t('Questions to revisit')}</h1>
      <p className="lead">{t('These are the questions you missed, and the ones due for another look. Wrong answers come back until you get them right.')}</p>
      {ids.length === 0 ? (
        <p className="kit-card">{t('Nothing to revisit right now. You can carry on with the next lesson.')}</p>
      ) : (
        <ol className="review-list">
          {ids.map((id) => <ReviewItem key={id} id={id} lessons={lessons} />)}
        </ol>
      )}
      <p><a href="/lessons">{t('Back to lessons')}</a></p>
    </>
  );
}
