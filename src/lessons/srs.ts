/**
 * Spaced repetition with FSRS (PLAYBOOK section 15), using the open-source ts-fsrs library (MIT).
 * Runs on the device only. A right answer is graded Good and a wrong one Again.
 * Cards saved by the old Leitner boxes are converted on first read (see migrateLegacyCard).
 * Pure functions, so they can be tested without the page.
 */
import { createEmptyCard, fsrs, generatorParameters, Rating, State, type Card as FsrsCard } from 'ts-fsrs';

const DAY = 86_400_000;
/** Gaps used by the old Leitner boxes, kept only to convert saved progress */
const LEITNER_GAP_DAYS = [0, 1, 3, 7, 14] as const;

/** A card as saved on the device. Dates are epoch ms so the JSON stays simple. */
export type Card = {
  /** ts-fsrs state: 0 new, 1 learning, 2 review, 3 relearning */
  state: State;
  /** Epoch ms when the question should next be asked */
  due: number;
  last_review?: number;
  stability: number;
  difficulty: number;
  elapsed_days: number;
  scheduled_days: number;
  learning_steps: number;
  reps: number;
  lapses: number;
};

const scheduler = fsrs(generatorParameters({ enable_fuzz: false }));

function toFsrs(card: Card): FsrsCard {
  return {
    ...card,
    due: new Date(card.due),
    last_review: card.last_review === undefined ? undefined : new Date(card.last_review),
  };
}

function fromFsrs(card: FsrsCard): Card {
  return {
    state: card.state,
    due: card.due.getTime(),
    last_review: card.last_review?.getTime(),
    stability: card.stability,
    difficulty: card.difficulty,
    elapsed_days: card.elapsed_days,
    scheduled_days: card.scheduled_days,
    learning_steps: card.learning_steps,
    reps: card.reps,
    lapses: card.lapses,
  };
}

export function gradeCard(card: Card | undefined, correct: boolean, now: number): Card {
  const base = card ? toFsrs(card) : createEmptyCard(new Date(now));
  const { card: next } = scheduler.next(base, new Date(now), correct ? Rating.Good : Rating.Again);
  return fromFsrs(next);
}

/** Converts a card saved by the old Leitner boxes ({ box, due, missed }) to FSRS. */
export function migrateLegacyCard(old: { box: number; due: number; missed: boolean }): Card {
  const stability = Math.max(1, LEITNER_GAP_DAYS[Math.min(5, Math.max(1, old.box)) - 1]);
  return {
    state: old.missed ? State.Relearning : State.Review,
    due: old.due,
    last_review: old.due - stability * DAY,
    stability,
    difficulty: 5,
    elapsed_days: 0,
    scheduled_days: stability,
    learning_steps: 0,
    reps: old.box,
    lapses: old.missed ? 1 : 0,
  };
}

export const isDue = (card: Card | undefined, now: number): boolean => !card || card.due <= now;
