// A real page for every checked lesson, made from the lesson files (PLAYBOOK section 7.8).
// Each translated page also has its own address: /fr/..., /es/... and /de/... (section 4.9). Untranslated lessons get none.
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { writePages, esc, short, faq } from '../src/kit-shared/scripts/seo-pages.mjs';
import { TAGS, TEXT } from './seo-text.mjs';

const site = 'https://sports-massage.afterdarkdesigns.co.uk';
const app = 'Sports Massage Anatomy';
const vite = await createServer({ server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom', logLevel: 'error' });
const { loadLessonData } = await vite.ssrLoadModule('/src/lessons/index.ts');
const { MNEMONICS } = await vite.ssrLoadModule('/src/anatomy/mnemonics.ts');
const { MODULE_TITLES } = await vite.ssrLoadModule('/src/i18n/modules.ts');
const data = {};
for (const lang of Object.keys(TAGS)) data[lang] = await loadLessonData(lang);
const { GOTCHAS } = await vite.ssrLoadModule('/src/lessons/gotchas.ts');
await vite.close();

const english = new Map(data.en.LESSONS.map((l) => [l.id, l]));
// A lesson counts as translated only when every paragraph printed here is.
const translated = (l) => l.sections.every((s, i) => {
  const en = english.get(l.id).sections[i];
  return s.simpler !== en.simpler && s.paragraphs.every((p, j) => p !== en.paragraphs[j]);
});
const rich = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

/** Every page in one language, with the English path as its key. */
function sitePages(lang) {
  const t = TEXT[lang];
  const prefix = lang === 'en' ? '' : `/${lang}`;
  const { LESSONS, MODULES } = data[lang];
  const checked = LESSONS.filter((l) => l.reviewed && (lang === 'en' || translated(l)));
  const title = (m) => MODULE_TITLES[lang]?.[m.title] ?? m.title;
  const links = (list) => `<ul>${list.map((l) => `<li><a href="${prefix}/lessons/${l.id}">${esc(l.code)} ${esc(l.title)}</a></li>`).join('')}</ul>`;
  const shown = MODULES.map((m) => ({ ...m, list: checked.filter((l) => l.module === m.number) })).filter((m) => m.list.length);
  const all = `<p><a href="${prefix}/lessons">${esc(t.allLessons)}</a></p>`;

  const lessons = checked.map((l) => ({
    key: `/lessons/${l.id}`,
    title: `${l.code} ${l.title}: ${app}`,
    description: short(l.sections[0].simpler),
    jsonld: { '@context': 'https://schema.org', '@type': 'LearningResource', name: l.title, url: `${site}${prefix}/lessons/${l.id}`, inLanguage: TAGS[lang], isAccessibleForFree: true, learningResourceType: 'lesson', citation: l.sources.map((s) => s.url) },
    body: `<h1>${esc(l.title)}</h1>${l.sections.map((s) => `<h2>${esc(s.heading)}</h2>${s.paragraphs.map((p) => `<p>${rich(p)}</p>`).join('')}`).join('')}
<h2>${esc(t.sources)}</h2><ul>${l.sources.map((s) => `<li><a href="${esc(s.url)}">${esc(s.title)}</a></li>`).join('')}</ul>${all}`,
  }));

  const about = faq(t.faq(shown.length, shown.map(title).join(', ')), { heading: t.faqHeading, lang: lang === 'en' ? undefined : lang });
  // Memory aids and muscle cards are English only, so only the English pages link to them.
  const tools = lang === 'en' ? `<h2>${t.tools}</h2><ul><li><a href="/mnemonics">${t.memoryAids}</a></li><li><a href="/muscle-cards">${t.muscleCards}</a></li></ul>` : '';
  const home = `<h1>${app}</h1><p>${esc(t.homeLead(checked.length))}</p>
${all}<h2>${esc(t.modules)}</h2>${shown.map((m) => `<h3><a href="${prefix}/modules/${m.number}">${esc(title(m))}</a></h3><p>${esc(m.list.map((l) => l.title).join(', '))}</p>`).join('')}
${tools}${about.body}`;

  return [
    { key: '/', title: t.homeTitle, description: t.homeDescription, jsonld: about.jsonld, body: home },
    { key: '/lessons', title: `${t.lessons}: ${app}`, description: t.lessonsDescription, body: `<h1>${esc(t.lessons)}</h1>${shown.map((m) => `<h2>${esc(title(m))}</h2>${links(m.list)}`).join('')}` },
    ...shown.map((m) => ({ key: `/modules/${m.number}`, title: `${title(m)}: ${app}`, description: short(t.moduleDescription(title(m), m.list.map((l) => l.title).join(', '))), body: `<h1>${esc(title(m))}</h1>${links(m.list)}${all}` })),
    ...lessons,
  ];
}

const englishOnly = [
  { path: '/mnemonics', title: `Anatomy memory aids: ${app}`, description: 'Memory aids for the hard anatomy lists on a sports massage course, each with its sources.', body: `<h1>Anatomy memory aids</h1>${MNEMONICS.map((m) => `<h2>${esc(m.title)}</h2><p><strong>${esc(m.hook)}</strong></p><ul>${m.unpack.map((u) => `<li>${esc(u)}</li>`).join('')}</ul>${m.note ? `<p>${esc(m.note)}</p>` : ''}<p>Sources: ${m.sources.map((x) => `<a href="${esc(x.url)}">${esc(x.title)}</a>`).join(', ')}</p>`).join('')}<p><a href="/lessons">All lessons</a></p>` },
  { path: '/mix-ups', title: `Common anatomy mix-ups: ${app}`, description: 'The things sports massage students most often muddle, each with a quick self-test.', body: `<h1>Common mix-ups</h1>${GOTCHAS.map((g) => `<h2>${esc(g.title)}</h2><p>${esc(g.text)}</p>`).join('')}<p><a href="/lessons">All lessons</a></p>` },
  { path: '/muscle-cards', title: `Muscle flash cards: ${app}`, description: 'Free muscle flash cards for sports massage students, brought back just before you would forget them.', body: `<h1>Muscle flash cards</h1><p>Practise muscles with short mixed sets of cards.</p><p><a href="/mnemonics">Memory aids</a></p><p><a href="/lessons">All lessons</a></p>` },
];

// Trailing slashes are off on this site, so the home page in another language is /fr, not /fr/.
const address = (lang, key) => (lang === 'en' ? key : `/${lang}${key === '/' ? '' : key}`);
const built = Object.keys(TAGS).map((lang) => [lang, sitePages(lang)]);
const versions = new Map();
for (const [lang, list] of built) for (const { key } of list) versions.set(key, [...(versions.get(key) ?? []), { lang, path: address(lang, key) }]);
const pages = [
  ...built.flatMap(([lang, list]) => list.map(({ key, ...page }) => ({ ...page, path: address(lang, key), lang, alternates: versions.get(key), ...(lang === 'en' ? {} : { llms: false }) }))),
  ...englishOnly,
];
const dist = fileURLToPath(new URL('../dist', import.meta.url));
console.log(`seo: ${writePages({ dist, site, pages, also: [] })} addresses in the sitemap`);
