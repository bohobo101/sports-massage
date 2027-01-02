import { useLang } from '../src/kit-shared/components/Language';
import { useT } from '../src/i18n';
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
  const t = useT();
  const lang = useLang();
  return (
    <>
      {web && <TipBox photoSrc="/images/bex-avatar.jpg" lang={lang} />}
      <footer className="kit-footer">
      <div className="kit-footer-card">
        {feedbackHref && <p><a href={feedbackHref}>{t(STANDARD.links.feedback)}</a></p>}
        <h2 className="kit-footer-heading">{t('Footer')}</h2>
        <FooterFold>
          {credits}
          {iosHint && <p>{t(STANDARD.iosHint)}</p>}
          {children}
        </FooterFold>
        <p>
          <a href={privacyHref}>{t(STANDARD.links.privacy)}</a>
          {contactEmail && <> <span aria-hidden="true">·</span> <a href={`mailto:${contactEmail}`}>{t(STANDARD.links.contact)}</a></>}
          {termsHref && <> <span aria-hidden="true">·</span> <a href={termsHref}>{t(STANDARD.links.terms)}</a></>}
        </p>
      </div>
    </footer>
    </>
  );
}
