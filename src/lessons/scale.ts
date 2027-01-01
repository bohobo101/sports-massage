import type { Lesson, Module } from './types';

/** Counts for the scale display. Every number is computed from the lesson, muscle and memory aid data. */
export type SectionCount = { number: number; title: string; lessons: number; questions: number };

export function sectionCounts(lessons: Lesson[], modules: Module[]): SectionCount[] {
  return modules.map((m) => {
    const inModule = m.lessons.map((id) => lessons.find((l) => l.id === id)).filter((l): l is Lesson => Boolean(l));
    return {
      number: m.number,
      title: m.title,
      lessons: inModule.length,
      questions: inModule.reduce((sum, l) => sum + l.questions.length, 0),
    };
  });
}

export function scaleTotals(lessons: Lesson[], modules: Module[]) {
  const sections = sectionCounts(lessons, modules);
  return {
    sections: sections.length,
    lessons: lessons.length,
    questions: sections.reduce((sum, s) => sum + s.questions, 0),
  };
}
