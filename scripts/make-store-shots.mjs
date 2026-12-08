// Install-screen screenshots for the manifest (1080x1920 and 1920x1080). Run `npm run preview` first, then:
// node scripts/make-store-shots.mjs   (set CHROME_PATH if Playwright's own Chromium is not installed)
import { chromium } from '@playwright/test';

const base = process.env.BASE_URL || 'http://localhost:4173';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
for (const [file, width, height, scale] of [['screenshot-narrow.png', 360, 640, 3], ['screenshot-wide.png', 1280, 720, 1.5]]) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale });
  await page.goto(base);
  await page.evaluate(() => localStorage.setItem('kit:analytics-consent', 'denied')); // hide the cookie bar
  await page.reload();
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: new URL(`../public/${file}`, import.meta.url).pathname });
  await page.close();
}
await browser.close();
console.log('Manifest screenshots written to public/');
