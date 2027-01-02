import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Body text: Lexend. Headings: Source Serif 4. Both SIL Open Font License 1.1.
import '@fontsource/lexend/latin-400.css';
import '@fontsource/lexend/latin-700.css';
import '@fontsource/source-serif-4/latin-400.css';
import '@fontsource/source-serif-4/latin-700.css';
// Atkinson Hyperlegible (SIL OFL 1.1) for the dyslexia-friendly setting. Browsers only download a font when it is used.
import '@fontsource/atkinson-hyperlegible/latin-400.css';
import '@fontsource/atkinson-hyperlegible/latin-700.css';
import '../components/kit.css';
import './app.css';
import './kit-shared/components/kofi.css';
import './kit-shared/components/base.css';
import './kit-shared/components/controls.css';
import './print.css';
import { loadAnalytics } from '../lib/analytics';
import { registerServiceWorker } from '../lib/pwa';
import App from './App';
import TipRedirect from './kit-shared/components/TipRedirect';
import { enableLangPaths } from './kit-shared/components/Language';
import { startActiveTimer, tipSpotFromPath } from './kit-shared/lib/kofi';
import { applySettings } from './settings';
import { CF_BEACON_TOKEN } from './config';

// Each language has its own address (/fr, /es, /de), so search engines can find it (PLAYBOOK section 4.9).
enableLangPaths();
startActiveTimer(); // counts active use for the Ko-fi card (kit-shared/lib/kofi.ts)
applySettings(); // before the first paint, so there is no flash of the wrong font or background
loadAnalytics(CF_BEACON_TOKEN); // cookieless Cloudflare beacon; does nothing without a token

if (import.meta.env.PROD) {
  registerServiceWorker('/sw.js');
}

const tipSpot = tipSpotFromPath(location.pathname);
createRoot(document.getElementById('root')!).render(<StrictMode>{tipSpot ? <TipRedirect spot={tipSpot} /> : <App />}</StrictMode>);
