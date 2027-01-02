import { useT } from '../src/i18n';
import { useState, type ReactNode } from 'react';

/** Faded footer section with Show more (PLAYBOOK 5.8, footer order 5.10). All text stays in the page. */
export function FooterFold({ children }: { children: ReactNode }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const id = 'footer-fold';
  return (
    <div className="footer-fold">
      <div id={id} className={`footer-fold-body${open ? ' open' : ''}`}>{children}</div>
      <button type="button" className="footer-fold-btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {open ? t('Show less') : t('Show more')}
        <svg className={`footer-fold-chevron${open ? ' up' : ''}`} width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    </div>
  );
}
