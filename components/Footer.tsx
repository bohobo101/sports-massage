import KofiLink from './KofiLink';
import { clearConsent } from '../lib/analytics';
import { WORDING } from '../lib/kofi';

/**
 * Quiet footer (PLAYBOOK section 7): one support line, then privacy, contact and cookie settings.
 * Set `web={false}` in an Android build: Ko-fi is web only.
 */
export default function Footer({ onChangeCookies, contactEmail, privacyHref = '/privacy', web = true, iosHint = false, dedication }:
  { onChangeCookies: () => void; contactEmail?: string; privacyHref?: string; web?: boolean; iosHint?: boolean; dedication?: string }) {
  return (
    <footer className="kit-footer">
      {dedication && <p>{dedication}</p>}
      {web && <p>{WORDING.footer} <span aria-hidden="true">·</span> <KofiLink placement="footer" /></p>}
      <p>
        <a href={privacyHref}>Privacy</a>
        {contactEmail && <> <span aria-hidden="true">·</span> <a href={`mailto:${contactEmail}`}>Contact</a></>}
        {' '}<span aria-hidden="true">·</span>{' '}
        <button type="button" className="kit-link-btn" onClick={() => { clearConsent(); onChangeCookies(); window.scrollTo(0, 0); }}>
          Change cookie settings
        </button>
      </p>
      {iosHint && <p>On iPhone, tap Share then Add to Home Screen to install</p>}
    </footer>
  );
}
