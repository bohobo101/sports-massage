import { useLang } from '../kit-shared/components/Language';
import LessonsLoading from '../components/LessonsLoading';
import { useLessonData, type LessonData } from '../lessons';
import SavePrompt from '../../components/SavePrompt';
import TipPill from '../kit-shared/components/TipPill';
import { APP_NAME } from '../config';
import { useAuth } from '../auth';
import { useLearning } from '../lessons/store';
import { dueQuestionIds } from '../lessons/review';
import { useT } from '../i18n';

export default function Home() {
  const data = useLessonData();
  return data ? <HomeView {...data} /> : <LessonsLoading />;
}

function HomeView({ LESSONS, MODULES }: LessonData) {
  const t = useT();
  const lang = useLang();
  const { user } = useAuth();
  const learning = useLearning();
  const passedCount = Object.values(learning.quizzes).filter((r) => r.passed).length;
  const started = Object.keys(learning.quizzes).length > 0 || Object.keys(learning.opened).length > 0;
  // Next lesson = the first one, in course order, not yet passed.
  const last = LESSONS.find((l) => l.id === learning.last);
  const next = last && !learning.quizzes[last.id]?.passed ? last : LESSONS.find((l) => !learning.quizzes[l.id]?.passed);
  const toRevisit = dueQuestionIds(learning.cards, Date.now()).length;
  return (
    <>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="home-drop" clipPathUnits="objectBoundingBox">
            <path d="M0.3 0 C0.35 0.2 0.95 0.35 1 0.62 C1 0.85 0.8 1 0.5 1 C0.2 1 0 0.85 0 0.62 C0 0.35 0.2 0.2 0.3 0 Z" />
          </clipPath>
        </defs>
      </svg>
      <div className="home-top">
        <span className="home-drop"><img className="home-figure" src="/logo-white.png" alt={t('A dancer in a blue floral pattern')} width="99" height="130" /></span>
        <div className="home-text">
          <h1 className="home-title">{APP_NAME}</h1>
          <p className="lead">{t('Anatomy and physiology for massage therapists, in short daily lessons.')}</p>
          <TipPill lang={lang} />
        </div>
      </div>
      {new URLSearchParams(location.search).has('deleted') && (
        <p className="kit-card" role="status">{t('Your account and saved progress have been deleted')}</p>
      )}
      {started ? (
        <section className="kit-card" aria-labelledby="soon-h">
          <h2 id="soon-h">{t('Continue where you left off')}</h2>
          {next
            ? <p><a className="kit-btn kit-primary" href={`/lessons/${next.id}`}>{t('Continue')}: {next.code} {next.title}</a></p>
            : <p>{t('You have passed every lesson')}</p>}
          {toRevisit > 0 && <p><a href="/review">{t('Questions to revisit: {n}', { n: toRevisit })}</a></p>}
          <p>{t('Lessons passed: {n} of {total}', { n: passedCount, total: LESSONS.length })}</p>
          <p><a className="see-all-link" href="/lessons">{t('See all the lessons')}</a></p>
        </section>
      ) : (
        <section className="kit-card" aria-labelledby="soon-h">
          <h2 id="soon-h">{t('Start learning')}</h2>
          <p><a className="kit-btn kit-primary" href="/lessons/m1-l1-anatomical-position">{t('Start lesson 1: Foundations')}</a></p>
          <p><a className="see-all-link" href="/lessons">{t('See all the lessons')}</a></p>
        </section>
      )}
      {!user && <SavePrompt />}
    </>
  );
}
