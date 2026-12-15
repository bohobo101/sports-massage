import { useSyncExternalStore } from 'react';

/**
 * Saved lessons and sections, kept on this device in localStorage (key sm:favourites).
 * Sign-in sync to users/{uid} is a follow-up; the Firestore rules already allow it.
 */
export type Favourites = { lessons: string[]; sections: string[] };
export type FavouriteKind = keyof Favourites;

const KEY = 'sm:favourites';
const EMPTY: Favourites = { lessons: [], sections: [] };
const listeners = new Set<() => void>();
let cache: Favourites | null = null;

const list = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);

export function readFavourites(): Favourites {
  if (cache) return cache;
  let saved: Partial<Record<FavouriteKind, unknown>> = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) ?? '{}') ?? {}; } catch { /* broken value: start empty */ }
  cache = { lessons: list(saved.lessons), sections: list(saved.sections) };
  return cache;
}

function write(next: Favourites) {
  cache = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage full or blocked: keep it in memory */ }
  listeners.forEach((l) => l());
}

/** Adds the id if it is not saved, removes it if it is. */
export function toggleFavourite(kind: FavouriteKind, id: string): void {
  const s = readFavourites();
  const has = s[kind].includes(id);
  write({ ...s, [kind]: has ? s[kind].filter((x) => x !== id) : [...s[kind], id] });
}

export function useFavourites(): Favourites {
  return useSyncExternalStore(
    (l) => { listeners.add(l); return () => { listeners.delete(l); }; },
    readFavourites,
    () => EMPTY,
  );
}

/** Section ids are only unique inside a lesson, so a saved section is stored as lessonId#sectionId. */
export const sectionKey = (lessonId: string, sectionId: string) => `${lessonId}#${sectionId}`;

/** For tests only. */
export function resetFavouritesCache(): void { cache = null; }
