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

// Wording checks on the translated text. Each one comes from an error that reached a pull request (Jan 2027).
const WORDING = [
  { name: 'placeholder left by a bulk replace', re: /\$\d|\{\{|__[A-Z]+__/ },
  { name: 'UK health number in a translation', re: /\b(999|111)\b/ },
  { name: 'capitalised command mid-sentence', langs: ['fr'], re: /(?:[a-zà-ÿ,;] |d[’'])(Appelez|Composez|Contactez|Consultez)(?![\p{L}])/u },
  { name: 'capitalised command mid-sentence', langs: ['es'], re: /[a-záéíóúñ,] (Llam[ae]|Contact[ae]|Acud[ae])(?![\p{L}])/u },
  { name: 'wrong form after que', langs: ['es'], re: /(?<![\p{L}])[Qq]ue (llama al|contacta con)(?![\p{L}])/u },
  { name: 'usted command (the app uses tú)', langs: ['es'], re: /(?<![\p{L}])(Llame|Acuda) (al|a)(?![\p{L}])/u },
  { name: 'missing elision', langs: ['fr'], re: /(?<![\p{L}’'-])(le|la|Le|La) (hyper|hypo|homme|humérus|[aeiouéèêâ])(?!nz)/u },
  { name: 'doubled word', re: /(?<![\p{L}-])(?!(?:nous|vous|die|der|das|Buenas)(?![\p{L}]))(\p{L}{3,}) \1(?![\p{L}-])/u },
];

// Every string in a module, with its JSON path.
function* walk(value, path = '') {
  if (typeof value === 'string') yield [path, value];
  else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) yield* walk(v, `${path}.${k}`);
  }
}

// A memory aid that spells a list ("A, B, C: ...") with an acrostic title needs one word per item.
function acrosticGap(aid) {
  const terms = aid.text.split(':')[0].split(', ').map((t) => t.trim());
  if (terms.length < 5 || terms.some((t) => t.split(' ').length > 2)) return false;
  const initial = (w) => w.replace(/^[dl]’/i, '').normalize('NFD')[0].toUpperCase();
  const words = aid.title.split(/\s+/).filter((w) => /^\p{L}/u.test(w));
  const matches = words.filter((w, i) => terms[i] && initial(w) === initial(terms[i])).length;
  if (matches < 4) return false; // the title is not an acrostic
  return matches < terms.length;
}

let wording = 0;
console.log('\nWording checks (translated modules)');
for (const lang of LANGS) {
  const dir = join(root, 'content', lang);
  if (!existsSync(dir)) continue;
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) {
    let data;
    try { data = JSON.parse(readFileSync(join(dir, file), 'utf8')); } catch { continue; } // reported above
    const report = (name, path, text) => {
      wording++;
      console.log(`  ${lang}/${file} ${path}: ${name}: ${text.slice(0, 90)}`);
    };
    const aids = (v) => {
      if (!v || typeof v !== 'object') return;
      if (v.memoryAid?.title && v.memoryAid?.text && acrosticGap(v.memoryAid)) report('acrostic does not match its list', v.id ?? '', v.memoryAid.title);
      Object.values(v).forEach(aids);
    };
    aids(data);
    for (const [path, text] of walk(data)) {
      if (path.endsWith('.id')) continue;
      for (const c of WORDING) {
        if ((!c.langs || c.langs.includes(lang)) && c.re.test(text)) report(c.name, path, text);
      }
      if (/\.(explanation|heading|title|prompt)$|\.options\.\d+$/.test(path) && /^(den|die|der|le|la|el|appel|llam)[ez]? /.test(text)) {
        report('starts with a lower-case letter', path, text);
      }
    }
  }
}
console.log(`  total: ${wording}`);

if (strict && (missing || modulesMissing || wording)) process.exit(1);
