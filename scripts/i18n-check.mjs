// Fails when screen text has no French, German or Spanish translation (PLAYBOOK section 4.9). Lesson text has its own
// check (translation-check.mjs). Fails on text written straight into JSX, and on keys with no translation, unless
// scripts/i18n-allow.json says the text is the same on purpose. `vite-node scripts/i18n-check.mjs -- --keys` lists gaps.
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { DICTS } from '../src/i18n/text.ts';
import { MODULES } from '../src/lessons/content.ts';
import { GROUPS } from '../src/lessons/groups.ts';
import { STANDARD } from '../src/kit-shared/lib/standard.ts';

const allow = JSON.parse(fs.readFileSync('scripts/i18n-allow.json', 'utf8'));
const files = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory()
  ? (['i18n', 'lessons', 'kit-shared', 'assets'].includes(e.name) ? [] : files(path.join(d, e.name)))
  : /\.tsx?$/.test(e.name) && !e.name.includes('.test.') ? [path.join(d, e.name)] : []));
const ATTR = /^(aria-label|title|alt|placeholder|label|legend|action|detail|heading|hint)$/;
// Constants, functions and calls whose strings reach the screen through t().
const LISTS = /^(KINDS|ISSUES|TABS|PLAIN|APP|passwordProblem)$/;
const CALLS = /^(setError|setStatus|setMessage|run)$/;
const keys = new Set(), raw = [];
const add = (s) => { if (/[A-Za-z]{2}.*/.test(s) && !/^(auth|app)\//.test(s) && !s.startsWith('/') && !/^[a-z_-]+$/.test(s)) keys.add(s); };

/** String literals an expression can produce. */
const strings = (n, found) => {
  if (!n) return;
  if (ts.isStringLiteralLike(n)) found(n.text, n);
  else if (ts.isTemplateExpression(n)) found([n.head.text, ...n.templateSpans.map((s) => s.literal.text)].join('{}'), n);
  else if (ts.isConditionalExpression(n)) { strings(n.whenTrue, found); strings(n.whenFalse, found); }
  else if (ts.isBinaryExpression(n) && ['??', '||', '&&', '+'].includes(n.operatorToken.getText())) { strings(n.left, found); strings(n.right, found); }
  else if (ts.isParenthesizedExpression(n) || ts.isAsExpression(n)) strings(n.expression, found);
};
const deep = (n) => {
  if (ts.isStringLiteralLike(n)) add(n.text);
  else if (ts.isPropertyAssignment(n)) { if (!['id', 'icon', 'field'].includes(n.name.getText())) deep(n.initializer); }
  else ts.forEachChild(n, deep);
};

for (const file of [...files('src'), ...files('components'), ...files('lib')]) {
  const src = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  const bare = (s, n) => { const text = s.replace(/\s+/g, ' ').trim(); if (/[A-Za-z]{2}/.test(text.replace(/\{\}/g, '')) && !allow.literal.includes(text)) raw.push(`${file}:${src.getLineAndCharacterOfPosition(n.getStart()).line + 1} ${text}`); };
  const visit = (n) => {
    if (ts.isCallExpression(n)) {
      const name = n.expression.getText();
      if (name === 't') strings(n.arguments[0], add);
      if (CALLS.test(name)) n.arguments.forEach((a) => (ts.isObjectLiteralExpression(a)
        ? a.properties.forEach((p) => p.name?.getText() === 'text' && strings(p.initializer, add))
        : strings(a, add)));
    }
    if ((ts.isVariableDeclaration(n) || ts.isFunctionDeclaration(n)) && n.name && LISTS.test(n.name.getText())) {
      if (n.name.getText() === 'TABS') n.initializer.expression.elements.forEach((row) => add(row.elements[1].text));
      else if (n.name.getText() === 'passwordProblem') ts.forEachChild(n.body, function ret(c) { if (ts.isReturnStatement(c)) strings(c.expression, add); else ts.forEachChild(c, ret); });
      else deep(n.initializer);
    }
    if (ts.isJsxText(n)) bare(n.text, n);
    if (ts.isJsxExpression(n) && !ts.isJsxAttribute(n.parent)) strings(n.expression, bare);
    if (ts.isJsxAttribute(n) && ATTR.test(n.name.getText()) && n.initializer) strings(ts.isJsxExpression(n.initializer) ? n.initializer.expression : n.initializer, bare);
    ts.forEachChild(n, visit);
  };
  visit(src);
}
[STANDARD.links.feedback, STANDARD.links.privacy, STANDARD.links.contact, STANDARD.iosHint, STANDARD.feedbackGuest, STANDARD.crash.tell,
  ...Object.values(STANDARD.savePrompt), ...Object.values(STANDARD.offline), ...Object.values(STANDARD.notFound)].forEach(add);
[STANDARD.wrongPassword, 'Something went wrong. Try again'].forEach(add);
// Headings and page titles that come from data.
[...MODULES.map((m) => m.title), ...GROUPS.map((g) => g.title), 'Page not found', 'Lesson', 'Module', 'home', 'licensed'].forEach((k) => keys.add(k));
for (const [, title] of fs.readFileSync('src/App.tsx', 'utf8').matchAll(/title: `([^`$]+): \$\{APP_NAME\}`/g)) keys.add(title);
const needs = [...keys].filter((k) => !k.includes('{}'));

if (process.argv.includes('--keys')) {
  console.log(JSON.stringify(needs.filter((k) => ['fr', 'de', 'es'].some((l) => !(k in DICTS[l]) && ![...allow.same, ...allow[l]].includes(k))), null, 1));
  process.exit(0);
}
const names = (s) => [...s.matchAll(/\{\w+\}/g)].map((m) => m[0]).sort().join();
const problems = raw.map((r) => `not wrapped in t(): ${r}`);
for (const lang of ['fr', 'de', 'es']) {
  for (const key of needs) {
    if (allow.same.includes(key) || allow[lang].includes(key)) continue;
    const got = DICTS[lang][key];
    if (got === undefined || got === key) problems.push(`${lang}: not translated: ${key}`);
    else if (names(got) !== names(key)) problems.push(`${lang}: placeholders differ: ${key}`);
  }
}
if (problems.length) { console.error(problems.join('\n')); console.error(`\n${problems.length} translation problems`); process.exit(1); }
console.log(`Screen text complete: ${needs.length} strings in fr, de and es`);
