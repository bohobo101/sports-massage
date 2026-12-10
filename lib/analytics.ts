/**
 * Cloudflare Web Analytics (PLAYBOOK section 4).
 * Cookieless: the beacon sets no cookies and stores nothing on the device, so no cookie banner is needed.
 * Only aggregate page views are counted. Custom events (trackEvent) are not recorded by Cloudflare,
 * so those calls are kept as no-ops to leave the app code unchanged.
 */
let loaded = false;

/** Adds the Cloudflare beacon once. Does nothing without a token (for example, local runs). */
export function loadAnalytics(token: string): void {
  if (loaded || !token || typeof document === 'undefined') return;
  loaded = true;
  const s = document.createElement('script');
  s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', JSON.stringify({ token }));
  document.head.appendChild(s);
}

/** Kept for call-site compatibility. Cloudflare counts page views itself. */
export function trackPage(_path: string): void { /* no-op */ }

/** Kept for call-site compatibility. Cloudflare Web Analytics does not record custom events. */
export function trackEvent(_name: string, _params: Record<string, string | number> = {}): void { /* no-op */ }
