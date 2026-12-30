import { describe, expect, it } from 'vitest';
import { lessonMarks } from '../src/lessons/store';

const q = { score: 3, total: 4, passed: true, at: 1 };
describe('lessonMarks', () => {
  it('is 0 before a lesson is opened', () => expect(lessonMarks({ opened: {}, runs: {}, quizzes: {} }, 'a')).toBe(0));
  it('is 1 once opened', () => expect(lessonMarks({ opened: { a: 1 }, runs: {}, quizzes: {} }, 'a')).toBe(1));
  it('is 2 after one run, and for older saves with only a quiz result', () => {
    expect(lessonMarks({ opened: { a: 1 }, runs: { a: 1 }, quizzes: { a: q } }, 'a')).toBe(2);
    expect(lessonMarks({ opened: {}, runs: {}, quizzes: { a: q } }, 'a')).toBe(2);
  });
  it('is 3 after two runs', () => expect(lessonMarks({ opened: { a: 1 }, runs: { a: 2 }, quizzes: { a: q } }, 'a')).toBe(3));
});
