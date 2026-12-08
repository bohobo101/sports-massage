import { useSyncExternalStore } from 'react';
import { applyUpdate, canInstall, install, subscribe, updateReady } from '../lib/pwa';

/** 'A new version is ready. Update now' banner, plus an 'Install app' button (PLAYBOOK section 9). */
export function UpdateBanner({ appName }: { appName: string }) {
  const ready = useSyncExternalStore(subscribe, updateReady, () => false);
  if (!ready) return null;
  return (
    <div className="kit-update" role="status">
      <p>A new version of {appName} is ready</p>
      <button type="button" className="kit-btn" onClick={applyUpdate}>Update now</button>
    </div>
  );
}

export function InstallButton() {
  const can = useSyncExternalStore(subscribe, canInstall, () => false);
  return can ? <button type="button" className="kit-btn" onClick={() => void install()}>Install app</button> : null;
}
