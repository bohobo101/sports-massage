import { dueQuestionIds } from '../lessons/review';
import { useLearning } from '../lessons/store';
import NavIcon from '../components/NavIcon';

/** One place for all the revision tools, so they are one tap from the menu. */
export default function Practise() {
  const learning = useLearning();
  const toRevisit = dueQuestionIds(learning.cards, Date.now()).length;
  return (
    <>
      <h1>Practise</h1>
      <p className="lead">Go over what you have learned, in short sets.</p>
      <ul className="kit-stripes">
        <li className="kit-stripe-row"><a className="kit-stripe-title" href="/review">Questions to revisit</a><span className="kit-time">{toRevisit > 0 ? `${toRevisit} waiting` : 'none waiting right now'}</span></li>
        <li className="kit-stripe-row"><a className="kit-stripe-title" href="/muscle-cards"><NavIcon name="cards" /> Muscle cards</a></li>
        <li className="kit-stripe-row"><a className="kit-stripe-title" href="/mnemonics"><NavIcon name="memory" /> Memory aids</a></li>
      </ul>
    </>
  );
}
