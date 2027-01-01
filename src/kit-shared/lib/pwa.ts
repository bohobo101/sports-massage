/** Service worker registration, the 'Update now' flow and the install prompt (PLAYBOOK section 7.4). */
type Listener = () => void;
let waiting: ServiceWorker | null = null;
let installEvent: (Event & { prompt: () => Promise<void> }) | null = null;
const listeners = new Set<Listener>();
const notify = () => listeners.forEach((l) => l());

export const subscribe = (l: Listener): (() => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
export const updateReady = (): boolean => waiting !== null;
export const canInstall = (): boolean => installEvent !== null;

export function registerServiceWorker(url = '/sw.js'): void {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installEvent = e as typeof installEvent; notify(); });
  window.addEventListener('appinstalled', () => { installEvent = null; notify(); });
  navigator.serviceWorker.register(url).then((reg) => {
    const check = (w: ServiceWorker | null) => {
      if (!w) return;
      w.addEventListener('statechange', () => {
        if (w.state === 'installed' && navigator.serviceWorker.controller) { waiting = w; notify(); }
      });
    };
    // A version left waiting from an earlier visit is applied now, at the start of a visit, where nothing is in progress.
    if (reg.waiting && navigator.serviceWorker.controller) { waiting = reg.waiting; notify(); applyUpdate(); }
    reg.addEventListener('updatefound', () => check(reg.installing));
  }).catch(() => { /* offline support is a bonus; the app still works */ });
  // Reload only when this page asked for the new version (at the start of a visit, or 'Update now'). The first install also fires controllerchange
  // (clients.claim), and reloading then would throw away whatever they had started.
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (updateRequested && !reloaded) { reloaded = true; location.reload(); } });
  // Check for a new version each time the app comes back to the front (PLAYBOOK 7.4).
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') void navigator.serviceWorker.getRegistration().then((r) => r?.update());
  });
}

let updateRequested = false;
export function applyUpdate(): void { if (!waiting) return; updateRequested = true; waiting.postMessage('SKIP_WAITING'); }
export async function install(): Promise<void> { await installEvent?.prompt(); installEvent = null; notify(); }
export const isIos = (): boolean => /iphone|ipad|ipod/i.test(navigator.userAgent) && !('standalone' in navigator && (navigator as { standalone?: boolean }).standalone);
