import { APP_NAME, CONTACT_EMAIL } from '../config';

/** Public page at /delete-account for the Play Store data safety link. No sign-in needed to read it. Wording is a suggestion until B3x approves it. */
export default function DeleteAccountPage() {
  return (
    <>
      <h1>Delete your account</h1>
      <div className="kit-card">
        <p>You can delete your {APP_NAME} account yourself, in the app.</p>
        <h2>How to delete it</h2>
        <ol>
          <li>Open the app and sign in.</li>
          <li>Go to Account.</li>
          <li>Choose Delete my account.</li>
          <li>Type delete to confirm, then choose Delete my account again.</li>
        </ol>
        <p><a className="kit-btn kit-primary" href="/account">Go to Account</a></p>
      </div>
      <div className="kit-card">
        <h2>What is removed</h2>
        <ul>
          <li>Your sign-in account, including your email address.</li>
          <li>Your saved progress, which is synced to your account from every device.</li>
        </ul>
        <p>Progress kept in this browser stays here until you clear it.</p>
      </div>
      {CONTACT_EMAIL && (
        <div className="kit-card">
          <h2>Cannot sign in?</h2>
          <p>Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we will delete your account for you.</p>
        </div>
      )}
      <p><a href="/privacy">Privacy</a></p>
    </>
  );
}
