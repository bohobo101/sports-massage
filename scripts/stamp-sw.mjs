// Gives the built service worker a fresh version on every build (PLAYBOOK section 9),
// so a new deploy always shows the 'Update now' banner instead of a stale app.
import { readFileSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

const outDir = process.argv[2] ?? 'dist';
const file = new URL(`../${outDir}/sw.js`, import.meta.url);
let sha = 'local';
try { sha = execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { /* not a git checkout */ }
const version = `${new Date().toISOString().replace(/[-:T]/g, '').slice(0, 12)}-${sha}`;
const src = readFileSync(file, 'utf8');
if (!src.includes('__BUILD_VERSION__')) throw new Error('sw.js is missing the __BUILD_VERSION__ placeholder');
writeFileSync(file, src.replace('__BUILD_VERSION__', version));
console.log(`Service worker version ${version}`);
