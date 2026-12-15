import { STANDARD } from '../lib/standard';

/** Shown in place of a page that needs the network when there is none (PLAYBOOK section 5.15). */
export default function OfflineNotice({ onRetry }: { onRetry?: () => void }) {
  const t = STANDARD.offline;
  return (
    <section className="kit-card kit-empty" role="status">
      <h1 tabIndex={-1}>{t.title}</h1>
      <p>{t.body}</p>
      {onRetry && <button type="button" className="kit-btn kit-primary" onClick={onRetry}>{t.action}</button>}
    </section>
  );
}
