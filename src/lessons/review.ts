import { isDue, type Card } from './srs';

/** Questions to revisit: anything missed and not yet put right, plus anything whose spaced review date has come. */
export function dueQuestionIds(cards: Record<string, Card>, now: number): string[] {
  return Object.entries(cards)
    .filter(([, c]) => c.missed || (c.box > 1 && isDue(c, now)))
    .map(([id]) => id);
}
