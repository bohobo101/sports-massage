/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_FIREBASE_API_KEY?: string;
  readonly VITE_FIREBASE_AUTH_DOMAIN?: string;
  readonly VITE_FIREBASE_PROJECT_ID?: string;
  readonly VITE_FIREBASE_APP_ID?: string;
  readonly VITE_CF_BEACON_TOKEN?: string;
  readonly VITE_KOFI_URL?: string;
  readonly VITE_CONTACT_EMAIL?: string;
  readonly VITE_E2E_FAKE_AUTH?: string;
}
interface ImportMeta { readonly env: ImportMetaEnv }
