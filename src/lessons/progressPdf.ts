import { APP_NAME } from '../config';
import { PASS_MARK } from './index';
import type { Lesson, Module } from './types';
import type { QuizResult } from './store';

/**
 * Builds a plain, text-only PDF of the learner's progress, to share with a teacher.
 * Made in the browser with no library: Helvetica, A4, black text, no images.
 * Nothing is sent anywhere; the caller saves the file on this device.
 */

const PAGE_W = 595;
const PAGE_H = 842;
const MARGIN = 56;
const LEAD = 15;
const WRAP = 84;

/** PDF text in Helvetica can only hold plain ASCII here, so curly quotes and dashes are tidied first. */
export function plainAscii(s: string): string {
  return s
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, '-')
    .replace(/[^\x20-\x7E]/g, '');
}

/** Breaks text into lines of at most `width` characters, at spaces. */
export function wrap(text: string, width = WRAP): string[] {
  const words = plainAscii(text).split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    if (!line) line = w;
    else if (line.length + 1 + w.length <= width) line += ' ' + w;
    else { lines.push(line); line = w; }
  }
  if (line) lines.push(line);
  return lines.length ? lines : [''];
}

type Line = { text: string; bold?: boolean; size?: number; gap?: number };

export function progressLines(lessons: Lesson[], quizzes: Record<string, QuizResult>, date: string, modules: Module[]): Line[] {
  const out: Line[] = [];
  const add = (text: string, opts: Omit<Line, 'text'> = {}) => { for (const t of wrap(text)) out.push({ text: t, ...opts }); };
  const done = lessons.filter((l) => quizzes[l.id]?.passed).length;

  add(`${APP_NAME}: learning progress`, { bold: true, size: 16, gap: 6 });
  add(`Printed on ${date}`, { gap: 10 });
  add(`Passed ${done} of ${lessons.length} lessons. The pass mark for each check is ${Math.round(PASS_MARK * 100)} per cent.`, { gap: 12 });
  add('Each lesson ends with a check. "Passed" means the last check met the pass mark. "Not yet" means it was taken but not passed. "Not started" means no check has been taken on this device.', { gap: 12 });

  for (const mod of modules) {
    const group = lessons.filter((l) => l.module === mod.number);
    if (!group.length) continue;
    add(`Module ${mod.number}: ${mod.title}`, { bold: true, size: 12, gap: 6 });
    for (const l of group) {
      const r = quizzes[l.id];
      const status = !r ? 'Not started' : r.passed ? 'Passed' : 'Not yet';
      const score = r ? `score ${r.score} of ${r.total}` : 'no score';
      add(`${l.code} ${l.title}: ${status}, ${score}`);
    }
  }
  return out;
}

/** Lays the lines onto A4 pages and returns the complete PDF file as bytes. */
export function buildProgressPdf(lines: Line[]): Uint8Array {
  const usable = PAGE_H - MARGIN * 2 - 20;
  const pages: string[][] = [[]];
  let used = 0;
  for (const line of lines) {
    const size = line.size ?? 11;
    const step = size + LEAD * 0.5 + (line.gap ?? 0);
    if (used + step > usable && pages[pages.length - 1].length) { pages.push([]); used = 0; }
    const y = PAGE_H - MARGIN - used - size;
    const font = line.bold ? 'F2' : 'F1';
    const esc = line.text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
    pages[pages.length - 1].push(`BT /${font} ${size} Tf ${MARGIN} ${y} Td (${esc}) Tj ET`);
    used += step;
  }

  // Object numbers: 1 catalog, 2 pages tree, 3 Helvetica, 4 Helvetica-Bold, then a page and a content stream per page.
  const objects: string[] = [];
  const pageIds = pages.map((_, i) => 5 + i * 2);
  objects[1] = '<< /Type /Catalog /Pages 2 0 R >>';
  objects[2] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pages.length} >>`;
  objects[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
  objects[4] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
  pages.forEach((content, i) => {
    const pageId = pageIds[i];
    const streamId = pageId + 1;
    const footer = `BT /F1 9 Tf ${MARGIN} ${MARGIN - 20} Td (Page ${i + 1} of ${pages.length}) Tj ET`;
    const body = [...content, footer].join('\n');
    objects[pageId] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${streamId} 0 R >>`;
    objects[streamId] = `<< /Length ${body.length} >>\nstream\n${body}\nendstream`;
  });

  let file = '%PDF-1.4\n';
  const offsets: number[] = [];
  for (let id = 1; id < objects.length; id++) {
    if (!objects[id]) continue;
    offsets[id] = file.length;
    file += `${id} 0 obj\n${objects[id]}\nendobj\n`;
  }
  const xref = file.length;
  let table = `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for (let id = 1; id < objects.length; id++) {
    table += offsets[id] !== undefined ? `${String(offsets[id]).padStart(10, '0')} 00000 n \n` : '0000000000 65535 f \n';
  }
  file += table;
  file += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return new TextEncoder().encode(file);
}

/** Today's date in UK English, for example 14 December 2026. */
export function ukDate(d = new Date()): string {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}
