// Lists what still shows English for each language: screen text, hard-coded text and lesson modules.
// Usage: node scripts/translation-check.mjs [--strict]   (--strict exits 1 if any module or screen string is missing)
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const LANGS = ['es', 'fr', 'de'];
const strict = process.argv.includes('--strict');

// Load DICTS from src/i18n/text.ts without a build step.
function loadDicts() {
  const src = readFileSync(join(root, 'src/i18n/text.ts'), 'utf8');
  const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
  const mod = { exports: {} };
  new Function('module', 'exports', 'require', js)(mod, mod.exports, () => ({}));
  return mod.exports.DICTS;
}

const screenFiles = [
  ...readdirSync(join(root, 'src/pages')).filter((f) => f.endsWith('.tsx')).map((f) => `src/pages/${f}`),
  ...readdirSync(join(root, 'src/components')).filter((f) => f.endsWith('.tsx')).map((f) => `src/components/${f}`),
  'src/App.tsx',
];

// Screen strings wrapped in t('…') or t("…").
function screenStrings() {
  const found = new Map();
  for (const file of screenFiles) {
    const src = readFileSync(join(root, file), 'utf8');
    for (const m of src.matchAll(/\bt\(\s*(['"])((?:\\.|(?!\1).)*)\1\s*[,)]/g)) {
      const text = m[2].replace(/\\(.)/g, '$1');
      if (!found.has(file)) found.set(file, new Set());
      found.get(file).add(text);
    }
  }
  return found;
}

// Text in JSX that is not wrapped in t() yet (heuristic: letters between tags, not inside {…}).
function hardCoded(file) {
  const src = readFileSync(join(root, file), 'utf8');
  const hits = [];
  src.split('\n').forEach((line, i) => {
    if (/\bt\(/.test(line)) return;
    if (/^\s*(import|\/\/|\*)/.test(line)) return;
    if (/>[^<>{}]*[A-Za-z]{3}[^<>{}]*</.test(line)) hits.push(i + 1);
  });
  return hits;
}

const DICTS = loadDicts();
const strings = screenStrings();
let missing = 0;
console.log('Screen text (t() strings with no translation yet)');
for (const lang of LANGS) {
  console.log(`\n${lang}:`);
  for (const file of screenFiles) {
    const set = strings.get(file) ?? new Set();
    const gap = [...set].filter((s) => !DICTS[lang]?.[s]);
    missing += gap.length;
    if (gap.length) console.log(`  ${file}: ${gap.length} of ${set.size} untranslated`);
  }
}

console.log('\nHard-coded JSX text (not wrapped in t() yet, heuristic)');
let hard = 0;
for (const file of screenFiles) {
  const lines = hardCoded(file);
  hard += lines.length;
  if (lines.length) console.log(`  ${file}: ${lines.length} line(s), first at ${lines.slice(0, 5).join(', ')}`);
}
console.log(`  total: ${hard} line(s)`);

// Modules: a translation file counts as done when it covers every English lesson in that module.
const moduleFiles = readdirSync(join(root, 'src/lessons')).filter((f) => /^module-\d+\.ts$/.test(f)).sort();
const englishIds = new Map();
for (const f of moduleFiles) {
  const n = Number(f.match(/\d+/)[0]);
  const src = readFileSync(join(root, 'src/lessons', f), 'utf8');
  englishIds.set(n, [...src.matchAll(/id: '([^']+)',\s*\n\s*module:/g)].map((m) => m[1]));
}
let modulesMissing = 0;
console.log('\nLesson modules (translation files under content/<lang>/)');
for (const lang of LANGS) {
  const counts = { done: 0, partial: 0, none: 0 };
  const gaps = [];
  for (const [n, ids] of englishIds) {
    const path = join(root, 'content', lang, `module-${String(n).padStart(2, '0')}.json`);
    let have = new Set();
    if (existsSync(path)) {
      try {
        have = new Set((JSON.parse(readFileSync(path, 'utf8')).lessons ?? []).map((l) => l.id));
      } catch {
        gaps.push(`${n} (invalid JSON)`);
      }
    }
    const covered = ids.filter((id) => have.has(id)).length;
    if (covered === ids.length && ids.length) counts.done++;
    else if (covered > 0) { counts.partial++; gaps.push(`${n} (${covered}/${ids.length})`); }
    else { counts.none++; gaps.push(String(n)); }
  }
  modulesMissing += counts.partial + counts.none;
  console.log(`  ${lang}: ${counts.done} done, ${counts.partial} partial, ${counts.none} not started`);
  if (gaps.length) console.log(`    not done: ${gaps.join(', ')}`);
}

if (strict && (missing || modulesMissing)) process.exit(1);
