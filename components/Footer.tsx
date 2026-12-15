import KofiLink from './KofiLink';
import { WORDING } from '../lib/kofi';

/**
 * Quiet footer (PLAYBOOK section 7): one support line, then privacy and contact. No cookie settings: analytics is cookieless (PLAYBOOK section 4).
 * Set `web={false}` in an Android build: Ko-fi is web only.
 */
export default function Footer({ contactEmail, feedbackHref, privacyHref = '/privacy', web = true, iosHint = false, dedication }:
  { contactEmail?: string; feedbackHref?: string; privacyHref?: string; web?: boolean; iosHint?: boolean; dedication?: string }) {
  return (
    <footer className="kit-footer">
      {dedication && <p>{dedication}</p>}
      {web && (
        <div className="kit-footer-tip">
          <span className="kit-footer-cup" aria-hidden="true">☕</span>
          <p>{WORDING.footer}</p>
          <KofiLink placement="footer" icon={false} />
        </div>
      )}
      <p>
        {feedbackHref && <><a href={feedbackHref}>Feedback</a> <span aria-hidden="true">·</span> </>}<a href={privacyHref}>Privacy</a>
        {contactEmail && <> <span aria-hidden="true">·</span> <a href={`mailto:${contactEmail}`}>Contact</a></>}
      </p>
      {iosHint && <p>On iPhone, tap Share then Add to Home Screen to install</p>}
    </footer>
  );
}
