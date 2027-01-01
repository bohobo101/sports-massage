import { describe, expect, it } from 'vitest';
import { loadLessonData } from '../src/lessons';
const { LESSONS, MODULES } = await loadLessonData();
import { scaleTotals, sectionCounts } from '../src/lessons/scale';

describe('course scale', () => {
  it('section counts add up to the lesson data', () => {
    const sections = sectionCounts(LESSONS, MODULES);
    expect(sections.reduce((n, s) => n + s.lessons, 0)).toBe(LESSONS.length);
    expect(scaleTotals(LESSONS, MODULES).lessons).toBe(LESSONS.length);
    expect(scaleTotals(LESSONS, MODULES).questions).toBe(LESSONS.reduce((n, l) => n + l.questions.length, 0));
  });
});
