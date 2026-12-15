import { STANDARD } from '../lib/standard';

/** 404 screen (PLAYBOOK section 5.15). Focus the h1 on route change, as for every page. */
export default function NotFound({ homeHref = '/' }: { homeHref?: string }) {
  const t = STANDARD.notFound;
  return (
    <section className="kit-card kit-empty">
      <h1 tabIndex={-1}>{t.title}</h1>
      <p>{t.body}</p>
      <a className="kit-btn kit-primary" href={homeHref}>{t.action}</a>
    </section>
  );
}
