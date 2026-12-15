import type { ReactNode } from 'react';
import KofiLink from './KofiLink';
import { WORDING } from '../lib/kofi';
import { STANDARD } from '../lib/standard';

/**
 * Quiet footer (PLAYBOOK section 7): one support line, then privacy and contact. No cookie settings: analytics is cookieless (PLAYBOOK section 4).
 * Set `web={false}` in an Android build: Ko-fi is web only.
 */
export default function Footer({ contactEmail, feedbackHref, privacyHref = '/privacy', web = true, iosHint = false, termsHref, children }:
  { contactEmail?: string; feedbackHref?: string; privacyHref?: string; web?: boolean; iosHint?: boolean; termsHref?: string; children?: ReactNode }) {
  return (
    <footer className="kit-footer">
      {web && (
        <div className="kit-footer-tip">
          <p>{WORDING.footer}</p>
          <KofiLink placement="footer" />
        </div>
      )}
      <p>
        {feedbackHref && <><a href={feedbackHref}>{STANDARD.links.feedback}</a> <span aria-hidden="true">·</span> </>}<a href={privacyHref}>{STANDARD.links.privacy}</a>
        {contactEmail && <> <span aria-hidden="true">·</span> <a href={`mailto:${contactEmail}`}>{STANDARD.links.contact}</a></>}
        {termsHref && <> <span aria-hidden="true">·</span> <a href={termsHref}>{STANDARD.links.terms}</a></>}
      </p>
      {iosHint && <p>{STANDARD.iosHint}</p>}
      {children}
    </footer>
  );
}
