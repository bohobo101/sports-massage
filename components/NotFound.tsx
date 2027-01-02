import { useT } from '../src/i18n';
import { STANDARD } from '../lib/standard';

/** 404 screen (PLAYBOOK section 5.15). Focus the h1 on route change, as for every page. */
export default function NotFound({ homeHref = '/' }: { homeHref?: string }) {
  const t = useT();
  const w = STANDARD.notFound;
  return (
    <section className="kit-card kit-empty">
      <h1 tabIndex={-1}>{t(w.title)}</h1>
      <p>{t(w.body)}</p>
      <a className="kit-btn kit-primary" href={homeHref}>{t(w.action)}</a>
    </section>
  );
}
