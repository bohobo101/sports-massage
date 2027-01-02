import { useLang } from '../kit-shared/components/Language';
import { useT } from '../i18n';
import { useEffect, useState, type FormEvent } from 'react';
import { usePath, normalise } from '../router';
import { lessonById, passed, PASS_MARK, useLessonData } from '../lessons';
import LessonsLoading from '../components/LessonsLoading';
import { buildRetest, reorderOptions } from '../lessons/retest';
import FavouriteToggle from '../components/FavouriteToggle';
import { sectionKey } from '../lessons/favourites';
import { markOpened, recordQuiz, updateExplanation, useLearning, type Vote } from '../lessons/store';
import type { Lesson, Question, Section } from '../lessons/types';
import { APP_NAME } from '../config';
import ReportFact from '../../components/ReportFact';
import WatchOut from '../components/WatchOut';
import SupportCard from '../kit-shared/components/SupportCard';
import becks from '../../assets/becks.jpg';

/** New terms are written as **term** in lesson text and shown highlighted the first time they appear. */
export function withTerms(text: string) {
  return text.split(/\*\*(.+?)\*\*/).map((part, i) => (i % 2 ? <mark key={i} className="term">{part}</mark> : part));
}

/** The lesson that follows this one in the course, or undefined after the last lesson. */
export function nextLessonAfter(lesson: Lesson, lessons: Lesson[]): Lesson | undefined {
  const i = lessons.findIndex((l) => l.id === lesson.id);
  return i >= 0 ? lessons[i + 1] : undefined;
}

