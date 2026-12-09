/**
 * Spaced repetition with Leitner boxes (PLAYBOOK section 15).
 * A question moves up a box when answered right and goes back to box 1 when missed.
 * Box 1 comes back straight away; higher boxes wait longer.
 * Pure functions, so they can be tested without the page.
 */
export const BOX_GAP_DAYS = [0, 1, 3, 7, 14] as const;
const DAY = 86_400_000;

export type Card = {
  /** 1 (new or missed) to 5 (learnt well) */
  box: number;
  /** Epoch ms when the question should next be asked */
  due: number;
  /** True until the question is answered right in a review */
  missed: boolean;
};

export function gradeCard(card: Card | undefined, correct: boolean, now: number): Card {
  if (!correct) return { box: 1, due: now, missed: true };
  const box = Math.min(5, (card?.box ?? 1) + 1);
  return { box, due: now + BOX_GAP_DAYS[box - 1] * DAY, missed: false };
}

export const isDue = (card: Card | undefined, now: number): boolean => !card || card.due <= now;
