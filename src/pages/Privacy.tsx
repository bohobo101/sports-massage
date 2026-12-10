import { APP_NAME, CONTACT_EMAIL } from '../config';

/** Built from templates/docs/PRIVACY-TEMPLATE.md. Draft until B3x has checked it. */
export default function Privacy() {
  const contact = CONTACT_EMAIL
    ? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
    : <>the <a href="/feedback">feedback form</a></>;
  return (
    <>
      <h1>Privacy notice</h1>
      <p>Last updated 9 December 2026</p>

      <h2>Who we are</h2>
      <p>{APP_NAME} is made by Becks (After Dark Designs). You can contact Becks using {contact}.</p>

      <h2>What we collect</h2>
      <ul>
        <li>Your progress, saved in your browser on this device</li>
        <li>If you sign in: your email address, your name if you use Google, and your progress, stored in Google Firebase</li>
        <li>Feedback you choose to send us, linked to your account so we can reply</li>
        <li>Page views: Cloudflare Web Analytics counts pages visited in total. It does not record how you use the lessons, and does not identify you</li>
      </ul>

      <h2>Cookies and analytics</h2>
      <p>We use no cookies for analytics. Cloudflare Web Analytics sets no cookies and stores nothing on your device, so there is no cookie bar.</p>
      <p>We never use advertising cookies.</p>

      <h2>Hosting</h2>
      <p>The app is hosted on Google Firebase Hosting, in line with Google’s own privacy terms. Like any website host, it keeps ordinary server logs, such as IP addresses.</p>

      <h2>How long we keep things</h2>
      <ul>
        <li>Account data: until you delete your account</li>
        <li>Feedback: as long as we need it to deal with your message</li>
        <li>Page-view counts: under Cloudflare’s retention settings</li>
      </ul>

      <h2>We do not sell your information</h2>
      <p>We do not sell your information or share it for advertising.</p>

      <h2>Your rights</h2>
      <p>You can ask what we hold about you, and ask us to correct or delete it. You can delete your account and saved progress yourself on the <a href="/account">account page</a>.</p>
      <p>If you are unhappy with how we use your information, you can complain to the <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener">Information Commissioner’s Office (opens in a new tab)</a>.</p>

      <h2>Changes</h2>
      <p>The date at the top shows when this page last changed.</p>
      <h2>Credits</h2>
      <p>Faces in success and failure messages: Fluent Emoji by Microsoft, MIT licence. The licence text is in <code>src/assets/fluent-emoji/LICENSE.txt</code>.</p>
    </>
  );
}
