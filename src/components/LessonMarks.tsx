/** Three small pips: filled for each stage reached. Shape and a text label carry the meaning, never colour alone. */
export default function LessonMarks({ marks }: { marks: number }) {
  if (!marks) return null;
  return (
    <span className="marks" role="img" aria-label={`Progress, ${marks} of 3`}>
      {[1, 2, 3].map((i) => <span key={i} className={`pip${i <= marks ? ' on' : ''}`} aria-hidden="true" />)}
    </span>
  );
}
