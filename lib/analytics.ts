/**
 * GA4, loaded only after consent (PLAYBOOK section 4).
 * Consent Mode v2: advertising storage, user data and personalisation always denied. Google signals off.
 * trackEvent does nothing unless the person accepted, because gtag only exists after that.
 */
type Gtag = (...args: unknown[]) => void;
declare global { interface Window { dataLayer?: unknown[]; gtag?: Gtag } }

export type Consent = 'granted' | 'denied';
const KEY = 'kit:analytics-consent';
let loaded = false;

export function getConsent(): Consent | null {
  try { const v = localStorage.getItem(KEY); return v === 'granted' || v === 'denied' ? v : null; } catch { return null; }
}
export function setConsent(v: Consent, gaId: string): void {
  try { localStorage.setItem(KEY, v); } catch { /* blocked: the bar will ask again next visit */ }
  if (v === 'granted') loadAnalytics(gaId);
}
export function clearConsent(): void {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
}

export function loadAnalytics(gaId: string): void {
  if (loaded || !gaId || getConsent() !== 'granted' || typeof document === 'undefined') return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer!.push(arguments); }; // eslint-disable-line prefer-rest-params
  window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
  window.gtag('js', new Date());
  window.gtag('config', gaId, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
  document.head.appendChild(s);
}

/** Call on every route change (automatic page views are off). */
export function trackPage(path: string): void {
  window.gtag?.('event', 'page_view', { page_path: path, page_location: location.href, page_title: document.title });
}
export function trackEvent(name: string, params: Record<string, string | number> = {}): void {
  window.gtag?.('event', name, params);
}
