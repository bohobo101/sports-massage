import { Fragment } from 'react';
import { MODULES, lessonById, passed } from '../lessons';
import { dueQuestionIds } from '../lessons/review';
import { lessonMarks, useLearning } from '../lessons/store';
import LessonMarks from '../components/LessonMarks';
import { LESSONS } from '../lessons';
import FavouriteToggle from '../components/FavouriteToggle';
import NavIcon from '../components/NavIcon';
import { sectionCounts, scaleTotals } from '../lessons/scale';

export default function Lessons() {
  const learning = useLearning();
  const toRevisit = dueQuestionIds(learning.cards, Date.now()).length;
  const counts = sectionCounts();
  const totals = scaleTotals();
  const last = LESSONS.find((l) => l.id === learning.last);
  const resume = last && !learning.quizzes[last.id]?.passed ? last : LESSONS.find((l) => !learning.quizzes[l.id]?.passed);
  return (
    <>
      <h1>Lessons</h1>
      <p className="lead">Short lessons, one step at a time. Each lesson ends with a short check.</p>
      {resume && Object.keys(learning.opened).length > 0 && (
        <section className="kit-card" aria-labelledby="resume-h">
          <h2 id="resume-h">Continue where you left off</h2>
          <p><a className="kit-btn kit-primary" href={`/lessons/${resume.id}`}>{resume.code} {resume.title}</a></p>
        </section>
      )}
      <p className="marks-key">Marks on each lesson: <LessonMarks marks={1} /> started, <LessonMarks marks={2} /> check taken all the way through, <LessonMarks marks={3} /> check taken all the way through twice</p>
      <p className="lessons-tools">
        {toRevisit > 0 && (<><a href="/review">Questions to revisit: {toRevisit}</a> · </>)}
        <a href="/favourites"><NavIcon name="favourite" /> Favourites</a> · <a href="/muscle-cards"><NavIcon name="cards" /> Muscle cards</a> · <a href="/mnemonics"><NavIcon name="memory" /> Memory aids</a>
      </p>
      <section className="kit-card course-scale" aria-labelledby="scale-h">
        <h2 id="scale-h">How much there is</h2>
        <p>{totals.sections} sections, {totals.lessons} lessons and {totals.questions} check questions.</p>
      </section>
      {MODULES.map((m, i) => (
        <Fragment key={m.number}>
        {m.practice && !MODULES[i - 1]?.practice && (<h2 className="practice-heading">Massage practice (not anatomy)</h2>)}
        <section key={m.number} className="kit-card" aria-labelledby={`m${m.number}-h`}>
          <h2 id={`m${m.number}-h`}>
            {m.lessons.length > 0 && m.lessons.every((id) => learning.quizzes[id]?.passed) && <span className="passed-tick" aria-hidden="true">✓ </span>}
            Module {m.number}: {m.title}
          </h2>
          <p className="scale-line">{counts[i].lessons} {counts[i].lessons === 1 ? 'lesson' : 'lessons'} · {counts[i].questions} check {counts[i].questions === 1 ? 'question' : 'questions'}</p>
          <ul className="kit-stripes">
            {m.lessons.map((id) => {
              const lesson = lessonById(id);
              if (!lesson) return null;
              const result = learning.quizzes[id];
              const status = !result ? 'Not started' : result.passed ? 'Passed' : 'Revise and try again';
              return (
                <li key={id} className="kit-stripe-row">
                  <a className="kit-stripe-title" href={`/lessons/${id}`}>{result?.passed && <span className="passed-tick" aria-hidden="true">✓ </span>}{lesson.code} {lesson.title}</a>
                  <span className="kit-time">{lesson.minutes} minutes · {status} <LessonMarks marks={lessonMarks(learning, id)} /></span>
                  <span className="kit-stripe-action"><FavouriteToggle kind="lessons" id={id} label={`${lesson.code} ${lesson.title}`} /></span>
                </li>
              );
            })}
          </ul>
        </section>
        </Fragment>
      ))}
    </>
  );
}
