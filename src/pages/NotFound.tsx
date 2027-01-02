import { useT } from '../i18n';
import LessonsLoading from '../components/LessonsLoading';
import { useLessonData, type LessonData } from '../lessons';
import { useState } from 'react';
import { STANDARD } from '../../lib/standard';
import Problem from '../kit-shared/components/Problem';
import { useLearning } from '../lessons/store';
import { navigate } from '../router';

/** Page not found: home first, then a search, then the next lesson and other places to go. */
export default function NotFoundPage() {
  const t = useT();
  const data = useLessonData();
  return data ? <NotFoundPageView {...data} /> : <LessonsLoading />;
}

function NotFoundPageView({ LESSONS, MODULES }: LessonData) {
  const t = useT();
  const learning = useLearning();
  const [q, setQ] = useState('');
  const started = Object.keys(learning.opened).length > 0;
  const last = LESSONS.find((l) => l.id === learning.last);
  const next = last && !learning.quizzes[last.id]?.passed ? last : LESSONS.find((l) => !learning.quizzes[l.id]?.passed);
  const nf = STANDARD.notFound;
  return (
    <Problem title={t(nf.title)} className="next-step problem" bodyClass="lead" primary={{ label: t(nf.action), href: '/' }}
      others={[...(next ? [{ label: `${started ? t('Continue') : t('Start')}: ${next.title}`, href: `/lessons/${next.id}` }] : []), { label: t('All lessons'), href: '/lessons' }, { label: t('Practise'), href: '/practise' }]}
      extra={(
        <form className="lesson-search" role="search" onSubmit={(e) => { e.preventDefault(); navigate(`/lessons?q=${encodeURIComponent(q.trim())}`); }}>
          <label htmlFor="nf-search">{t('Or search for a muscle, bone or topic')}</label>
          <div className="search-row"><input id="nf-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" /><button type="submit" className="vote-btn">{t('Search')}</button></div>
        </form>
      )}>{t(nf.body)}</Problem>
  );
}
