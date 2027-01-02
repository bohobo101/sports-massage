import { useT } from '../i18n';
import { APP_NAME, CONTACT_EMAIL } from '../config';

/** Public page at /delete-account for the Play Store data safety link. No sign-in needed to read it. Wording is a suggestion until B3x approves it. */
export default function DeleteAccountPage() {
  const t = useT();
  return (
    <>
      <h1>{t('Delete your account')}</h1>
      <div className="kit-card">
        <p>{t('You can delete your {app} account yourself, in the app.', { app: APP_NAME })}</p>
        <h2>{t('How to delete it')}</h2>
        <ol>
          <li>{t('Open the app and sign in.')}</li>
          <li>{t('Go to Account.')}</li>
          <li>{t('Choose Delete my account.')}</li>
          <li>{t('Type delete to confirm, then choose Delete my account again.')}</li>
        </ol>
        <p><a className="kit-btn kit-primary" href="/account">{t('Go to Account')}</a></p>
      </div>
      <div className="kit-card">
        <h2>{t('What is removed')}</h2>
        <ul>
          <li>{t('Your sign-in account, including your email address.')}</li>
          <li>{t('Your saved progress, which is synced to your account from every device.')}</li>
        </ul>
        <p>{t('Progress kept in this browser stays here until you clear it.')}</p>
      </div>
      {CONTACT_EMAIL && (
        <div className="kit-card">
          <h2>{t('Can’t sign in?')}</h2>
          <p>{t('Email')} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> {t('and we will delete your account for you.')}</p>
        </div>
      )}
      <p><a href="/privacy">{t('Privacy')}</a></p>
    </>
  );
}
