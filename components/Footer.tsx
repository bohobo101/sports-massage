import type { ReactNode } from 'react';
import TipBox from '../src/kit-shared/components/TipBox';
import { STANDARD } from '../lib/standard';
import { FooterFold } from './FooterFold';

/**
 * Quiet footer (PLAYBOOK section 7): the shared Ko-fi tip box, then the footer card with privacy and contact. No cookie settings: analytics is cookieless (PLAYBOOK section 4).
 * Set `web={false}` in an Android build: Ko-fi is web only.
 */
export default function Footer({ contactEmail, feedbackHref, privacyHref = '/privacy', web = true, iosHint = false, termsHref, credits, children }:
  { contactEmail?: string; feedbackHref?: string; privacyHref?: string; web?: boolean; iosHint?: boolean; termsHref?: string; credits?: ReactNode; children?: ReactNode }) {
  return (
    <>
      {web && <TipBox photoSrc="/images/bex-avatar.jpg" />}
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
