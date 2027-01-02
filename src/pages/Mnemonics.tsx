import { useT } from '../i18n';
import { MNEMONICS } from '../anatomy/mnemonics';

export default function Mnemonics() {
  const t = useT();
  return (
    <>
      <h1>{t('Memory aids')}</h1>
      <p className="lead">{t('Hooks to hang the hard lists on. The facts behind each one are checked against the sources listed.')}</p>
      <ul className="review-list">
        {MNEMONICS.map((m) => (
          <li key={m.id} className="kit-card review-item">
            <h2>{m.title}</h2>
            <p><strong>{m.hook}</strong></p>
            <ul>{m.unpack.map((u) => <li key={u}>{u}</li>)}</ul>
            {m.note && <p>{m.note}</p>}
            <p className="sources">{t('Sources:')} {m.sources.map((s) => (
              <a key={s.url} href={s.url} target="_blank" rel="noopener">{s.title}<span className="kit-sr-only"> {t('(opens in a new tab)')}</span></a>
            ))}</p>
          </li>
        ))}
      </ul>
      <p><a href="/muscle-cards">{t('Muscle cards')}</a> · <a href="/lessons">{t('Back to lessons')}</a></p>
    </>
  );
}
