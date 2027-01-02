import { dueQuestionIds } from '../lessons/review';
import { useT } from '../i18n';
import { useLearning } from '../lessons/store';
import NavIcon from '../components/NavIcon';
import { allMuscleCards } from '../anatomy/cards';
import { MNEMONICS } from '../anatomy/mnemonics';
import { GOTCHAS } from '../lessons/gotchas';

/** One place for all the revision tools, so they are one tap from the menu. */
export default function Practise() {
  const t = useT();
  const learning = useLearning();
  const toRevisit = dueQuestionIds(learning.cards, Date.now()).length;
  return (
    <>
      <h1>{t('Practise')}</h1>
      <p className="lead">{t('Go over what you have learned, in short sets.')}</p>
      <ul className="kit-stripes">
        <li className="kit-stripe-row"><a className="kit-stripe-title" href="/review">{t('Questions to revisit')}</a><span className="kit-time">{toRevisit > 0 ? t('{n} waiting', { n: toRevisit }) : t('none waiting right now')}</span></li>
        <li className="kit-stripe-row"><span className="kit-stripe-title"><a href="/muscle-cards"><NavIcon name="cards" /> {t('Muscle cards')}</a><span className="kit-preview">{t('{n} cards: tap the muscle, name the muscle, fill the gap', { n: allMuscleCards().length })}</span></span></li>
        <li className="kit-stripe-row"><span className="kit-stripe-title"><a href="/mnemonics"><NavIcon name="memory" /> {t('Memory aids')}</a><span className="kit-preview">{t('{n} aids, such as {titles}', { n: MNEMONICS.length, titles: MNEMONICS.slice(0, 2).map((m) => m.title).join(' and ') })}</span></span></li>
        <li className="kit-stripe-row"><span className="kit-stripe-title"><a href="/mix-ups"><NavIcon name="memory" /> {t('Common mix-ups')}</a><span className="kit-preview">{GOTCHAS.length} {t('things people often muddle')}</span></span></li>
      </ul>
    </>
  );
}
