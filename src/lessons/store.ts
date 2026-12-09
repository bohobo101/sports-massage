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
};

const KEY = 'sm:learning';
const EMPTY: LearningState = { explanations: {}, quizzes: {}, cards: {} };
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
  cache = { explanations: saved.explanations ?? {}, quizzes: saved.quizzes ?? {}, cards };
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
  write({ ...s, quizzes: { ...s.quizzes, [lessonId]: result }, cards });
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
