import { describe, expect, it } from 'vitest';
import { plain } from '../lib/text';

describe('plain(): no closing full stop on words and short phrases', () => {
  it('drops it from a word or short phrase', () => {
    expect(plain('Shoulder.')).toBe('Shoulder');
    expect(plain('Lesson done.')).toBe('Lesson done');
  });
  it('keeps question and exclamation marks', () => {
    expect(plain('Ready?')).toBe('Ready?');
    expect(plain('Nice work!')).toBe('Nice work!');
  });
  it('keeps full stops in longer sentences and multiple sentences', () => {
    expect(plain('The trapezius is a large muscle that moves and supports the shoulder blade.')).toMatch(/\.$/);
    expect(plain('Done. Next one.')).toBe('Done. Next one.');
  });
  it('keeps ellipses', () => {
    expect(plain('Loading…')).toBe('Loading…');
  });
});
