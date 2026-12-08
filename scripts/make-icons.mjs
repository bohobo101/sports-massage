// Draws the app icons from public/favicon.svg with Chrome (Playwright). Run: npm run icons
// Set CHROME_PATH if Playwright's own Chromium is not installed.
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';

const svg = readFileSync(new URL('../public/favicon.svg', import.meta.url), 'utf8');
const out = (f) => new URL(`../public/${f}`, import.meta.url).pathname;
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const page = await browser.newPage();

async function draw(file, size, { maskable = false } = {}) {
  await page.setViewportSize({ width: size, height: size });
  // Maskable icons keep everything inside the middle 80% (the safe zone), on a full-bleed background.
  const inner = maskable ? svg.replace('rx="112"', 'rx="0"').replace('<text', '<g transform="translate(51 51) scale(0.8)"><text').replace('</svg>', '</g></svg>') : svg;
  await page.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style>${inner}`);
  await page.screenshot({ path: out(file), omitBackground: !maskable });
}
await draw('icon-192.png', 192);
await draw('icon-512.png', 512);
await draw('icon-maskable-512.png', 512, { maskable: true });
await draw('apple-touch-icon.png', 180, { maskable: true }); // iOS adds its own rounded corners
await browser.close();
console.log('Icons written to public/');
