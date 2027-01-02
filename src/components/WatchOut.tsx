import { gotchaFor, type Gotcha } from '../lessons/gotchas';
import { useT } from '../i18n';

/** One gotcha and a quick self-test. English only for now, so it is marked lang="en". */
export function GotchaBody({ g }: { g: Gotcha }) {
  const t = useT();
  return (
    <>
      <p lang="en">{g.text}</p>
      <details>
        <summary>{t('Test yourself')}</summary>
        <p lang="en">{g.ask}</p>
        <details>
          <summary>{t('Show the answer')}</summary>
          <p lang="en">{g.answer}</p>
        </details>
      </details>
    </>
  );
}

/** The 'Watch out' box inside a lesson section, if that section has a gotcha. */
export default function WatchOut({ sectionId }: { sectionId: string }) {
  const t = useT();
  const g = gotchaFor(sectionId);
  if (!g) return null;
  return (
    <aside className="kit-card watch-out" aria-labelledby={`${sectionId}-watch`}>
      <h3 id={`${sectionId}-watch`}>{t('Watch out')}: <span lang="en">{g.title}</span></h3>
      <GotchaBody g={g} />
      <p><a href="/mix-ups">{t('All common mix-ups')}</a></p>
    </aside>
  );
}
