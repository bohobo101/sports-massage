'use client';

import type { ReactNode } from 'react';

/**
 * Any dead end: page not found, crash, offline, sign-in or save failure (PLAYBOOK section 5.4a).
 * Says what happened, then offers one main action, then other ways on.
 * Takes all its words as props, so every app (and both languages) can use it.
 */
export type Way = { label: string; href?: string; onClick?: () => void };

export default function Problem({ title, children, primary, others = [], extra, headingClass, bodyClass, className = 'problem', buttonClass = 'kit-btn kit-primary', linkClass, alert }: {
  title: string; children: string; primary: Way; others?: Way[]; extra?: ReactNode; headingClass?: string; bodyClass?: string; className?: string; buttonClass?: string; linkClass?: string; alert?: boolean;
}) {
  return (
    <section className={className} role={alert ? 'alert' : undefined}>
      <h1 tabIndex={-1} className={headingClass}>{title}</h1>
      <p className={bodyClass}>{children}</p>
      {primary.href
        ? <p><a className={buttonClass} href={primary.href}>{primary.label}</a></p>
        : <p><button type="button" className={buttonClass} onClick={primary.onClick}>{primary.label}</button></p>}
      {extra}
      {others.length > 0 && (
        <ul className="problem-ways">
          {others.map((w) => <li key={w.label}>{w.href ? <a className={linkClass} href={w.href}>{w.label}</a> : <button type="button" className="kit-link-btn" onClick={w.onClick}>{w.label}</button>}</li>)}
        </ul>
      )}
    </section>
  );
}
