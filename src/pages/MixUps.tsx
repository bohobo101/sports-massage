import { GOTCHAS } from '../lessons/gotchas';
import { GotchaBody } from '../components/WatchOut';
import { useT } from '../i18n';

export default function MixUps() {
  const t = useT();
  return (
    <>
      <h1>{t('Common mix-ups')}</h1>
      <p className="lead">{t('The things people muddle most often in anatomy and massage.')}</p>
      <ul className="review-list">
        {GOTCHAS.map((g) => (
          <li key={g.sectionId} className="kit-card review-item watch-out">
            <h2 lang="en">{g.title}</h2>
            <GotchaBody g={g} />
            <p><a href={`/lessons/${g.lessonId}`}>{t('Go to the lesson')}<span className="kit-sr-only">: {g.title}</span></a></p>
          </li>
        ))}
      </ul>
      <p><a href="/lessons">{t('Back to lessons')}</a></p>
    </>
  );
}
