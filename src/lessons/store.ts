import { useSyncExternalStore } from 'react';
import { gradeCard, migrateLegacyCard, type Card } from './srs';

/**
 * Learning progress, kept on this device in localStorage (key sm:learning).
 * Nothing is sent anywhere. No streaks, reminders or notifications (PLAYBOOK section 15).
 */
export type Vote = 'up' | 'down' | null;
export type Explanation = { vote: Vote; why?: string; wantedSimpler?: boolean };
export type QuizResult = { score: number; total: number; passed: boolean; at: number };

export type LearningState = {
  /** Keyed by section id */
  explanations: Record<string, Explanation>;
  /** Keyed by lesson id */
  quizzes: Record<string, QuizResult>;
  /** Keyed by question id */
  cards: Record<string, Card>;
  /** Keyed by lesson id: when it was first opened. Gives the first mark. */
  opened: Record<string, number>;
  /** Keyed by lesson id: how many times its check was taken all the way through. Gives marks 2 and 3. */
  runs: Record<string, number>;
  /** The lesson opened last, so the app can take the learner straight back. */
  last?: string;
};

const KEY = 'sm:learning';
const EMPTY: LearningState = { explanations: {}, quizzes: {}, cards: {}, opened: {}, runs: {} };
const listeners = new Set<() => void>();
let cache: LearningState | null = null;

export function readLearning(): LearningState {
  if (cache) return cache;
  let saved: Partial<LearningState> = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) ?? '{}') ?? {}; } catch { /* broken value: start fresh */ }
  const cards: Record<string, Card> = {};
  for (const [id, c] of Object.entries(saved.cards ?? {})) {
    // Saved before FSRS: the old Leitner shape has a `box` field
    cards[id] = 'box' in c ? migrateLegacyCard(c as unknown as { box: number; due: number; missed: boolean }) : c as Card;
  }
  cache = { explanations: saved.explanations ?? {}, quizzes: saved.quizzes ?? {}, cards, opened: saved.opened ?? {}, runs: saved.runs ?? {}, last: saved.last };
  return cache;
}

function write(next: LearningState) {
  cache = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage full or blocked: keep it in memory */ }
  listeners.forEach((l) => l());
}

export function updateExplanation(sectionId: string, change: Partial<Explanation>): void {
  const s = readLearning();
  const prev = s.explanations[sectionId] ?? { vote: null };
  write({ ...s, explanations: { ...s.explanations, [sectionId]: { ...prev, ...change } } });
}

export function recordQuiz(lessonId: string, result: QuizResult, answers: { questionId: string; correct: boolean }[], now = Date.now()): void {
  const s = readLearning();
  const cards = { ...s.cards };
  for (const a of answers) cards[a.questionId] = gradeCard(cards[a.questionId], a.correct, now);
  write({ ...s, quizzes: { ...s.quizzes, [lessonId]: result }, cards, runs: { ...s.runs, [lessonId]: (s.runs[lessonId] ?? 0) + 1 } });
}

/** Note that a lesson was opened. Writes only when something changes. */
export function markOpened(lessonId: string, now = Date.now()): void {
  const s = readLearning();
  if (s.opened[lessonId] && s.last === lessonId) return;
  write({ ...s, opened: { ...s.opened, [lessonId]: s.opened[lessonId] ?? now }, last: lessonId });
}

/** Lesson marks: 1 opened, 2 check taken all the way through, 3 taken all the way through twice. */
export function lessonMarks(s: Pick<LearningState, 'opened' | 'runs' | 'quizzes'>, lessonId: string): 0 | 1 | 2 | 3 {
  const runs = s.runs[lessonId] ?? (s.quizzes[lessonId] ? 1 : 0);
  if (runs >= 2) return 3;
  if (runs >= 1) return 2;
  return s.opened[lessonId] ? 1 : 0;
}

/** Answer a question again from the review page. */
export function recordReview(questionId: string, correct: boolean, now = Date.now()): void {
  const s = readLearning();
  write({ ...s, cards: { ...s.cards, [questionId]: gradeCard(s.cards[questionId], correct, now) } });
}

export function useLearning(): LearningState {
  return useSyncExternalStore(
    (l) => { listeners.add(l); return () => { listeners.delete(l); }; },
    readLearning,
    () => EMPTY,
  );
}

/** For tests only. */
export function resetLearningCache(): void { cache = null; }
