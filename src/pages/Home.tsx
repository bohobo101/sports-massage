import SupportCard from '../../components/SupportCard';
import { getConsent } from '../../lib/analytics';
import { APP_NAME } from '../config';
import { useAuth } from '../auth';
import { useLearning } from '../lessons/store';
import becks from '../../assets/becks.jpg';

export default function Home() {
  const { user } = useAuth();
  const learning = useLearning();
  const passedCount = Object.values(learning.quizzes).filter((r) => r.passed).length;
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
          <p className="lead">Learn the anatomy and physiology behind sports massage, a little at a time.</p>
        </div>
      </div>
      {new URLSearchParams(location.search).has('deleted') && (
        <p className="kit-card" role="status">Your account and saved progress have been deleted</p>
      )}
      <section className="kit-card" aria-labelledby="soon-h">
        <h2 id="soon-h">Start learning</h2>
        <p><a href="/lessons">Go to the lessons</a>. The first module is Foundations. More lessons are being written and checked.</p>
      </section>
      {!user && (
        <section className="kit-card" aria-labelledby="keep-h">
          <h2 id="keep-h">Keep your progress safe</h2>
          <p>You can learn without an account. Your progress is saved on this device. Sign in if you want to use it on your other devices too.</p>
          <p><a href="/account">Sign in or create an account</a></p>
        </section>
      )}
      {/* Shows only after a completed lesson, following the kit rules in lib/kofi.ts. No lessons yet, so 0 for now. */}
      <SupportCard actionsDone={passedCount} placement="home" photoSrc={becks} blocked={getConsent() === null} />
    </>
  );
}
