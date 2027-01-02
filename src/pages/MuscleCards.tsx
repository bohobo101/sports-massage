import { useT } from '../i18n';
import { useState, type FormEvent } from 'react';
import CardFigure from '../anatomy/CardFigure';
import { KIND_LABEL, allMuscleCards, mixSession, type MuscleCard } from '../anatomy/cards';
import { MUSCLES } from '../anatomy/muscles';
import { isDue } from '../lessons/srs';
import { readLearning, recordReview } from '../lessons/store';

const SESSION_SIZE = 10;
const REGIONS = Object.fromEntries(Object.values(MUSCLES).map((m) => [m.key, m.region]));

/** Cards due now first, then cards never seen, mixed so muscles and question types alternate. */
export function pickSession(cards: MuscleCard[], saved: ReturnType<typeof readLearning>['cards'], now: number): MuscleCard[] {
  const seen = cards.filter((c) => saved[c.id] && isDue(saved[c.id], now));
  const fresh = cards.filter((c) => !saved[c.id]);
  return mixSession([...seen, ...fresh], SESSION_SIZE);
}

function Item({ card }: { card: MuscleCard }) {
  const t = useT();
  const [choice, setChoice] = useState<number | undefined>(undefined);
  const [checked, setChecked] = useState<boolean | null>(null);

  const finish = (correct: boolean) => { setChecked(correct); recordReview(card.id, correct); };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (choice !== undefined) finish(choice === card.answer);
  };

  return (
    <li className="kit-card review-item">
      <p className="lesson-meta">{KIND_LABEL[card.kind]}</p>
      {card.kind === 'tap' ? (
        <>
          <p><strong>{card.prompt}</strong></p>
          <CardFigure regions={REGIONS} disabled={checked !== null}
            onTap={(shape) => finish(shape.key === card.muscleKey)} />
        </>
      ) : (
        <form onSubmit={submit} noValidate>
          {card.highlight && (
            <>
              <CardFigure regions={REGIONS} highlight={card.highlight} />
              <p className="kit-hint">{t('The striped shape is')} {REGIONS[card.muscleKey]}</p>
            </>
          )}
          <fieldset>
            <legend><strong>{card.prompt}</strong></legend>
            {card.options.map((opt, oi) => (
              <label key={opt} className="quiz-option">
                <input type="radio" name={card.id} value={oi} checked={choice === oi} disabled={checked !== null}
                  onChange={() => setChoice(oi)} />
                <span>{opt}</span>
              </label>
            ))}
          </fieldset>
          {checked === null && <button type="submit" className="vote-btn">{t('Check this answer')}</button>}
        </form>
      )}
      {checked !== null && (
        <div role="status">
          <p><span aria-hidden="true">{checked ? '✓ ' : '✗ '}</span>
            <strong>{checked ? t('Right') : t('Wrong')}.</strong> {t('The right answer is:')} {card.options[card.answer]}</p>
          <p>{card.explanation}</p>
          <p className="sources">{t('Sources:')} {card.sources.map((s) => (
            <a key={s.url} href={s.url} target="_blank" rel="noopener">{s.title}<span className="kit-sr-only"> {t('(opens in a new tab)')}</span></a>
          ))}</p>
          <p className="kit-hint">{checked ? t('This card will come back later to check it stuck.') : t('This card will come back soon.')}</p>
        </div>
      )}
    </li>
  );
}

export default function MuscleCards() {
  const t = useT();
  // Fixed when the page opens, so an answered card stays on screen until the learner leaves.
  const [session] = useState(() => pickSession(allMuscleCards(), readLearning().cards, Date.now()));
  return (
    <>
      <h1>{t('Muscle cards')}</h1>
      <p className="lead">{t('Short cards on the muscles in the body map. A short set at a time, with missed cards coming back sooner.')}</p>
      {session.length === 0 ? (
        <p className="kit-card">{t('Nothing due right now. You can carry on with the next lesson.')}</p>
      ) : (
        <ol className="review-list">{session.map((c) => <Item key={c.id} card={c} />)}</ol>
      )}
      <p><a href="/mnemonics">{t('Memory aids')}</a> · <a href="/lessons">{t('Back to lessons')}</a></p>
    </>
  );
}
