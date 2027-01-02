import { useT } from '../i18n';
import type { Lesson } from '../lessons/types';
import { withTerms } from '../pages/Lesson';
import { APP_NAME } from '../config';

/** A lesson laid out for paper: the teaching text, the questions with no answers, and the sources with their web addresses. Interactive parts and answers are left out. */
export function PrintLesson({ lesson }: { lesson: Lesson }) {
  const t = useT();
  return (
    <article className="lesson-print">
      <h2>{lesson.code} {lesson.title}</h2>
      <p className="print-credit">
        {APP_NAME}. {t('Module {module}, about {minutes} minutes.', { module: lesson.module, minutes: lesson.minutes })}
        {lesson.reviewed ? '' : ' ' + t('The facts in this lesson are still being checked against their sources.')}
      </p>
      {lesson.sections.map((s) => (
        <section key={s.id} className="print-section">
          <h3>{s.heading}</h3>
          {s.paragraphs.map((p) => <p key={p}>{withTerms(p)}</p>)}
          {s.picture && <p><strong>{t('Picture this:')}</strong> {s.picture}</p>}
          {s.memoryAid && <p><strong>{t('Memory aid, {title}:', { title: s.memoryAid.title })}</strong> {s.memoryAid.text.split('\n').join(' ')}</p>}
          {s.movements && <p><strong>{t('Everyday:')}</strong> {s.movements.everyday} <strong>{t('Yoga:')}</strong> {s.movements.yoga}</p>}
          {s.onTheCouch && <p><strong>{t('On the couch:')}</strong> {s.onTheCouch}</p>}
        </section>
      ))}
      <section className="print-section">
        <h3>{t('Check your learning')}</h3>
        <ol className="print-quiz">
          {lesson.questions.map((q) => (
            <li key={q.id} className="quiz-q">
              <p>{q.prompt}</p>
              <ol type="a">
                {q.options.map((o) => <li key={o}>{o}</li>)}
              </ol>
            </li>
          ))}
        </ol>
      </section>
      <section className="print-section">
        <h3>{t('Sources')}</h3>
        <ul>
          {lesson.sources.map((s) => <li key={s.url}>{s.title}: {s.url}</li>)}
        </ul>
      </section>
    </article>
  );
}
