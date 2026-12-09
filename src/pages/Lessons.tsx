import SupportCard from '../../components/SupportCard';
import { getConsent } from '../../lib/analytics';
import { MODULES, lessonById, passed } from '../lessons';
import { dueQuestionIds } from '../lessons/review';
import { useLearning } from '../lessons/store';
import becks from '../../assets/becks.jpg';

export default function Lessons() {
  const learning = useLearning();
  const passedCount = Object.entries(learning.quizzes).filter(([, r]) => r.passed).length;
  const toRevisit = dueQuestionIds(learning.cards, Date.now()).length;
  return (
    <>
      <h1>Lessons</h1>
      <p className="lead">Short lessons, one step at a time. Each lesson ends with a short check.</p>
      {toRevisit > 0 && (
        <p className="kit-card"><a href="/review">Questions to revisit: {toRevisit}</a></p>
      )}
      {MODULES.map((m) => (
        <section key={m.number} className="kit-card" aria-labelledby={`m${m.number}-h`}>
          <h2 id={`m${m.number}-h`}>Module {m.number}: {m.title}</h2>
          <ul className="lesson-list">
            {m.lessons.map((id) => {
              const lesson = lessonById(id);
              if (!lesson) return null;
              const result = learning.quizzes[id];
              const status = !result ? 'Not started' : result.passed ? 'Passed' : 'Revise and try again';
              return (
                <li key={id}>
                  <a href={`/lessons/${id}`}>{lesson.code} {lesson.title}</a>
                  <span className="lesson-meta"> · {lesson.minutes} minutes · {status}</span>
                </li>
              );
            })}
          </ul>
          <p className="kit-hint">More lessons in this module are being written and checked.</p>
        </section>
      ))}
      <SupportCard actionsDone={passedCount} placement="lessons" photoSrc={becks} blocked={getConsent() === null} />
    </>
  );
}
