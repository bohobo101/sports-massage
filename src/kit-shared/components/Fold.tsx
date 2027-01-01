'use client';
import { useEffect, useState, type ReactNode } from 'react';

/**
 * Tap-to-open section for long, rarely needed parts of a page (PLAYBOOK section 5.9). The heading sits
 * inside the summary so it stays in the outline. Opens by itself when the page link points at it
 * (for example /progress/#feedback-h). Closed by default; never opens on a timer.
 */
export default function Fold({ id, title, children, open = false }: {
  id: string;
  title: string;
  children: ReactNode;
  open?: boolean;
}) {
  const [isOpen, setOpen] = useState(open);
  useEffect(() => {
    if (window.location.hash !== `#${id}`) return;
    setOpen(true);
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }));
  }, [id]);
  return (
    <details className="kit-fold" open={isOpen} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>
        <h2 id={id}>{title}</h2>
        <svg className="kit-fold-chevron" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
          <path d="M7.4 8.6 12 13.2l4.6-4.6L18 10l-6 6-6-6z" fill="currentColor" />
        </svg>
      </summary>
      <div className="kit-fold-body">{children}</div>
    </details>
  );
}
