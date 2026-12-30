import { describe, expect, it } from 'vitest';
import { LESSONS } from '../src/lessons';
import { scaleTotals, sectionCounts } from '../src/lessons/scale';

describe('course scale', () => {
  it('section counts add up to the lesson data', () => {
    const sections = sectionCounts();
    expect(sections.reduce((n, s) => n + s.lessons, 0)).toBe(LESSONS.length);
    expect(scaleTotals().lessons).toBe(LESSONS.length);
    expect(scaleTotals().questions).toBe(LESSONS.reduce((n, l) => n + l.questions.length, 0));
  });
});
