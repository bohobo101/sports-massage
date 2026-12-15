import HeaderTip from '../../components/HeaderTip';
import SupportCard from '../../components/SupportCard';
import { APP_NAME } from '../config';
import { useAuth } from '../auth';
import { useLearning } from '../lessons/store';
import { LESSONS } from '../lessons';
import { dueQuestionIds } from '../lessons/review';
import becks from '../../assets/becks.jpg';

export default function Home() {
  const { user } = useAuth();
  const learning = useLearning();
  const passedCount = Object.values(learning.quizzes).filter((r) => r.passed).length;
  const started = Object.keys(learning.quizzes).length > 0;
  // Next lesson = the first one, in course order, not yet passed.
  const next = LESSONS.find((l) => !learning.quizzes[l.id]?.passed);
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
        <span className="home-drop"><img className="home-figure" src="/logo-white.png" alt="A dancer in a blue floral pattern" width="99" height="130" /></span>
        <div className="home-text">
          <h1 className="home-title">{APP_NAME}</h1>
          <p className="lead">Anatomy and physiology for massage therapists, in short daily lessons.</p>
          <div className="header-tip-row"><HeaderTip /></div>
        </div>
      </div>
      {new URLSearchParams(location.search).has('deleted') && (
        <p className="kit-card" role="status">Your account and saved progress have been deleted</p>
      )}
      {started ? (
        <section className="kit-card" aria-labelledby="soon-h">
          <h2 id="soon-h">Pick up where you left off</h2>
          {next
            ? <p><a className="kit-btn kit-primary" href={`/lessons/${next.id}`}>Continue: {next.code} {next.title}</a></p>
            : <p>You have passed every lesson</p>}
          {toRevisit > 0 && <p><a href="/review">Questions to revisit: {toRevisit}</a></p>}
          <p>Lessons passed: {passedCount} of {LESSONS.length}</p>
          <p><a href="/lessons">See all the lessons</a></p>
        </section>
      ) : (
        <section className="kit-card" aria-labelledby="soon-h">
          <h2 id="soon-h">Start learning</h2>
          <p><a className="kit-btn kit-primary" href="/lessons/m1-l1-anatomical-position">Start lesson 1: Foundations</a></p>
          <p><a href="/lessons">See all the lessons</a></p>
        </section>
      )}
      {!user && (
        <section className="kit-card" aria-labelledby="keep-h">
          <h2 id="keep-h">Keep your progress safe</h2>
          <p>You can learn without an account. Your progress is saved on this device. Sign in if you want to use it on your other devices too.</p>
          <p><a href="/account">Sign in or create an account</a></p>
        </section>
      )}
      {/* Shows at a calm moment after 3 passed checks or 15 minutes of use, following the kit rules in lib/kofi.ts. No lessons yet, so 0 for now. */}
      <SupportCard actionsDone={passedCount} placement="home" photoSrc={becks} />
    </>
  );
}
