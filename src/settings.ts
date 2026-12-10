import { useSyncExternalStore } from 'react';

/**
 * Accessibility settings, kept per device (PLAYBOOK section 8). Defaults live here and nowhere else.
 * Stripes or dots on highlights, biarticular marking, nicknames and screen-reader labels are always on: they are not settings.
 * Old saved values for removed settings are ignored by readSettings.
 */
export type Settings = {
  /** Atkinson Hyperlegible and wider letter and word spacing */
  dyslexia: boolean;
  /** Speak a muscle's facts when it is tapped (screen readers already read them) */
  readAloud: boolean;
  /** Teachers only: show the Teacher feedback button. Off hides it so the app can be seen as a learner sees it. */
  teacherMode: boolean;
};

export const DEFAULTS: Settings = { dyslexia: false, readAloud: false, teacherMode: true };
const KEY = 'sm:settings';
const listeners = new Set<() => void>();
let current: Settings | null = null;

export function readSettings(): Settings {
  if (current) return current;
  let saved: Partial<Settings> = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) ?? '{}') ?? {}; } catch { /* broken value: use defaults */ }
  const merged = { ...DEFAULTS };
  for (const k of Object.keys(DEFAULTS) as (keyof Settings)[]) if (typeof saved[k] === 'boolean') merged[k] = saved[k] as boolean;
  current = merged;
  return current;
}

/** Mirror the page-wide settings onto <html> so CSS can react before React renders. */
export function applySettings(s: Settings = readSettings()): void {
  const root = document.documentElement;
  root.dataset.dyslexia = String(s.dyslexia);
}

export function updateSettings(change: Partial<Settings>): void {
  current = { ...readSettings(), ...change };
  try { localStorage.setItem(KEY, JSON.stringify(current)); } catch { /* storage full or blocked: keep it for this visit */ }
  applySettings(current);
  listeners.forEach((l) => l());
}

/** For tests: forget the cached copy so the next read comes from storage. */
export function resetSettingsCache(): void { current = null; }

export function useSettings(): Settings {
  return useSyncExternalStore(
    (l) => { listeners.add(l); return () => { listeners.delete(l); }; },
    readSettings,
    () => DEFAULTS,
  );
}
