import { State } from 'ts-fsrs';
import { isDue, type Card } from './srs';

/** Questions to revisit: anything still being learnt or relearnt, plus anything whose review date has come. */
export function dueQuestionIds(cards: Record<string, Card>, now: number): string[] {
  return Object.entries(cards)
    .filter(([id]) => !id.startsWith('muscle:')) // muscle cards have their own page
    .filter(([, c]) => c.state === State.Learning || c.state === State.Relearning
      || (c.state === State.Review && isDue(c, now)))
    .map(([id]) => id);
}
