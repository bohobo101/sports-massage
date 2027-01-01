import { lessonDataNow } from './index';
import type { Lesson } from './types';

export type Hit = { lesson: Lesson; module: string; where?: string; score: number };

const clean = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘*]/g, '');
/** Built once, from the lesson data, the first time a search runs after it has loaded. */
let INDEX: ReturnType<typeof buildIndex> | null = null;
function buildIndex() {
  const data = lessonDataNow();
  if (!data) return [];
  return data.LESSONS.map((lesson) => {
    const module = data.MODULES.find((m) => m.number === lesson.module)?.title ?? '';
    return {
      lesson, module, title: clean(lesson.title), moduleText: clean(module),
      sections: lesson.sections.map((s) => ({ heading: s.heading, h: clean(s.heading), text: clean([...s.paragraphs, s.memoryAid?.title, s.memoryAid?.text, s.onTheCouch].filter(Boolean).join(' ')) })),
    };
  });
}

/** Find lessons by title, module, section heading or text. Every word typed must be found. Titles come first, then headings, then text. */
export function searchLessons(query: string): Hit[] {
  const words = clean(query).split(/\s+/).filter((w) => w.length > 1);
  if (!words.length) return [];
  if (!INDEX || INDEX.length === 0) INDEX = buildIndex();
  const hits: Hit[] = [];
  for (const e of INDEX) {
    const all = (t: string) => words.every((w) => t.includes(w));
    const heading = e.sections.find((s) => all(s.h));
    const text = e.sections.find((s) => all(`${s.h} ${s.text}`));
    const score = all(e.title) ? 4 : all(`${e.title} ${e.moduleText}`) ? 3 : heading ? 2 : text ? 1 : 0;
    if (score) hits.push({ lesson: e.lesson, module: e.module, where: score > 2 ? undefined : (heading ?? text)?.heading, score });
  }
  return hits.sort((a, b) => b.score - a.score);
}
