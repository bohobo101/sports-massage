import type { ReactNode } from 'react';

/**
 * Empty state (PLAYBOOK sections 5.12 and 5.15): a positive title, one line saying why it is empty and what to do,
 * and one action. Use only where the screen is the main task; hide empty secondary sections instead.
 */
export default function EmptyState({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <section className="kit-card kit-empty">
      <h2>{title}</h2>
      <p>{children}</p>
      {action}
    </section>
  );
}
