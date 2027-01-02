import { useT } from '../i18n';
/** Three small pips: filled for each stage reached. Shape and a text label carry the meaning, never colour alone. */
export default function LessonMarks({ marks }: { marks: number }) {
  const t = useT();
  if (!marks) return null;
  return (
    <span className="marks" role="img" aria-label={t('Progress, {n} of 3', { n: marks })}>
      {[1, 2, 3].map((i) => <span key={i} className={`pip${i <= marks ? ' on' : ''}`} aria-hidden="true" />)}
    </span>
  );
}
