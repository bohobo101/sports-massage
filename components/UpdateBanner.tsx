import { useT } from '../src/i18n';
import { useSyncExternalStore } from 'react';
import { applyUpdate, canInstall, install, subscribe, updateReady } from '../lib/pwa';

/** 'A new version is ready. Update now' banner, plus an 'Install app' button (PLAYBOOK section 9). */
export function UpdateBanner({ appName }: { appName: string }) {
  const t = useT();
  const ready = useSyncExternalStore(subscribe, updateReady, () => false);
  if (!ready) return null;
  return (
    <div className="kit-update" role="status">
      <p>{t('A new version of {app} is ready', { app: appName })}</p>
      <button type="button" className="kit-btn" onClick={applyUpdate}>{t('Update now')}</button>
    </div>
  );
}

export function InstallButton() {
  const t = useT();
  const can = useSyncExternalStore(subscribe, canInstall, () => false);
  return can ? <button type="button" className="kit-btn" onClick={() => void install()}>{t('Install app')}</button> : null;
}
