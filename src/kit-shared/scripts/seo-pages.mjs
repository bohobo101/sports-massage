// Writes real HTML pages and a sitemap into a built app, so search engines and AI search can read it without running JavaScript.
// PLAYBOOK section 7.8. Shared: never edit this file inside an app. Each app has its own short scripts/seo.mjs that says which pages.
import { mkdirSync, readFileSync, writeFileSync, appendFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** A description of at most 155 characters, cut at a word. */
export function short(text, max = 155) {
  const t = String(text).replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
  return t.length <= max ? t : `${t.slice(0, t.lastIndexOf(' ', max - 1)).replace(/[,;:.]$/, '')}…`;
}

/**
 * Questions and answers, shown on the page and described for search engines and AI search (PLAYBOOK section 7.8).
 * list: [question, answer] pairs in plain text. Only ask what the app can answer truthfully.
 */
export function faq(list, { heading = 'Questions and answers', lang } = {}) {
  return {
    body: `<h2>${esc(heading)}</h2>${list.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}`,
    jsonld: { '@context': 'https://schema.org', '@type': 'FAQPage', ...(lang ? { inLanguage: lang } : {}), mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  };
}

const setContent = (html, attr, value) => html.replace(new RegExp(`(<meta\\s+${attr}\\s+content=")[^"]*(")`), (_, a, b) => a + esc(value) + b);

const LOCALES = { en: 'en_GB', fr: 'fr_FR', es: 'es_ES', de: 'de_DE' };
const NAMES = { en: 'English', fr: 'Français', es: 'Español', de: 'Deutsch' };

// Every language version lists all of them, itself included, with English as x-default (Google Search Central, localized versions).
const versions = (site, alternates) => [...alternates, ...alternates.filter((a) => a.lang === 'en').map((a) => ({ ...a, lang: 'x-default' }))].map((a) => ({ lang: a.lang, href: site + a.path }));

/**
 * dist: the built folder. site: "https://app.example" with no slash at the end.
 * pages: { path: '/lessons/x', title, description, body (trusted HTML), jsonld?, app: false for a page with no app script }.
 * llms: false keeps a page out of llms.txt (long lists of similar pages).
 * For a page in more than one language: lang ('en', 'fr', 'es' or 'de') and alternates, [{ lang, path }] for every version
 * including this one. The page gets hreflang links, the right <html lang>, links to the other versions and sitemap alternates.
 * also: other public paths for the sitemap. The page at "/" keeps its own head and only gains the body.
 */
export function writePages({ dist, site, pages, also = [] }) {
  const shell = readFileSync(join(dist, 'index.html'), 'utf8');
  if (!/<div id="root"><\/div>/.test(shell)) throw new Error('index.html needs an empty <div id="root"></div>');
  for (const p of pages) {
    let html = shell;
    if (p.path !== '/') {
      const url = site + p.path;
      html = html
        .replace(/<title>[^<]*<\/title>/, () => `<title>${esc(p.title)}</title>`)
        .replace(/(<link rel="canonical" href=")[^"]*(")/, (_, a, b) => a + url + b)
        // The home page's description of the whole app would be wrong here.
        .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, '');
      for (const attr of ['name="description"', 'property="og:description"', 'name="twitter:description"']) html = setContent(html, attr, p.description);
      for (const attr of ['property="og:title"', 'name="twitter:title"']) html = setContent(html, attr, p.title);
      html = setContent(html, 'property="og:url"', url);
    }
    if (p.lang && p.lang !== 'en') {
      html = html.replace(/(<html[^>]*\slang=")[^"]*(")/, (_, a, b) => a + p.lang + b);
      html = setContent(html, 'property="og:locale"', LOCALES[p.lang]);
    }
    if (p.alternates) html = html.replace('</head>', () => `${versions(site, p.alternates).map((a) => `<link rel="alternate" hreflang="${a.lang}" href="${esc(a.href)}" />`).join('\n')}\n</head>`);
    if (p.jsonld) html = html.replace('</head>', () => `<script type="application/ld+json">${JSON.stringify(p.jsonld).replace(/</g, '\\u003c')}</script>\n</head>`);
    if (p.app === false) html = html.replace(/\s*<script type="module"[^>]*><\/script>/g, '').replace(/\s*<link rel="modulepreload"[^>]*>/g, '').replace(/\s*<noscript>[\s\S]*?<\/noscript>/, '');
    const languages = (p.alternates ?? []).filter((a) => a.lang !== p.lang);
    const switcher = languages.length ? `<ul class="seo-langs">${languages.map((a) => `<li><a href="${a.path}" hreflang="${a.lang}" lang="${a.lang}">${NAMES[a.lang]}</a></li>`).join('')}</ul>` : '';
    html = html.replace('<div id="root"></div>', () => `<div id="root"><main class="kit-wrap seo-page">${p.body}${switcher}</main></div>`);
    const folder = join(dist, p.path);
    mkdirSync(folder, { recursive: true });
    writeFileSync(join(folder, 'index.html'), html);
  }
  const urls = [...new Set([...pages.map((p) => p.path), ...also])];
  const alternates = new Map(pages.filter((p) => p.alternates).map((p) => [p.path, p.alternates]));
  const links = (u) => versions(site, alternates.get(u) ?? []).map((a) => `<xhtml:link rel="alternate" hreflang="${a.lang}" href="${esc(a.href)}"/>`).join('');
  const xhtml = alternates.size ? ' xmlns:xhtml="http://www.w3.org/1999/xhtml"' : '';
  writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${xhtml}>\n${urls.map((u) => `  <url><loc>${esc(site + u)}</loc>${links(u)}</url>`).join('\n')}\n</urlset>\n`);
  const llms = join(dist, 'llms.txt');
  const extra = pages.filter((p) => p.path !== '/' && p.llms !== false);
  if (existsSync(llms) && extra.length) appendFileSync(llms, `\n## Guides\n${extra.map((p) => `- [${p.title}](${site}${p.path}): ${p.description}`).join('\n')}\n`);
  return urls.length;
}
