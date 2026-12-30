import KofiLink from './KofiLink';
import { WORDING } from '../lib/kofi';

/** The small outlined tip pill under the first intro text, never in the header bar (PLAYBOOK section 5.10). Web only. */
export default function TipPill() {
  return <p className="kofi-pill-row"><KofiLink spot="pill" look="pill" cup label={WORDING.pillLink} /></p>;
}
