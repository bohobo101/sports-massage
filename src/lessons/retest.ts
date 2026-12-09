import type { Lesson, Question } from './types';

/**
 * "Test me again" (PLAYBOOK section 15). A retest asks the questions missed last time, in a new wording
 * where the question has one, plus other questions from the same module. Answer positions are shuffled
 * so the learner has to know the answer, not remember where it was.
 */
export type Random = () => number;

export function shuffle<T>(items: readonly T[], rand: Random = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Same question with its options in a new order. The right answer moves with its words. */
export function reorderOptions(q: Question, rand: Random = Math.random): Question {
  const order = shuffle(q.options.map((_, i) => i), rand);
  return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
}

/** A new wording of a question, if the content has one. The id stays the same so spaced review still tracks the idea. */
function pickWording(q: Question, rand: Random): Question {
  if (!q.variants?.length) return q;
  const v = q.variants[Math.floor(rand() * q.variants.length)];
  return { ...q, ...v, id: q.id };
}

/**
 * Build a retest from the questions missed (by id) in the last check.
 * Missed questions come first in the pool, then other questions from the lesson, then the rest of the module.
 */
export function buildRetest(lesson: Lesson, missedIds: string[], modulePool: Lesson[], rand: Random = Math.random): Question[] {
  const size = lesson.questions.length;
  const everyQuestion = modulePool.flatMap((l) => l.questions);
  const missed = everyQuestion.filter((q) => missedIds.includes(q.id)).map((q) => pickWording(q, rand));
  const ownOthers = shuffle(lesson.questions.filter((q) => !missedIds.includes(q.id)), rand);
  const moduleOthers = shuffle(
    modulePool.filter((l) => l.id !== lesson.id).flatMap((l) => l.questions).filter((q) => !missedIds.includes(q.id)),
    rand,
  );
  const extra = [...ownOthers, ...moduleOthers].slice(0, Math.max(0, size - missed.length)).map((q) => pickWording(q, rand));
  return shuffle([...missed, ...extra], rand).map((q) => reorderOptions(q, rand));
}
