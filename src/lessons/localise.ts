import type { Lang } from '../kit-shared/lib/lang';
import type { Lesson } from './types';

/**
 * Translated lesson text (see content/README.md). Each file holds only the lessons and fields it translates.
 * Anything missing falls back to the English in src/lessons/module-NN.ts, so a gap never breaks a lesson.
 */
type Override = Record<string, unknown>;
type TranslationFile = { lessons?: Override[] };

const files = import.meta.glob<TranslationFile>('../../content/*/module-*.json', { import: 'default' });

/** Fields a translator never changes: the structure, the sources and the answer index. */
const LOCKED = new Set(['id', 'module', 'code', 'minutes', 'reviewed', 'sources', 'answer']);

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Lists of objects match by `id`; other lists match by position. Empty strings and missing items keep the English. */
function merge(base: unknown, over: unknown): unknown {
  if (over === undefined || over === null || over === '') return base;
  if (typeof base === 'string') return typeof over === 'string' ? over : base;
  if (Array.isArray(base)) {
    if (!Array.isArray(over)) return base;
    return base.map((item, i) => {
      if (isObject(item) && typeof item.id === 'string') {
        const match = over.find((o) => isObject(o) && o.id === item.id);
        return match ? merge(item, match) : item;
      }
      return merge(item, over[i]);
    });
  }
  if (isObject(base) && isObject(over)) {
    const out: Record<string, unknown> = { ...base };
    for (const key of Object.keys(over)) {
      if (LOCKED.has(key)) continue;
      out[key] = merge(base[key], over[key]);
    }
    return out;
  }
  return base;
}

/** Loads every translated module for one language. English (and unknown languages) return no overrides. */
export async function loadLessonTranslations(lang: Lang): Promise<Map<string, Override>> {
  const overrides = new Map<string, Override>();
  if (lang === 'en') return overrides;
  const paths = Object.keys(files).filter((p) => p.includes(`/content/${lang}/`));
  const loaded = await Promise.all(paths.map((p) => files[p]()));
  for (const file of loaded) {
    for (const lesson of file?.lessons ?? []) {
      if (typeof lesson.id === 'string') overrides.set(lesson.id, lesson);
    }
  }
  return overrides;
}

/** The lessons with any translated fields applied. Lessons with no translation are returned as they are. */
export function localiseLessons(lessons: Lesson[], overrides: Map<string, Override>): Lesson[] {
  if (overrides.size === 0) return lessons;
  return lessons.map((lesson) => {
    const over = overrides.get(lesson.id);
    return over ? (merge(lesson, over) as Lesson) : lesson;
  });
}
