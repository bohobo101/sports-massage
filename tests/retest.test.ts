import { describe, expect, it } from 'vitest';
import { buildRetest, reorderOptions } from '../src/lessons/retest';
import { loadLessonData } from '../src/lessons';
const { LESSONS } = await loadLessonData();
import type { Lesson } from '../src/lessons/types';

const lesson = LESSONS.find((l) => l.questions.length >= 2) as Lesson;
const pool = LESSONS.filter((l) => l.module === lesson.module);
const seeded = (seed: number) => () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };

describe('buildRetest', () => {
  it('includes every missed question id and keeps the lesson size', () => {
    const missed = [lesson.questions[0].id];
    const next = buildRetest(lesson, missed, pool, seeded(3));
    expect(next.map((q) => q.id)).toContain(missed[0]);
    expect(next.length).toBe(lesson.questions.length);
    expect(new Set(next.map((q) => q.id)).size).toBe(next.length);
  });

  it('keeps the right answer pointing at the same words', () => {
    const q = lesson.questions[0];
    const shuffled = reorderOptions(q, seeded(7));
    expect(shuffled.options[shuffled.answer]).toBe(q.options[q.answer]);
    expect([...shuffled.options].sort()).toEqual([...q.options].sort());
  });

  it('still builds a retest when nothing was missed', () => {
    const next = buildRetest(lesson, [], pool, seeded(11));
    expect(next.length).toBe(lesson.questions.length);
  });
});
