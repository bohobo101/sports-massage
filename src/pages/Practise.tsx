import { dueQuestionIds } from '../lessons/review';
import { useLearning } from '../lessons/store';

/** One place for all the revision tools, so they are one tap from the menu. */
export default function Practise() {
  const learning = useLearning();
  const toRevisit = dueQuestionIds(learning.cards, Date.now()).length;
  return (
    <>
      <h1>Practise</h1>
      <p className="lead">Go over what you have learned, in short sets.</p>
      <ul className="lesson-list">
        <li><a href="/review">Questions to revisit</a><span className="lesson-meta"> · {toRevisit > 0 ? `${toRevisit} waiting` : 'none waiting right now'}</span></li>
        <li><a href="/muscle-cards">Muscle cards</a></li>
        <li><a href="/mnemonics">Mnemonic bank</a></li>
      </ul>
    </>
  );
}
