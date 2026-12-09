/**
 * Ko-fi support rules (PLAYBOOK section 5). Everything stays in this browser's storage; nothing is sent anywhere.
 *
 * Passive links (footer, account settings) always show.
 * The timed card shows only when ALL of these hold:
 * - at least one completed action (a lesson, a session, a save)
 * - not already shown this session
 * - at least 14 days since it was last shown
 * - shown fewer than 5 times ever
 * - no Ko-fi click in the last 60 days
 * - the person has not said they donated
 * Callers must also hold it back during a task, quiz or sign-in, and while the cookie bar is showing.
 */
export const KOFI_PAGE = 'https://ko-fi.com/afterdarkdesigns';
export const kofiUrl = (ref: string, base = KOFI_PAGE): string =>
  `${base}${base.includes('?') ? '&' : '?'}ref=${encodeURIComponent(ref)}`;

export const RULES = { minActions: 1, gapDays: 14, maxShows: 5, silenceAfterClickDays: 60 } as const;
const DAY = 86_400_000;

export interface KofiState {
  shows: number;
  lastShownAt: number | null;
  lastClickAt: number | null;
  donated: boolean;
}
export const emptyState = (): KofiState => ({ shows: 0, lastShownAt: null, lastClickAt: null, donated: false });

/** Pure decision, so it can be tested. */
export function canShowCard(s: KofiState, actionsDone: number, shownThisSession: boolean, now = Date.now()): boolean {
  if (s.donated || shownThisSession) return false;
  if (actionsDone < RULES.minActions) return false;
  if (s.shows >= RULES.maxShows) return false;
  if (s.lastShownAt !== null && now - s.lastShownAt < RULES.gapDays * DAY) return false;
  if (s.lastClickAt !== null && now - s.lastClickAt < RULES.silenceAfterClickDays * DAY) return false;
  return true;
}

// Storage helpers. Storage can be blocked: the app must still work, so failures are ignored.
const KEY = 'kit:kofi';
const SESSION_KEY = 'kit:kofi-shown-this-session';

export function load(): KofiState {
  try { return { ...emptyState(), ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }; } catch { return emptyState(); }
}
function save(s: KofiState): void {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* blocked: the card may show again */ }
}
export function shownThisSession(): boolean {
  try { return sessionStorage.getItem(SESSION_KEY) === '1'; } catch { return false; }
}
export function recordShown(now = Date.now()): void {
  const s = load();
  save({ ...s, shows: s.shows + 1, lastShownAt: now });
  try { sessionStorage.setItem(SESSION_KEY, '1'); } catch { /* ignore */ }
}
export function recordClick(now = Date.now()): void { save({ ...load(), lastClickAt: now }); }
export function recordDonated(): void { save({ ...load(), donated: true }); }

/** Wording (cello). The ☕ is decorative: render it with aria-hidden. */
export const WORDING = {
  footer: 'Free, no ads, made by Becks',
  footerLink: 'Buy Becks a cuppa',
  cardButton: 'Treat Becks to a cup of tea',
  dismiss: 'I can’t afford it right now',
  donated: 'I’ve already donated',
  newTab: ' (opens Ko-fi in a new tab)',
} as const;
