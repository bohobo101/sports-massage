import { useEffect, useRef, useState, type ReactNode } from 'react';
import { NAV_ICONS } from '../lib/navIcons';
import { useT } from '../src/i18n';

export type NavItem = { href: string; label: string; icon: keyof typeof NAV_ICONS; current?: boolean };
export type MenuItem = { label: string; icon: keyof typeof NAV_ICONS; href?: string; onClick?: () => void };

export function NavIcon({ name }: { name: keyof typeof NAV_ICONS }) {
  return <svg className="kit-nav-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={NAV_ICONS[name]} /></svg>;
}

type LinkRender = (p: { href: string; className?: string; current?: boolean; children: ReactNode; onClick?: () => void }) => ReactNode;
const plainLink: LinkRender = ({ href, className, current, children, onClick }) =>
  <a href={href} className={className} aria-current={current ? 'page' : undefined} onClick={onClick}>{children}</a>;

/**
 * Shared header (PLAYBOOK 5.13): slim gradient bar with logo and app name on the left, tabs inline from 768px,
 * and a white Menu pill that opens an Airbnb-style card. Under 360px the tabs fold into the card.
 * Set the gradient with `--kit-g1` and `--kit-g2`. Pair with `TabBar` on phones. Wording is B3x's to approve.
 * Pass `renderLink` for a router link (it must set `aria-current`). Pass `tip` (web only) for the tea link at the foot of the Menu card (B3x, 15 Dec).
 */
export default function AppHeader({ appName, logoSrc, homeHref = '/', tabs = [], menuItems, renderLink = plainLink, tip }:
  { appName: string; logoSrc: string; homeHref?: string; tabs?: NavItem[]; menuItems: MenuItem[]; renderLink?: LinkRender; tip?: { href: string; onClick?: () => void } }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    const click = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('keydown', key); document.addEventListener('mousedown', click);
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('mousedown', click); };
  }, [open]);
  const close = () => setOpen(false);
  return (
    <header className="kit-bar">
      <div className="kit-bar-wrap" ref={box}>
        <div className="kit-bar-in">
          {renderLink({ href: homeHref, className: 'kit-brand', children: <>
            <img src={logoSrc} alt="" width={40} height={40} /><span>{appName}</span><span className="kit-sr-only">, {t('home')}</span></> })}
          {tabs.length > 0 && (
            <nav aria-label={t('Main')}><ul className="kit-top-links">
              {tabs.map((t) => <li key={t.href}>{renderLink({ href: t.href, current: t.current, children: <><NavIcon name={t.icon} /><span>{t.label}</span></> })}</li>)}
            </ul></nav>
          )}
          <button ref={btn} type="button" className="kit-menu-btn" aria-expanded={open} aria-controls="kit-menu" onClick={() => setOpen(!open)}>
            <NavIcon name={open ? 'close' : 'menu'} /><span>{open ? t('Close') : t('Menu')}</span>
          </button>
        </div>
        <nav className="kit-menu" id="kit-menu" aria-label={t('More')} hidden={!open}>
          <ul>
            {tabs.map((t) => <li key={t.href} className="kit-narrow-only">{renderLink({ href: t.href, current: t.current, onClick: close, children: <><NavIcon name={t.icon} /><span>{t.label}</span></> })}</li>)}
            {tabs.length > 0 && <li className="kit-narrow-only"><hr /></li>}
            {menuItems.map((m) => (
              <li key={m.label}>
                {m.href ? renderLink({ href: m.href, onClick: close, children: <><NavIcon name={m.icon} /><span>{m.label}</span></> })
                  : <button type="button" onClick={() => { close(); m.onClick?.(); }}><NavIcon name={m.icon} /><span>{m.label}</span></button>}
              </li>
            ))}
          </ul>
          {tip && (
            <div className="kit-menu-tip">
              <a href={tip.href} target="_blank" rel="noopener" data-placement="menu" onClick={() => { close(); tip.onClick?.(); }}>
                <span aria-hidden="true">☕</span><span>{t('Free, no ads. Leave a £3\u00a0tip')}</span><span aria-hidden="true">↗</span><span className="kit-sr-only"> {t('(opens Ko-fi in a new tab)')}</span>
              </a>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}

/** Phone tab bar (up to five tabs, icon plus 1rem label). Gradient bar; the current tab has a dark overlay and an underline. Hidden from 768px and under 360px. */
export function TabBar({ tabs, renderLink = plainLink }: { tabs: NavItem[]; renderLink?: LinkRender }) {
  const t = useT();
  if (!tabs.length) return null;
  return (
    <nav className="kit-tabs" aria-label={t('Main menu')}>
      <ul>{tabs.map((t) => <li key={t.href}>{renderLink({ href: t.href, current: t.current, children: <><NavIcon name={t.icon} /><span>{t.label}</span></> })}</li>)}</ul>
    </nav>
  );
}
