import { useT } from '../i18n';
import LessonsLoading from '../components/LessonsLoading';
import { useLessonData, type LessonData } from '../lessons';
import { useState } from 'react';
import { dueQuestionIds } from '../lessons/review';
import { useLearning } from '../lessons/store';
import { GROUPS, moduleByNumber, tileColour } from '../lessons/groups';
import { MODULE_ICONS } from '../lessons/module-icons';
import { searchLessons } from '../lessons/search';
import { scaleTotals } from '../lessons/scale';
import NavIcon from '../components/NavIcon';

const LIMIT = 20;
const TILES = GROUPS.reduce((n, g) => n + g.modules.length, 0);

/** Lessons: search first, then a tile per module (PLAYBOOK 5.32), in groups. Wording approved by B3x (1 Jan 2027). */
export default function Lessons() {
  const t = useT();
  const data = useLessonData();
  return data ? <LessonsView {...data} /> : <LessonsLoading />;
}

function LessonsView({ LESSONS, MODULES }: LessonData) {
  const t = useT();
  const learning = useLearning();
  const [query, setQuery] = useState(() => new URLSearchParams(location.search).get('q') ?? '');
  const toRevisit = dueQuestionIds(learning.cards, Date.now()).length;
  const totals = scaleTotals(LESSONS, MODULES);
  const last = LESSONS.find((l) => l.id === learning.last);
  const next = last && !learning.quizzes[last.id]?.passed ? last : LESSONS.find((l) => !learning.quizzes[l.id]?.passed);

  // Keep the search in the address, so Back from a lesson brings the results back.
  const search = (q: string) => {
    setQuery(q);
    history.replaceState(history.state, '', q.trim() ? `/lessons?q=${encodeURIComponent(q)}` : '/lessons');
  };
  const searching = query.trim().length > 1;
  const hits = searching ? searchLessons(query) : [];
  const status = !searching ? '' : !hits.length ? t('No lessons found') : hits.length > LIMIT ? t('Showing {n} of {total} lessons', { n: LIMIT, total: hits.length }) : t(hits.length === 1 ? '{n} lesson found' : '{n} lessons found', { n: hits.length });

  let n = -1;
  return (
    <>
      <h1>{t('Lessons')}</h1>
      <div className="lesson-search" role="search">
        <label htmlFor="lesson-search">{t('Search for a muscle, bone or topic')}</label>
        <input id="lesson-search" type="search" value={query} onChange={(e) => search(e.target.value)} autoComplete="off" autoCapitalize="none" spellCheck={false} />
      </div>
      <p role="status" className={searching ? 'search-status' : 'kit-sr-only'}>{status}</p>
      {searching ? (
        hits.length ? (
          <ul className="search-hits">
            {hits.slice(0, LIMIT).map(({ lesson, module, where }) => (
              <li key={lesson.id}>
                <a href={`/lessons/${lesson.id}`}>{lesson.title}</a>
                <span>{t(module)}{where && ` · ${t('in ‘{where}’', { where: t(where) })}`}</span>
              </li>
            ))}
          </ul>
        ) : <p>{t('Hmm, nothing by that name. Try one word, such as psoas, knee or fascia.')}</p>
      ) : (
        <>
          <p className="lessons-tools">
            <a href="/favourites"><NavIcon name="favourite" />{t('Favourites')}</a>
            {toRevisit > 0 && <a href="/review">{t('Questions to revisit: {n}', { n: toRevisit })}</a>}
          </p>
          {GROUPS.map((g, i) => (
            <section key={g.title} className="tile-group" aria-labelledby={`g${i}-h`}>
              <h2 id={`g${i}-h`}>{t(g.title)}</h2>
              <ul className="kit-tiles">
                {g.modules.map((num) => {
                  const m = moduleByNumber(num, MODULES);
                  n += 1;
                  if (!m) return null;
                  const done = m.lessons.filter((id) => learning.quizzes[id]?.passed).length;
                  const begun = m.lessons.some((id) => learning.opened[id] || learning.quizzes[id]);
                  const total = m.lessons.length;
                  return (
                    <li key={num}>
                      <a className="kit-tile" href={`/modules/${num}`} aria-current={next?.module === num ? 'true' : undefined} style={{ ['--kit-tile' as string]: tileColour(n, TILES) }}>
                        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={MODULE_ICONS[num]} /></svg>
                        <span>
                          <small>{done === total ? t('All passed') : begun ? t('{n} of {total} passed', { n: done, total }) : t(total === 1 ? '{n} lesson' : '{n} lessons', { n: total })}</small>
                          <strong>{t(m.title)}</strong>
                        </span>
                        {begun && <span className="kit-tile-bar" aria-hidden="true"><span style={{ width: `${(done / total) * 100}%` }} /></span>}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
          <p className="scale-foot">{t('{modules} modules, {lessons} lessons and {questions} check questions.', { modules: totals.sections, lessons: totals.lessons, questions: totals.questions })}</p>
        </>
      )}
    </>
  );
}
