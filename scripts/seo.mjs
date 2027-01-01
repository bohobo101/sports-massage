// A real page for every checked lesson, made from the lesson files (PLAYBOOK section 7.8).
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { writePages, esc, short } from '../src/kit-shared/scripts/seo-pages.mjs';

const site = 'https://sports-massage.afterdarkdesigns.co.uk';
const app = 'Sports Massage Anatomy';
const vite = await createServer({ server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom', logLevel: 'error' });
const { LESSONS, MODULES } = await vite.ssrLoadModule('/src/lessons/index.ts');
await vite.close();

const checked = LESSONS.filter((l) => l.reviewed);
const rich = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const links = (list) => `<ul>${list.map((l) => `<li><a href="/lessons/${l.id}">${esc(l.code)} ${esc(l.title)}</a></li>`).join('')}</ul>`;
const index = MODULES.map((m) => {
  const list = checked.filter((l) => l.module === m.number);
  return list.length ? `<h2>${esc(m.title)}</h2>${links(list)}` : '';
}).join('');

const lessons = checked.map((l) => ({
  path: `/lessons/${l.id}`,
  title: `${l.code} ${l.title}: ${app}`,
  description: short(l.sections[0].simpler),
  jsonld: { '@context': 'https://schema.org', '@type': 'LearningResource', name: l.title, url: `${site}/lessons/${l.id}`, inLanguage: 'en-GB', isAccessibleForFree: true, learningResourceType: 'lesson', citation: l.sources.map((s) => s.url) },
  body: `<h1>${esc(l.title)}</h1>${l.sections.map((s) => `<h2>${esc(s.heading)}</h2>${s.paragraphs.map((p) => `<p>${rich(p)}</p>`).join('')}`).join('')}
<h2>Sources</h2><ul>${l.sources.map((s) => `<li><a href="${esc(s.url)}">${esc(s.title)}</a></li>`).join('')}</ul><p><a href="/lessons">All lessons</a></p>`,
}));

const pages = [
  { path: '/', title: app, description: '', body: `<h1>${app}</h1><p>Free anatomy and physiology course for sports massage students.</p><p><a href="/lessons">All lessons</a></p>` },
  { path: '/lessons', title: `Lessons: ${app}`, description: 'Every free anatomy and physiology lesson for sports massage students, by module.', body: `<h1>Lessons</h1>${index}` },
  ...MODULES.flatMap((m) => {
    const list = checked.filter((l) => l.module === m.number);
    return list.length ? [{ path: `/modules/${m.number}`, title: `${m.title}: ${app}`, description: short(`Free lessons in ${m.title}: ${list.map((l) => l.title).join(', ')}`), body: `<h1>${esc(m.title)}</h1>${links(list)}<p><a href="/lessons">All lessons</a></p>` }] : [];
  }),
  ...lessons,
];
const dist = fileURLToPath(new URL('../dist', import.meta.url));
console.log(`seo: ${writePages({ dist, site, pages, also: ['/muscle-cards', '/mnemonics', '/privacy', '/delete-account'] })} addresses in the sitemap`);
