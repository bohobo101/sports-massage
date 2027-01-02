// A real page for every checked lesson, made from the lesson files (PLAYBOOK section 7.8).
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { writePages, esc, short, faq } from '../src/kit-shared/scripts/seo-pages.mjs';

const site = 'https://sports-massage.afterdarkdesigns.co.uk';
const app = 'Sports Massage Anatomy';
const vite = await createServer({ server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom', logLevel: 'error' });
const { LESSONS, MODULES } = await vite.ssrLoadModule('/src/lessons/content.ts');
const { MNEMONICS } = await vite.ssrLoadModule('/src/anatomy/mnemonics.ts');
const { GOTCHAS } = await vite.ssrLoadModule('/src/lessons/gotchas.ts');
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

const shown = MODULES.map((m) => ({ ...m, list: checked.filter((l) => l.module === m.number) })).filter((m) => m.list.length);
// Headings and answers are suggested wording until B3x approves them.
const about = faq([
  ['Is Sports Massage Anatomy free?', 'Yes. It is free and has no ads.'],
  ['Do I need an account?', 'No. Your progress is saved on your device. Sign in only if you want it on more than one device.'],
  ['What does the course cover?', `${shown.length} modules: ${shown.map((m) => m.title).join(', ')}.`],
  ['Where does the information come from?', 'Each lesson lists its sources at the end.'],
  ['Who is it for?', 'Sports massage students, and anyone else who wants to learn anatomy and physiology for massage or yoga.'],
]);
const home = `<h1>${app}</h1><p>Free anatomy and physiology course for sports massage students: ${checked.length} short lessons with quizzes and memory aids. No ads and no account needed.</p>
<p><a href="/lessons">All lessons</a></p><h2>Modules</h2>${shown.map((m) => `<h3><a href="/modules/${m.number}">${esc(m.title)}</a></h3><p>${esc(m.list.map((l) => l.title).join(', '))}</p>`).join('')}
<h2>Study tools</h2><ul><li><a href="/mnemonics">Memory aids</a></li><li><a href="/muscle-cards">Muscle cards</a></li></ul>${about.body}`;

const pages = [
  { path: '/', title: 'Sports Massage Anatomy: free course for massage students', description: 'Free anatomy and physiology course for sports massage students: 44 modules of short lessons, with quizzes and memory aids. No ads, no account needed.', jsonld: about.jsonld, body: home },
  { path: '/mnemonics', title: `Anatomy memory aids: ${app}`, description: 'Memory aids for the hard anatomy lists on a sports massage course, each with its sources.', body: `<h1>Anatomy memory aids</h1>${MNEMONICS.map((m) => `<h2>${esc(m.title)}</h2><p><strong>${esc(m.hook)}</strong></p><ul>${m.unpack.map((u) => `<li>${esc(u)}</li>`).join('')}</ul>${m.note ? `<p>${esc(m.note)}</p>` : ''}<p>Sources: ${m.sources.map((x) => `<a href="${esc(x.url)}">${esc(x.title)}</a>`).join(', ')}</p>`).join('')}<p><a href="/lessons">All lessons</a></p>` },
  { path: '/mix-ups', title: `Common anatomy mix-ups: ${app}`, description: 'The things sports massage students most often muddle, each with a quick self-test.', body: `<h1>Common mix-ups</h1>${GOTCHAS.map((g) => `<h2>${esc(g.title)}</h2><p>${esc(g.text)}</p>`).join('')}<p><a href="/lessons">All lessons</a></p>` },
  { path: '/muscle-cards', title: `Muscle flash cards: ${app}`, description: 'Free muscle flash cards for sports massage students, brought back just before you would forget them.', body: `<h1>Muscle flash cards</h1><p>Practise muscles with short mixed sets of cards.</p><p><a href="/mnemonics">Memory aids</a></p><p><a href="/lessons">All lessons</a></p>` },
  { path: '/lessons', title: `Lessons: ${app}`, description: 'Every free anatomy and physiology lesson for sports massage students, by module.', body: `<h1>Lessons</h1>${index}` },
  ...MODULES.flatMap((m) => {
    const list = checked.filter((l) => l.module === m.number);
    return list.length ? [{ path: `/modules/${m.number}`, title: `${m.title}: ${app}`, description: short(`Free lessons in ${m.title}: ${list.map((l) => l.title).join(', ')}`), body: `<h1>${esc(m.title)}</h1>${links(list)}<p><a href="/lessons">All lessons</a></p>` }] : [];
  }),
  ...lessons,
];
const dist = fileURLToPath(new URL('../dist', import.meta.url));
console.log(`seo: ${writePages({ dist, site, pages, also: [] })} addresses in the sitemap`);
