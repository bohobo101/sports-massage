import { useT } from '../src/i18n';
import type { ReactNode } from 'react';
import frowning from '../src/assets/fluent-emoji/frowning-face.svg';
import heartEyes from '../src/assets/fluent-emoji/smiling-face-heart-eyes.svg';

/**
 * Failure and success messages (PLAYBOOK section 21). Every message has a face, a bold lead word and words
 * that say what happened. Faces are decoration (empty alt), so the words carry the meaning. Failures use a
 * solid border and role="alert"; successes use a double border and role="status", so colour is never the only cue.
 * Faces: Microsoft Fluent Emoji, MIT licence (see src/assets/fluent-emoji/LICENSE.txt).
 */
export function ErrorMessage({ children }: { children: ReactNode }) {
  const t = useT();
  return (
    <div className="kit-message kit-message-error" role="alert">
      <img className="kit-message-face" src={frowning} alt="" width={40} height={40} />
      <p><strong>{t('Oops!')}</strong> {children}</p>
    </div>
  );
}

export function SuccessMessage({ children }: { children: ReactNode }) {
  const t = useT();
  return (
    <div className="kit-message kit-message-success" role="status">
      <img className="kit-message-face" src={heartEyes} alt="" width={40} height={40} />
      <p><strong>{t('Good job!')}</strong> {children}</p>
    </div>
  );
}
