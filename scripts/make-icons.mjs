// Draws the app icons from public/logo.png (the dancer) with Chrome (Playwright). Run: npm run icons
// Set CHROME_PATH if Playwright's own Chromium is not installed.
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';

const logo = `data:image/png;base64,${readFileSync(new URL('../public/logo.png', import.meta.url)).toString('base64')}`;
const out = (f) => new URL(`../public/${f}`, import.meta.url).pathname;
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const page = await browser.newPage();

// Cream background (glaze cream, #FDFBF7). The dancer sits inside the middle 72% so it stays
// clear of the maskable safe zone (the central 80%) and of any rounded corners.
async function draw(file, size) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>
    html,body{margin:0;background:#FDFBF7}
    .box{width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;background:#FDFBF7}
    img{height:72%;width:auto;display:block}
  </style><div class="box"><img alt="" src="${logo}"></div>`);
  await page.screenshot({ path: out(file) });
}
await draw('icon-192.png', 192);
await draw('icon-512.png', 512);
await draw('icon-maskable-512.png', 512);
await draw('apple-touch-icon.png', 180); // iOS adds its own rounded corners
await draw('favicon.png', 64);
await browser.close();
console.log('Icons written to public/');
