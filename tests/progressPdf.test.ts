import { describe, expect, it } from 'vitest';
import { loadLessonData } from '../src/lessons';
const { LESSONS, MODULES } = await loadLessonData();
import { buildProgressPdf, plainAscii, progressLines, wrap } from '../src/lessons/progressPdf';

const text = (b: Uint8Array) => new TextDecoder('latin1').decode(b);

describe('progress PDF', () => {
  it('keeps text to plain ASCII and wraps at word boundaries', () => {
    expect(plainAscii('Don’t — stop')).toBe("Don't - stop");
    expect(wrap('aaa bbb ccc', 7)).toEqual(['aaa bbb', 'ccc']);
  });

  it('lists each lesson with its status and score', () => {
    const first = LESSONS[0];
    const lines = progressLines(LESSONS, { [first.id]: { score: 4, total: 4, passed: true, at: 0 } }, '14 December 2026', MODULES).map((l) => l.text).join('\n');
    expect(lines).toContain('Passed 1 of ' + LESSONS.length + ' lessons');
    expect(lines).toContain(`${first.code} ${first.title}: Passed, score 4 of 4`);
    expect(lines).toContain('Printed on 14 December 2026');
  });

  it('builds a valid PDF whose cross-reference offsets point at each object', () => {
    const pdf = text(buildProgressPdf(progressLines(LESSONS, {}, '14 December 2026', MODULES)));
    expect(pdf.startsWith('%PDF-1.4')).toBe(true);
    expect(pdf.trimEnd().endsWith('%%EOF')).toBe(true);
    const start = Number(/startxref\n(\d+)/.exec(pdf)![1]);
    expect(pdf.slice(start, start + 4)).toBe('xref');
    const entries = [...pdf.slice(start).matchAll(/^(\d{10}) 00000 n $/gm)].map((m) => Number(m[1]));
    expect(entries.length).toBeGreaterThan(4);
    for (const off of entries) expect(/^\d+ 0 obj/.test(pdf.slice(off))).toBe(true);
    expect(pdf).toContain('Sports Massage Anatomy: learning progress');
  });
});
