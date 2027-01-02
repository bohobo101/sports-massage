import { useT } from '../i18n';
import { APP_NAME, CONTACT_EMAIL } from '../config';

/** Built from templates/docs/PRIVACY-TEMPLATE.md. Draft until B3x has checked it. */
export default function Privacy() {
  const t = useT();
  const contact = CONTACT_EMAIL
    ? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
    : <>{t('the')} <a href="/feedback">{t('feedback form')}</a></>;
  return (
    <>
      <h1>{t('Privacy notice')}</h1>
      <p>{t('Last updated 9 December 2026')}</p>

      <h2>{t('Who we are')}</h2>
      <p>{t('{app} is made by Becks (After Dark Designs).', { app: APP_NAME })} {t('You can contact Becks using')} {contact}.</p>

      <h2>{t('What we collect')}</h2>
      <ul>
        <li>{t('Your progress, saved in your browser on this device')}</li>
        <li>{t('If you sign in: your email address, your name if you use Google, and your progress, stored in Google Firebase')}</li>
        <li>{t('Feedback you choose to send us, linked to your account so we can reply')}</li>
        <li>{t('Page views: Cloudflare Web Analytics counts pages visited in total. It does not record how you use the lessons, and does not identify you')}</li>
      </ul>

      <h2>{t('Cookies and analytics')}</h2>
      <p>{t('We use no cookies for analytics. Cloudflare Web Analytics sets no cookies and stores nothing on your device, so there is no cookie bar.')}</p>
      <p>{t('We never use advertising cookies.')}</p>

      <h2>{t('Hosting')}</h2>
      <p>{t('The app is hosted on Google Firebase Hosting, in line with Google’s own privacy terms. Like any website host, it keeps ordinary server logs, such as IP addresses.')}</p>

      <h2>{t('How long we keep things')}</h2>
      <ul>
        <li>{t('Account data: until you delete your account')}</li>
        <li>{t('Feedback: as long as we need it to deal with your message')}</li>
        <li>{t('Page-view counts: under Cloudflare’s retention settings')}</li>
      </ul>

      <h2>{t('We do not sell your information')}</h2>
      <p>{t('We do not sell your information or share it for advertising.')}</p>

      <h2>{t('Your rights')}</h2>
      <p>{t('You can ask what we hold about you, and ask us to correct or delete it. You can delete your account and saved progress yourself on the')} <a href="/account">{t('account page')}</a>.</p>
      <p>{t('If you are unhappy with how we use your information, you can complain to the')} <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener">{t('Information Commissioner’s Office')} {t('(opens in a new tab)')}</a>.</p>

      <h2>{t('Changes')}</h2>
      <p>{t('The date at the top shows when this page last changed.')}</p>
      <h2>{t('Credits')}</h2>
      <p>{t('Faces in success and failure messages: Fluent Emoji by Microsoft, MIT licence. The licence text is in')} <code>src/assets/fluent-emoji/LICENSE.txt</code>.</p>
    </>
  );
}