/** Route target for /lessons/<id>. Reads the id from the address so the page stays a plain component. */
export function LessonRoute() {
  const t = useT();
  const id = normalise(usePath()).replace(/^\/lessons\//, '');
  const data = useLessonData();
  const lesson = data ? lessonById(id, data.LESSONS) : undefined;
  // The title is set here too, because the lesson text may load after the route is chosen.
  useEffect(() => { if (lesson) document.title = lessonTitle(lesson); }, [lesson]);
  if (!data) return <LessonsLoading />;
  if (!lesson) return <h1>{t('Lesson not found')}</h1>;
  return <LessonView lesson={lesson} lessons={data.LESSONS} />;
}

export const lessonTitle = (lesson: Lesson) => `${lesson.code} ${lesson.title}: ${APP_NAME}`;

/** Small line glyphs inside pastel discs, in the spirit of the Open Peeps circles. Drawn for this app, so no licence applies. Decorative: the label says what they mean. */
const ICON_PATHS = {
  // Beach: sun, palm tree and sand line
  picture: 'M19.5 6.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 1 1 5 0 M8.5 21C9.5 16.5 10.3 13 11 9.5 M11 9.5C8.8 7.6 6.2 7.8 4.2 9.2 M11 9.5C12.9 7.7 15.5 7.8 17.3 9.6 M11 9.5C10.4 6.8 10.9 4.7 12.6 3.4 M11 9.5C9.2 8.4 7.9 6.2 8.5 3.9 M2.5 21.5h19',
  memory: 'M12 3a6 6 0 0 0-3 11.2V17h6v-2.8A6 6 0 0 0 12 3z M9 21h6',
  // Person with arms up in a lunge
  movements: 'M14 4.5a2 2 0 1 1-4 0a2 2 0 1 1 4 0 M12 8v6 M6 5l6 4l6-4 M12 14l-5 2v5 M12 14l7 7',
  couch: 'M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3 M2 11h20v5H2z M4 16v3 M20 16v3',
} as const;

function LabelIcon({ name }: { name: keyof typeof ICON_PATHS }) {
  return (
    <span className={`label-disc label-disc-${name}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" width="16" height="16" focusable="false">
        <path d={ICON_PATHS[name]} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function ExplanationFeedback({ section }: { section: Section }) {
  const t = useT();
  const { explanations } = useLearning();
  const saved = explanations[section.id] ?? { vote: null as Vote };
  const [note, setNote] = useState(saved.why ?? '');
  const [noteSaved, setNoteSaved] = useState(false);

  const vote = (v: Vote) => updateExplanation(section.id, { vote: saved.vote === v ? null : v });
  const saveNote = (e: FormEvent) => {
    e.preventDefault();
    updateExplanation(section.id, { why: note.trim() || undefined });
    setNoteSaved(true);
  };

  return (
    <div className="explain-feedback">
      <div role="group" aria-labelledby={`${section.id}-vote`} className="vote-row">
        <span id={`${section.id}-vote`}>{t('Was this explanation helpful?')}</span>
        <button type="button" aria-pressed={saved.vote === 'up'} onClick={() => vote('up')} className="vote-btn">
          <span aria-hidden="true">👍</span> {t('Helpful')}
        </button>
        <button type="button" aria-pressed={saved.vote === 'down'} onClick={() => vote('down')} className="vote-btn">
          <span aria-hidden="true">👎</span> {t('Not helpful')}
        </button>
      </div>

      {saved.vote === 'down' && (
        <form className="why-note" onSubmit={saveNote}>
          <label htmlFor={`${section.id}-why`}>{t('Tell us why it didn’t help (optional)')}</label>
          <textarea id={`${section.id}-why`} rows={3} value={note} maxLength={500}
            onChange={(e) => { setNote(e.target.value); setNoteSaved(false); }} />
          <button type="submit" className="vote-btn">{t('Save note')}</button>
          {noteSaved && <p role="status" className="kit-hint">{t('Thank you. Your note is saved on this device.')}</p>}
        </form>
      )}

      <div className="understand-row">
        <button type="button" aria-pressed={!!saved.wantedSimpler} className="vote-btn"
          onClick={() => updateExplanation(section.id, { wantedSimpler: !saved.wantedSimpler })}>
          {t('I don’t understand')}
        </button>
      </div>
      {saved.wantedSimpler && (
        <div className="explain-pair">
          <section className="kit-card original" aria-label={t('Original explanation')}>
            <h4>{t('Original')}</h4>
            {section.paragraphs.map((p) => <p key={p}>{withTerms(p)}</p>)}
          </section>
          <section className="kit-card simpler" aria-labelledby={`${section.id}-simpler`}>
            <h4 id={`${section.id}-simpler`}>{t('A simpler explanation')}</h4>
            <p>{section.simpler}</p>
            <p className="kit-hint">{t('Still stuck?')} <a href="/feedback">{t('Send us a message')}</a> {t('and we will write it again.')}</p>
          </section>
        </div>
      )}
    </div>
  );
}

function Check({ lesson, lessons }: { lesson: Lesson; lessons: Lesson[] }) {
  const t = useT();
  const lang = useLang();
  const { quizzes } = useLearning();
  const saved = quizzes[lesson.id];
  /** The questions on the screen: the lesson's own check, or a "Test me again" retest */
  const [active, setActive] = useState<Question[]>(() => lesson.questions.map((q) => reorderOptions(q)));
  const [answers, setAnswers] = useState<(number | undefined)[]>(() => lesson.questions.map(() => undefined));
  const [result, setResult] = useState<{ score: number; checked: boolean[] } | null>(null);
  const [missing, setMissing] = useState(0);

  const choose = (qi: number, oi: number) => setAnswers((a) => a.map((v, i) => (i === qi ? oi : v)));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const unanswered = answers.filter((a) => a === undefined).length;
    setMissing(unanswered);
    if (unanswered > 0) return;
    const checked = active.map((q, i) => answers[i] === q.answer);
    const score = checked.filter(Boolean).length;
    const total = active.length;
    setResult({ score, checked });
    recordQuiz(lesson.id, { score, total, passed: passed(score, total), at: Date.now() },
      active.map((q, i) => ({ questionId: q.id, correct: checked[i] })));
  };

  const testAgain = () => {
    if (!result) return;
    const missedIds = active.filter((_, i) => !result.checked[i]).map((q) => q.id);
    const modulePool = lessons.filter((l) => l.module === lesson.module);
    const next = buildRetest(lesson, missedIds, modulePool);
    setActive(next);
    setAnswers(next.map(() => undefined));
    setResult(null);
    setMissing(0);
  };

  const total = active.length;

  if (result) {
    const didPass = passed(result.score, total);
    const nextLesson = nextLessonAfter(lesson, lessons);
    return (
      <div aria-live="polite" className="check-result">
        <h3>{t('Your result')}</h3>
        <p className="score-summary"><strong>{result.score === total ? t('Ooh, you clever little sausage! {score} out of {total} right!', { score: result.score, total }) : t('You got {score} out of {total} right.', { score: result.score, total })}</strong></p>
        <p className="kit-hint">{t('You can take the test as many times as you need to. The topics you’re a bit wobbly on will keep coming up till you’ve mastered them.')}</p>
        <p>{didPass ? t('You passed this check.') : t('The pass mark is {n} per cent. Not yet, so revise the questions you missed and try again.', { n: Math.round(PASS_MARK * 100) })}</p>
        {didPass && <p>{t('Well done, you!')}</p>}
        {didPass && <SupportCard lang={lang} actionsDone={Object.values(quizzes).filter((r) => r.passed).length} photoSrc={becks} className="kit-card" />}
        <ol className="answers">
          {active.map((q, i) => (
            <li key={q.id}>
              <p><span aria-hidden="true">{result.checked[i] ? '✓ ' : '✗ '}</span>
                <strong>{result.checked[i] ? t('Right') : t('Wrong')}:</strong> {q.prompt}</p>
              {!result.checked[i] && <p>{t('You chose:')} {q.options[answers[i] ?? 0]}</p>}
              <p>{t('The right answer is:')} {q.options[q.answer]}</p>
              <p>{q.explanation}</p>
            </li>
          ))}
        </ol>
        <div className="actions">
          {!didPass && <a className="vote-btn" href="/review">{t('Revise missed questions')}</a>}
          <button type="button" className="vote-btn" onClick={testAgain}>{t('Take the test again')}</button>
          {nextLesson
            ? <a className="vote-btn" href={`/lessons/${nextLesson.id}`}>{t('Next part')}</a>
            : <a className="vote-btn" href="/lessons">{t('Back to lessons')}</a>}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      {saved && <p className="kit-hint print-hide">{t('Last check: {score} out of {total}, {result}.', { score: saved.score, total: saved.total, result: saved.passed ? t('passed') : t('not passed') })}</p>}
      {missing > 0 && <p role="alert" className="kit-error">{t('Answer every question. {n} still to answer.', { n: missing })}</p>}
      {active.map((q, qi) => (
        <fieldset key={q.id} className="quiz-q">
          <legend><strong>{qi + 1}. {q.prompt}</strong></legend>
          {q.options.map((opt, oi) => (
            <label key={opt} className="quiz-option">
              <input type="radio" name={q.id} value={oi} checked={answers[qi] === oi} onChange={() => choose(qi, oi)} />
              <span>{opt}</span>
            </label>
          ))}
        </fieldset>
      ))}
      <button type="submit" className="vote-btn">{t('Check my answers')}</button>
    </form>
  );
}

export function LessonView({ lesson, lessons }: { lesson: Lesson; lessons: Lesson[] }) {
  const t = useT();
  const { quizzes } = useLearning();
  useEffect(() => { markOpened(lesson.id); }, [lesson.id]);
  const result = quizzes[lesson.id];
  const status = !result ? t('Not started') : result.passed ? t('Passed') : t('Revise and try again');
  return (
    <>
      <p className="print-hide"><a href="/lessons">{t('Back to lessons')}</a></p>
      <h1>{lesson.code} {lesson.title}</h1>
      <p className="lead">{t('Module {module} · about {minutes} minutes', { module: lesson.module, minutes: lesson.minutes })} · {status}</p>
      <p className="print-hide"><button type="button" className="print-link" onClick={() => window.print()}>{t('Print this lesson')}</button></p>
      <p className="print-credit">{t('{app}, lesson {code} {title}. The sources are listed at the end.', { app: APP_NAME, code: lesson.code, title: lesson.title })}</p>
      {!lesson.reviewed && <p className="kit-card" role="note">{t('The facts in this lesson are still being checked against their sources.')}</p>}
      {lesson.sections.map((s) => (
        <section key={s.id} className="lesson-section" aria-labelledby={`${s.id}-h`}>
          <div className="sec-head"><h2 id={`${s.id}-h`}>{s.heading}</h2><FavouriteToggle kind="sections" id={sectionKey(lesson.id, s.id)} label={s.heading} /></div>
          {s.paragraphs.map((p) => <p key={p}>{withTerms(p)}</p>)}
          {s.picture && (
            <div className="kit-card memory-aid">
              <h3 id={`${s.id}-pic`}><LabelIcon name="picture" />{t('Picture this')}</h3>
              <p>{s.picture}</p>
            </div>
          )}
          {s.memoryAid && (
            <aside className="kit-card memory-aid" aria-labelledby={`${s.id}-aid`}>
              <h3 id={`${s.id}-aid`}><LabelIcon name="memory" />{t('Memory aid: {title}', { title: s.memoryAid.title })}</h3>
              {s.memoryAid.text.split('\n').map((t) => <p key={t}>{t}</p>)}
            </aside>
          )}
          {s.movements && (
            <div className="kit-card memory-aid">
              <h3 id={`${s.id}-moves`}><LabelIcon name="movements" />{t('Functional movements')}</h3>
              <p><strong>{t('Everyday:')}</strong> {s.movements.everyday}</p>
              <p><strong>{t('Yoga:')}</strong> {s.movements.yoga}</p>
            </div>
          )}
          {s.onTheCouch && (
            <div className="kit-card memory-aid">
              <h3 id={`${s.id}-couch`}><LabelIcon name="couch" />{t('On the couch')}</h3>
              <p>{s.onTheCouch}</p>
            </div>
          )}
          <WatchOut sectionId={s.id} />
          <ExplanationFeedback section={s} />
          <ReportFact lesson={lesson} section={s} />
        </section>
      ))}
      <section className="lesson-section" aria-labelledby="check-h">
        <h2 id="check-h">{t('Check your learning')}</h2>
        <p>{t('Pick one answer for each question. You need {n} per cent to pass.', { n: Math.round(PASS_MARK * 100) })}</p>
        <Check key={lesson.id} lesson={lesson} lessons={lessons} />
      </section>
      <section className="lesson-section" aria-labelledby="sources-h">
        <h2 id="sources-h" className="sources-heading">{t('Sources')}</h2>
        <ul className="kit-hint">
          {lesson.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener">{s.title} {t('(opens in a new tab)')}</a></li>)}
        </ul>
      </section>
    </>
  );
}

