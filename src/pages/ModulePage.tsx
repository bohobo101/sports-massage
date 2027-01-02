import { useEffect } from 'react';
import { pageTitle } from '../../lib/standard';
import { useT } from '../i18n';
import { APP_NAME } from '../config';
import LessonsLoading from '../components/LessonsLoading';
import { lessonById, useLessonData, type LessonData } from '../lessons';
import { moduleByNumber } from '../lessons/groups';
import { lessonMarks, useLearning } from '../lessons/store';
import FavouriteToggle from '../components/FavouriteToggle';
import LessonMarks from '../components/LessonMarks';
import { normalise, usePath } from '../router';
import NotFound from './NotFound';

/** One module: its lessons as full-width rows. */
export default function ModulePage() {
  const data = useLessonData();
  return data ? <ModulePageView {...data} /> : <LessonsLoading />;
}

function ModulePageView({ LESSONS, MODULES }: LessonData) {
  const t = useT();
  const learning = useLearning();
  const m = moduleByNumber(Number(normalise(usePath()).slice('/modules/'.length)), MODULES);
  // The title is set here too, because the module list may load after the route is chosen.
  useEffect(() => { if (m) document.title = pageTitle(t(m.title), APP_NAME); }, [m, t]);
  if (!m) return <NotFound />;
  const lessons = m.lessons.map((id) => lessonById(id, LESSONS)).filter((l): l is NonNullable<typeof l> => Boolean(l));
  const questions = lessons.reduce((n, l) => n + l.questions.length, 0);
  return (
    <>
      <p className="back"><a href="/lessons">{t('Back to lessons')}</a></p>
      <h1>{t(m.title)}</h1>
      <p className="lead">{t(lessons.length === 1 ? '{n} lesson' : '{n} lessons', { n: lessons.length })} · {t(questions === 1 ? '{n} check question' : '{n} check questions', { n: questions })}</p>
      <ul className="lesson-rows">
        {lessons.map((l) => {
          const r = learning.quizzes[l.id];
          const status = r ? (r.passed ? t('Passed') : t('Revise and try again')) : learning.opened[l.id] ? t('Started') : '';
          return (
            <li key={l.id} className="kit-stripe-row">
              <a className="kit-stripe-title" href={`/lessons/${l.id}`}>{r?.passed && <span className="passed-tick" aria-hidden="true">✓ </span>}{l.title}</a>
              <span className="kit-time">{t('{n} minutes', { n: l.minutes })}{status && ` · ${status}`} <LessonMarks marks={lessonMarks(learning, l.id)} /></span>
              <span className="kit-stripe-action"><FavouriteToggle kind="lessons" id={l.id} label={l.title} /></span>
            </li>
          );
        })}
      </ul>
    </>
  );
}
