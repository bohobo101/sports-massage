/** App settings in one place. Values from .env.local (local) or GitHub repo variables (deploys). */
const env = import.meta.env;

export const APP_NAME = 'Sports Massage Anatomy';
export const SITE_URL = 'https://sports-massage.afterdarkdesigns.co.uk';
export const CF_BEACON_TOKEN: string = env.VITE_CF_BEACON_TOKEN ?? '';
export const CONTACT_EMAIL: string = env.VITE_CONTACT_EMAIL ?? '';

export const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY ?? '',
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN ?? '',
  projectId: env.VITE_FIREBASE_PROJECT_ID ?? '',
  appId: env.VITE_FIREBASE_APP_ID ?? '',
};
export const firebaseReady = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId);

/** Build-time switch for the automated accessibility check only. Never set in a real deploy. */
export const FAKE_AUTH = env.VITE_E2E_FAKE_AUTH === '1';
