import type { Lesson, Module, Question } from './types';
import { useEffect, useState } from 'react';
import { useLang } from '../kit-shared/components/Language';
import type { Lang } from '../kit-shared/lib/lang';
import { loadLessonTranslations, localiseLessons } from './localise';

export type LessonData = { LESSONS: Lesson[]; MODULES: Module[] };

let loaded: LessonData | null = null;
const byLang = new Map<Lang, Promise<LessonData>>();
const readyLang = new Map<Lang, LessonData>();

/** The English lesson text and module list, loaded once on first use. Pages show a short wait until it arrives. */
function loadEnglish(): Promise<LessonData> {
  if (loaded) return Promise.resolve(loaded);
  return import('./content').then((m) => {
    loaded = { LESSONS: m.LESSONS, MODULES: m.MODULES };
    return loaded;
  });
}

/** The lesson text in one language: English with any translated fields applied (content/README.md). Cached per language. */
export function loadLessonData(lang: Lang = 'en'): Promise<LessonData> {
  if (lang === 'en') return loadEnglish();
  let pending = byLang.get(lang);
  if (!pending) {
    pending = Promise.all([loadEnglish(), loadLessonTranslations(lang)]).then(([base, overrides]) => {
      const value = { LESSONS: localiseLessons(base.LESSONS, overrides), MODULES: base.MODULES };
      readyLang.set(lang, value);
      return value;
    });
    byLang.set(lang, pending);
  }
  return pending;
}

/** The English lesson data if it has already loaded, otherwise null. Synchronous, for code that runs after a load. */
export const lessonDataNow = (): LessonData | null => loaded;

/** Hook: the lesson data for the learner's language once loaded, otherwise null. Starts the load on first use. */
export function useLessonData(): LessonData | null {
  const lang = useLang();
  const [data, setData] = useState<{ lang: Lang; value: LessonData } | null>(() => {
    const value = lang === 'en' ? loaded : readyLang.get(lang) ?? null;
    return value ? { lang, value } : null;
  });
  useEffect(() => {
    let live = true;
    loadLessonData(lang).then((value) => { if (live) setData({ lang, value }); });
    return () => { live = false; };
  }, [lang]);
  return data && data.lang === lang ? data.value : null;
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
