import KofiLink from './KofiLink';
import { WORDING } from '../lib/kofi';

/** Wavy edge drawn as an SVG, top and bottom of the box. */
const WAVE = 'M0 7Q24 0 49 7T98 7T147 7T196 7T245 7T294 7T343 7T390 7V14H0Z';

/**
 * The Ko-fi tip box (PLAYBOOK section 5.10). Goes ABOVE the footer card on every page, never inside it. Web only.
 * `photoSrc` is the Becks photo in the app's public folder (copy `assets/becks.jpg`).
 */
export default function TipBox({ photoSrc }: { photoSrc: string }) {
  return (
    <section className="kofi-box-wrap" aria-labelledby="kofi-box-heading">
      <div className="kofi-box">
        <svg className="kofi-wave kofi-wave-top" viewBox="0 0 390 14" preserveAspectRatio="none" aria-hidden="true"><path d={WAVE} /></svg>
        <p className="kofi-hearts" aria-hidden="true">♥ ♥ ♥</p>
        <div className="kofi-box-body">
          <img src={photoSrc} alt="Becks" width={64} height={64} className="kofi-box-photo" />
          <div>
            <h2 id="kofi-box-heading" className="kofi-box-heading">{WORDING.footerHeading}</h2>
            <p>{WORDING.footer}</p>
          </div>
        </div>
        <KofiLink spot="footer" look="outline" label={WORDING.footerLink} />
        <svg className="kofi-wave kofi-wave-bottom" viewBox="0 0 390 14" preserveAspectRatio="none" aria-hidden="true"><path d={WAVE} /></svg>
      </div>
    </section>
  );
}
