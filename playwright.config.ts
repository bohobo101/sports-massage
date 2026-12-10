import { defineConfig } from '@playwright/test';

// Builds a test copy with pretend sign-in (cloud test runs cannot sign in to Google), into dist-e2e so it can never be deployed.
// Set CHROME_PATH to use an installed Chrome instead of Playwright's own Chromium.
export default defineConfig({
  testDir: 'e2e',
  timeout: 30_000,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4173',
    launchOptions: { executablePath: process.env.CHROME_PATH || undefined },
  },
  webServer: {
    command: 'vite build --outDir dist-e2e --emptyOutDir && node scripts/stamp-sw.mjs dist-e2e && vite preview --outDir dist-e2e --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: false,
    timeout: 120_000,
    env: { VITE_E2E_FAKE_AUTH: '1', VITE_CF_BEACON_TOKEN: 'TEST000000', VITE_CONTACT_EMAIL: 'hello@example.com' },
  },
});
