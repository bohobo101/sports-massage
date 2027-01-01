/**
 * Ko-fi support rules (PLAYBOOK section 5.10). Everything stays in this browser's storage; nothing is sent anywhere.
 *
 * Passive links (footer, account settings) always show.
 * The timed card shows only when ALL of these hold:
 * - 3 completed actions (a lesson, a session, a save) OR 15 minutes of active use in total across visits, whichever comes first
 * - not already shown this session
 * - at least 14 days since it was last shown
 * - shown fewer than 5 times ever
 * - no Ko-fi click in the last 60 days
 * - the person has not said they donated
 * Callers must also hold it back during a task, quiz or sign-in, and while the cookie bar is showing:
 * render the card only on the home page or a success screen (a calm moment).
 * Active use is counted by `startActiveTimer()` (call once at app start), only while the page is visible.
 */
export const KOFI_PAGE = 'https://ko-fi.com/afterdarkdesigns';
export const kofiUrl = (ref: string, base = KOFI_PAGE): string =>
  `${base}${base.includes('?') ? '&' : '?'}ref=${encodeURIComponent(ref)}`;


/**
 * Click counting without cookies or custom events (PLAYBOOK section 5.10).
 * Every Ko-fi link points at a tiny page in the app, `/tip/<spot>`. The page forwards to Ko-fi
 * (with `?ref=<spot>`) after a short pause, and Cloudflare Web Analytics counts it as a page view,
 * so each spot's clicks show up per path. Web only.
 */
export const TIP_SPOTS = ['card', 'footer', 'pill', 'support', 'menu'] as const;
export type TipSpot = (typeof TIP_SPOTS)[number];
export const tipPath = (spot: TipSpot): string => `/tip/${spot}`;
/** Gives the spot for a path such as `/tip/card` or `/tip/card/`, or null when it is not a tip page. */
export function tipSpotFromPath(pathname: string): TipSpot | null {
  const m = /^\/tip\/([a-z]+)\/?$/.exec(pathname);
  return m && (TIP_SPOTS as readonly string[]).includes(m[1]) ? (m[1] as TipSpot) : null;
}
/** Long enough for the Cloudflare beacon to send the page view before the browser leaves. */
export const REDIRECT_DELAY_MS = 600;

export const RULES = { minActions: 3, activeMinutes: 15, gapDays: 14, maxShows: 5, silenceAfterClickDays: 60 } as const;
const DAY = 86_400_000;

export interface KofiState {
  shows: number;
  lastShownAt: number | null;
  lastClickAt: number | null;
  donated: boolean;
  /** Total milliseconds the page has been visible and in use, across visits. */
  activeMs: number;
}
export const emptyState = (): KofiState => ({ shows: 0, lastShownAt: null, lastClickAt: null, donated: false, activeMs: 0 });

/** Pure decision, so it can be tested. */
export function canShowCard(s: KofiState, actionsDone: number, shownThisSession: boolean, now = Date.now()): boolean {
  if (s.donated || shownThisSession) return false;
  if (actionsDone < RULES.minActions && s.activeMs < RULES.activeMinutes * 60_000) return false;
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

/** The page view that counts each time the timed card is shown. No personal data, no cookies. */
export const SHOWN_PATH = '/shown/card';
/**
 * Makes one page view for `/shown/card` so Cloudflare Web Analytics can compare card views with `/tip/card` clicks.
 * Cloudflare counts SPA route changes made with pushState, so this pushes the path, then puts the address back as it was,
 * so the app and its router never see a different page. Web only; if the browser blocks it, nothing else changes.
 */
export function countCardView(): void {
  if (typeof window === 'undefined') return;
  try {
    const here = window.location.pathname + window.location.search + window.location.hash;
    window.history.pushState(window.history.state, '', SHOWN_PATH);
    window.history.replaceState(window.history.state, '', here);
  } catch { /* blocked: the view is not counted */ }
}

/** Adds active time. Pure storage step, so it can be tested. */
export function addActiveTime(ms: number): void { const s = load(); save({ ...s, activeMs: s.activeMs + ms }); }

const TICK = 5_000;
/** Counts active use: one tick every 5 seconds, only while the page is visible. Call once at app start. Returns a stop function. */
export function startActiveTimer(): () => void {
  if (typeof document === 'undefined') return () => {};
  const id = window.setInterval(() => { if (document.visibilityState === 'visible') addActiveTime(TICK); }, TICK);
  return () => window.clearInterval(id);
}

/** Keeps the ❤ on the same line as the last word. */
export const NBSP = '\u00a0';

/**
 * All Ko-fi wording, for every app. B3x approves every line (PLAYBOOK section 1).
 * The table in PLAYBOOK section 5.10 is made from this list: after a change, run `npm run playbook:wording`.
 * The ☕, 😔, 😇 and ❤ are decoration and live in the components, hidden from screen readers.
 */
export const WORDING = {
  /** Footer box. */
  footerHeading: 'Boost your good karma by leaving a tip',
  footer: 'Leave a £3 tip to help Becks cover the running costs and keep this app free for everyone.',
  footerLink: 'Leave a £3 tip',
  /** Pill under the first intro text. */
  pillLink: 'Free, no ads. Leave a £3 tip',
  /** Timed card. */
  heading: 'I hope you’re finding this app useful',
  cardBody: 'Hey there, I’m Becks. This app is free with no ads, so if you like it, a £3 tip helps Becks cover the running costs.',
  cardButton: 'Treat Becks to a cup of tea',
  dismiss: 'I can’t afford it right now',
  donated: 'I’ve already donated',
  dismissNote: 'Message hidden.',
  donatedNote: 'Thank you. You won’t see this message again.',
  /** Support section on the Account or Settings page: B3x's signed note, so "me" is Becks here (PLAYBOOK section 4.1). */
  supportHeading: 'Psst, do you like this app?',
  supportNote: 'Hey there, I’m Becks. This app is free with no ads, so if you like it, a £3 tip helps me cover the running costs.',
  /** Read out by screen readers after every Ko-fi link. */
  newTab: ' (opens Ko-fi in a new tab)',
  /** SUGGESTION ONLY, B3x to approve or reword: shown for a moment on the /tip pages. */
  redirecting: 'Taking you to Ko-fi.',
  redirectFallback: 'Open Ko-fi',
} as const;

/**
 * SUGGESTION ONLY, for B3x to approve or reword (PLAYBOOK section 3.1 and 4.7): the French wording of the footer tip box,
 * used on pages in French. Same keys as WORDING. Kept in step with WORDING by the playbook wording table.
 */
export const WORDING_FR = {
  footerHeading: 'Faites une bonne action et laissez un pourboire',
  footer: 'Aidez Becks à garder cette appli gratuite pour tout le monde en laissant un pourboire.',
  footerLink: 'Laisser un pourboire',
  pillLink: 'Gratuit, sans publicité. Laisser un pourboire',
  newTab: ' (ouvre Ko-fi dans un nouvel onglet)',
} as const;

/** The Ko-fi wording for a page language. Falls back to English. */
export const wordingFor = (lang: 'en' | 'fr' = 'en') => (lang === 'fr' ? { ...WORDING, ...WORDING_FR } : WORDING);
