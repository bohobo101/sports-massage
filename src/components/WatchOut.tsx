import { gotchaFor, type Gotcha } from '../lessons/gotchas';
import { gotchaText } from '../lessons/gotchas-i18n';
import { useLang } from '../kit-shared/components/Language';
import { useT } from '../i18n';

/** One gotcha and a quick self-test, in the learner's language (English is the fallback). */
export function GotchaBody({ g }: { g: Gotcha }) {
  const t = useT();
  const s = gotchaText(g, useLang());
  return (
    <>
      <p lang={s.lang}>{s.text}</p>
      <details>
        <summary>{t('Test yourself')}</summary>
        <p lang={s.lang}>{s.ask}</p>
        <details>
          <summary>{t('Show the answer')}</summary>
          <p lang={s.lang}>{s.answer}</p>
        </details>
      </details>
    </>
  );
}

/** The 'Watch out' box inside a lesson section, if that section has a gotcha. */
export default function WatchOut({ sectionId }: { sectionId: string }) {
  const t = useT();
  const g = gotchaFor(sectionId);
  const lang = useLang();
  if (!g) return null;
  const s = gotchaText(g, lang);
  return (
    <aside className="kit-card watch-out" aria-labelledby={`${sectionId}-watch`}>
      <h3 id={`${sectionId}-watch`}>{t('Watch out')}: <span lang={s.lang}>{s.title}</span></h3>
      <GotchaBody g={g} />
      <p><a href="/mix-ups">{t('All common mix-ups')}</a></p>
    </aside>
  );
}
