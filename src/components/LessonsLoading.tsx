import { useT } from '../i18n';
/** Shown for a moment while the lesson text loads. Suggested wording, for B3x to approve. */
export default function LessonsLoading() {
  const t = useT();
  return <p role="status" className="loading-lessons">{t('Loading the lessons…')}</p>;
}
