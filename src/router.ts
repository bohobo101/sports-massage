import { useSyncExternalStore } from 'react';

/** Tiny history router: plain links, no extra library. */
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

if (typeof window !== 'undefined') window.addEventListener('popstate', notify);

export function navigate(to: string): void {
  if (to === location.pathname + location.search) return;
  history.pushState(null, '', to);
  notify();
}

export function usePath(): string {
  return useSyncExternalStore(
    (l) => { listeners.add(l); return () => { listeners.delete(l); }; },
    () => location.pathname,
    () => '/',
  );
}

/** Strip a trailing slash so /privacy/ and /privacy match the same page. */
export const normalise = (p: string): string => (p.length > 1 ? p.replace(/\/+$/, '') : p) || '/';

/** Handle clicks on same-site links without a full reload. Lets modified clicks and new-tab links through. */
export function onLinkClick(e: MouseEvent): void {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = (e.target as Element | null)?.closest?.('a');
  if (!a || a.target || a.hasAttribute('download')) return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin || url.hash && url.pathname === location.pathname) return;
  e.preventDefault();
  navigate(url.pathname + url.search);
}
