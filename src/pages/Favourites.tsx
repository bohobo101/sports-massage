import { useT } from '../i18n';
import LessonsLoading from '../components/LessonsLoading';
import { lessonById, useLessonData, type LessonData } from '../lessons';
import { sectionKey, useFavourites } from '../lessons/favourites';
import FavouriteToggle from '../components/FavouriteToggle';
import EmptyState from '../../components/EmptyState';

/** Suggested copy, for B3x to rewrite or approve. */
export default function Favourites() {
  const t = useT();
  const data = useLessonData();
  return data ? <FavouritesView {...data} /> : <LessonsLoading />;
}

function FavouritesView({ LESSONS, MODULES }: LessonData) {
  const t = useT();
  const favourites = useFavourites();
  const lessons = favourites.lessons.map((id) => lessonById(id, LESSONS)).filter((l) => l !== undefined);
  const sections = LESSONS.flatMap((lesson) => lesson.sections
    .filter((s) => favourites.sections.includes(sectionKey(lesson.id, s.id)))
    .map((s) => ({ lesson, section: s })));
  const empty = lessons.length === 0 && sections.length === 0;

  return (
    <>
      <h1>{t('Favourites')}</h1>
      <p className="lead">{t('Lessons and sections you’ve saved. Saved on this device.')}</p>
      {empty && <EmptyState title={t('Nothing saved yet')}>{t('Tap the heart on any lesson or section.')}</EmptyState>}
      {lessons.length > 0 && (
        <section className="lesson-section" aria-labelledby="fav-lessons-h">
          <h2 id="fav-lessons-h">{t('Saved lessons')}</h2>
          <ul className="kit-stripes">
            {lessons.map((lesson) => (
              <li key={lesson.id} className="kit-stripe-row">
                <a className="kit-stripe-title" href={`/lessons/${lesson.id}`}>{lesson.code} {lesson.title}</a>
                <span className="kit-stripe-action"><FavouriteToggle kind="lessons" id={lesson.id} label={`${lesson.code} ${lesson.title}`} /></span>
              </li>
            ))}
          </ul>
        </section>
      )}
      {sections.length > 0 && (
        <section className="lesson-section" aria-labelledby="fav-sections-h">
          <h2 id="fav-sections-h">{t('Saved sections')}</h2>
          <ul className="kit-stripes">
            {sections.map(({ lesson, section }) => {
              const key = sectionKey(lesson.id, section.id);
              return (
                <li key={key} className="kit-stripe-row">
                  <a className="kit-stripe-title" href={`/lessons/${lesson.id}`}>{section.heading}</a>
                  <span className="kit-time">{lesson.code} {lesson.title}</span>
                  <span className="kit-stripe-action"><FavouriteToggle kind="sections" id={key} label={section.heading} /></span>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}
