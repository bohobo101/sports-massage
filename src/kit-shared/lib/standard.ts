/**
 * Shared wording and small helpers for every app (PLAYBOOK section 5.15).
 * Wording marked SUGGESTION is Claude's proposal: B3x approves or rewrites it before it ships.
 * No em dashes. No closing full stop on words and short phrases.
 */
export const STANDARD = {
  /** Footer and menu link labels, in this order: Feedback, Privacy, Contact (Terms only where an app needs it). */
  links: { feedback: 'Feedback', privacy: 'Privacy', contact: 'Contact', terms: 'Rules of use' },
  /** SUGGESTION. Shown in the footer on iOS, where there is no install button. */
  iosHint: 'On iPhone, tap Share then Add to Home Screen to install',
  installButton: 'Install app',
  signIn: { button: 'Sign in', google: 'Continue with Google', create: 'Create an account', signOut: 'Sign out' },
  /** SUGGESTION. "Account", never "login" or "profile". */
  savePrompt: {
    heading: 'Save your progress',
    body: 'Your progress is only on this device. Create a free account to keep it safe and use it on all your devices.',
    action: 'Create an account',
    dismiss: 'Not now',
    accountLine: 'You don’t need an account to learn. Sign in to keep your progress safe and use it on all your devices.',
    accountLink: 'Sign in or create an account',
    toCreate: 'I’m new here, create an account',
    toSignIn: 'I already have an account',
  },
  /** SUGGESTION. B3x allows "we" on the feedback form (section 4.1). */
  feedbackGuest: 'Please sign in to send a message, so we know who to thank or reply to.',
  deleteAccount: {
    open: 'Delete my account',
    heading: 'Delete your account',
    warning: 'This can’t be undone.',
    detail: 'Your account and all your saved progress will be deleted from every device.',
    cancel: 'Cancel',
    busy: 'Deleting, please wait',
    typeToConfirm: 'to confirm',
  },
  /** SUGGESTION. */
  /** Approved by B3x, 1 Jan 2027. The page title in the browser tab stays "Page not found". */
  notFound: { title: '404. This is not the page you’re looking for', body: 'Come on, let’s get you back to the right place.', action: 'Go to home' },
  /** Approved by B3x, 1 Jan 2027. Leave out `saved` where the app saves nothing. */
  crash: { title: 'Oops! Something went wrong', saved: 'Your saved progress is still on this device.', body: 'Come on, let’s try that again.', action: 'Reload the page', tell: 'Tell Becks what happened' },
  /** SUGGESTION. The next best action on a dead end, before the way home (PLAYBOOK 5.4a). */
  next: { lessons: 'Go to the lessons' },
  /** SUGGESTION. Wrong email or password, only where the app has a password reset. */
  wrongPassword: 'Hmm, that’s not the right email or password. Have another go, or choose “I’ve forgotten my password” and we’ll sort it',
  /** SUGGESTION. Any save that failed. Keep what was typed. */
  saveFailed: 'Oops, that didn’t save. It’s not you. Check your connection and have another go',
  /** SUGGESTION. */
  offline: { title: 'You’re offline', body: 'Not to worry. Pages you’ve already opened still work. Reconnect and we’ll carry on from here.', action: 'Try again' },
} as const;

/** One page title format in every app (B3x, 15 Dec): page name, a colon, then the app name. */
export function pageTitle(page: string | undefined, appName: string): string {
  return page ? `${page}: ${appName}` : appName;
}
