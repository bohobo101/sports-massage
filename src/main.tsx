import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/source-sans-3/400.css';
import '@fontsource/source-sans-3/700.css';
import '../components/kit.css';
import './app.css';
import { loadAnalytics } from '../lib/analytics';
import { registerServiceWorker } from '../lib/pwa';
import App from './App';
import { GA_ID } from './config';

loadAnalytics(GA_ID); // does nothing unless the person already said yes

if (import.meta.env.PROD) {
  registerServiceWorker('/sw.js');
  // Check for a new version whenever the app is reopened. It never reloads by itself: the banner asks first.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') void navigator.serviceWorker?.getRegistration().then((r) => r?.update());
  });
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
