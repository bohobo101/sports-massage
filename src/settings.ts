import { useSyncExternalStore } from 'react';

/**
 * Accessibility settings, kept per device (PLAYBOOK section 8). Defaults live here and nowhere else.
 * Screen-reader labels on the diagrams are always on: they are not a setting.
 */
export type Settings = {
  /** Atkinson Hyperlegible, wider letter and word spacing, warm low-glare background */
  dyslexia: boolean;
  /** Stripes and dots on diagram highlights as well as colour */
  patterns: boolean;
  /** Speak a muscle's facts when it is tapped (screen readers already read them) */
  readAloud: boolean;
  /** Mark muscles that cross two joints */
  biarticular: boolean;
  /** Use the playful 'drama queen' name alongside 'biarticular' */
  dramaQueens: boolean;
};

export const DEFAULTS: Settings = { dyslexia: false, patterns: true, readAloud: false, biarticular: false, dramaQueens: false };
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
  root.dataset.patterns = String(s.patterns);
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
