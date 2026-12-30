import type { ReactNode } from 'react';
import KofiLink from './KofiLink';
import { WORDING } from '../lib/kofi';
import { STANDARD } from '../lib/standard';
import { FooterFold } from './FooterFold';

/** Wavy edge for the tip box (PLAYBOOK 5.10). */
const WAVE = 'M0 7Q24 0 49 7T98 7T147 7T196 7T245 7T294 7T343 7T390 7V14H0Z';

/**
 * Quiet footer (PLAYBOOK section 7): one support line, then privacy and contact. No cookie settings: analytics is cookieless (PLAYBOOK section 4).
 * Set `web={false}` in an Android build: Ko-fi is web only.
 */
export default function Footer({ contactEmail, feedbackHref, privacyHref = '/privacy', web = true, iosHint = false, termsHref, credits, children }:
  { contactEmail?: string; feedbackHref?: string; privacyHref?: string; web?: boolean; iosHint?: boolean; termsHref?: string; credits?: ReactNode; children?: ReactNode }) {
  return (
    <>
      {web && (
        <section className="footer-kofi-box" aria-labelledby="footer-kofi-heading">
      <div className="kit-footer-tip">
        <svg className="kit-footer-wave top" viewBox="0 0 390 14" preserveAspectRatio="none" aria-hidden="true"><path d={WAVE} /></svg>
        <p className="kit-footer-hearts" aria-hidden="true">♥ ♥ ♥</p>
        <div className="kit-footer-tip-body">
          <img src="/images/bex-avatar.jpg" alt="Becks" width={64} height={64} className="kit-footer-avatar" />
          <div>
            <h2 id="footer-kofi-heading" className="kit-footer-tip-heading">{WORDING.footerHeading}</h2>
            <p>{WORDING.footer}</p>
          </div>
        </div>
        <KofiLink placement="footer" label={WORDING.footerLink} />
        <svg className="kit-footer-wave bottom" viewBox="0 0 390 14" preserveAspectRatio="none" aria-hidden="true"><path d={WAVE} /></svg>
      </div>
        </section>
      )}
      <footer className="kit-footer">
      <div className="kit-footer-card">
        {feedbackHref && <p><a href={feedbackHref}>{STANDARD.links.feedback}</a></p>}
        <h2 className="kit-footer-heading">Footer</h2>
        <FooterFold>
          {credits}
          <p>
            <a href={privacyHref}>{STANDARD.links.privacy}</a>
            {contactEmail && <> <span aria-hidden="true">·</span> <a href={`mailto:${contactEmail}`}>{STANDARD.links.contact}</a></>}
            {termsHref && <> <span aria-hidden="true">·</span> <a href={termsHref}>{STANDARD.links.terms}</a></>}
          </p>
          {iosHint && <p>{STANDARD.iosHint}</p>}
          {children}
        </FooterFold>
      </div>
    </footer>
    </>
  );
}
