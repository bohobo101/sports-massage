import type { Lesson, Module, Question } from './types';
import { useEffect, useState } from 'react';

export type LessonData = { LESSONS: Lesson[]; MODULES: Module[] };

let loaded: LessonData | null = null;

/** The lesson text and module list, loaded once on first use. Pages show a short wait until it arrives. */
export function loadLessonData(): Promise<LessonData> {
  if (loaded) return Promise.resolve(loaded);
  return import('./content').then((m) => {
    loaded = { LESSONS: m.LESSONS, MODULES: m.MODULES };
    return loaded;
  });
}

/** The lesson data if it has already loaded, otherwise null. Synchronous, for code that runs after a load. */
export const lessonDataNow = (): LessonData | null => loaded;

/** Hook: the lesson data once loaded, otherwise null. Starts the load on first use. */
export function useLessonData(): LessonData | null {
  const [data, setData] = useState<LessonData | null>(loaded);
  useEffect(() => {
    if (data) return;
    let live = true;
    loadLessonData().then((d) => { if (live) setData(d); });
    return () => { live = false; };
  }, [data]);
  return data;
}

export const lessonById = (id: string, lessons: Lesson[]): Lesson | undefined => lessons.find((l) => l.id === id);

export const questionById = (id: string, lessons: Lesson[]): { question: Question; lesson: Lesson } | undefined => {
  for (const lesson of lessons) {
    const question = lesson.questions.find((q) => q.id === id);
    if (question) return { question, lesson };
  }
  return undefined;
};

/** Pass mark for a lesson check. B3x chose 75% on 22 Dec 2026 instead of the playbook's 80%, because most checks have four questions and 80% meant getting all four right. */
export const PASS_MARK = 0.75;
export const passed = (score: number, total: number): boolean => score / total >= PASS_MARK;
