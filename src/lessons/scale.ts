import { LESSONS, MODULES, lessonById } from './index';

/** Counts for the scale display. Every number is computed from the lesson, muscle and memory aid data. */
export type SectionCount = { number: number; title: string; lessons: number; questions: number };

export function sectionCounts(): SectionCount[] {
  return MODULES.map((m) => {
    const lessons = m.lessons.map((id) => lessonById(id)).filter((l): l is NonNullable<typeof l> => Boolean(l));
    return {
      number: m.number,
      title: m.title,
      lessons: lessons.length,
      questions: lessons.reduce((sum, l) => sum + l.questions.length, 0),
    };
  });
}

export function scaleTotals() {
  const sections = sectionCounts();
  return {
    sections: sections.length,
    lessons: LESSONS.length,
    questions: sections.reduce((sum, s) => sum + s.questions, 0),
  };
}
