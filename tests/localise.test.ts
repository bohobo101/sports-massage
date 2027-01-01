import { describe, expect, it } from 'vitest';
import { localiseLessons } from '../src/lessons/localise';
import type { Lesson } from '../src/lessons/types';

const lesson: Lesson = {
  id: 'm1-l1', module: 1, code: '1.1', title: 'Position', minutes: 10, reviewed: true, sources: [{ title: 'S', url: 'https://example.com' }],
  sections: [{ id: 's1', heading: 'Pose', paragraphs: ['One.', 'Two.'], simpler: 'Plain.' }],
  questions: [{ id: 'q1', prompt: 'Which?', options: ['A', 'B'], answer: 1, explanation: 'Because.' }],
};

describe('localiseLessons(): English fills every gap', () => {
  it('returns the same lessons when there is no translation', () => {
    expect(localiseLessons([lesson], new Map())).toEqual([lesson]);
  });

  it('applies translated text and keeps English for missing fields', () => {
    const out = localiseLessons([lesson], new Map([['m1-l1', {
      title: 'Posición', sections: [{ id: 's1', heading: 'Postura' }], questions: [{ id: 'q1', prompt: '¿Cuál?', options: ['', 'Bee'] }],
    }]]));
    expect(out[0].title).toBe('Posición');
    expect(out[0].sections[0].heading).toBe('Postura');
    expect(out[0].sections[0].paragraphs).toEqual(['One.', 'Two.']);
    expect(out[0].questions[0].prompt).toBe('¿Cuál?');
    expect(out[0].questions[0].options).toEqual(['A', 'Bee']);
  });

  it('never changes the answer index, ids or sources', () => {
    const out = localiseLessons([lesson], new Map([['m1-l1', { answer: 0, module: 9, sources: [], code: '9.9' }]]));
    expect(out[0].questions[0].answer).toBe(1);
    expect(out[0].module).toBe(1);
    expect(out[0].code).toBe('1.1');
    expect(out[0].sources).toEqual(lesson.sources);
  });
});
