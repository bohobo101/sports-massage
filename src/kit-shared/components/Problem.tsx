'use client';

/**
 * Any dead end: page not found, offline, sign-in or save failure (PLAYBOOK section 5.4a).
 * Says what happened, then offers the next best action first and other ways on after it.
 * Takes all its words as props, so every app (and both languages) can use it.
 */
export type Way = { label: string; href?: string; onClick?: () => void };

export default function Problem({ title, children, primary, others = [], heading: Heading = 'h1', className = 'kit-card kit-empty', buttonClass = 'kit-btn kit-primary' }: {
  title: string; children: string; primary: Way; others?: Way[]; heading?: 'h1' | 'h2'; className?: string; buttonClass?: string;
}) {
  return (
    <section className={className} role={Heading === 'h2' ? 'alert' : undefined}>
      <Heading tabIndex={-1}>{title}</Heading>
      <p>{children}</p>
      {primary.href
        ? <p><a className={buttonClass} href={primary.href}>{primary.label}</a></p>
        : <p><button type="button" className={buttonClass} onClick={primary.onClick}>{primary.label}</button></p>}
      {others.length > 0 && (
        <ul className="problem-ways">
          {others.map((w) => <li key={w.label}>{w.href ? <a href={w.href}>{w.label}</a> : <button type="button" className="kit-link-btn" onClick={w.onClick}>{w.label}</button>}</li>)}
        </ul>
      )}
    </section>
  );
}
