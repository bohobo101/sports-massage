/**
 * Plain-words errors (PLAYBOOK section 17). Say what went wrong and what to do, then always add the code
 * in brackets so it can be looked up. Never blame the person.
 */
import { STANDARD } from './standard';

const PLAIN: Record<string, string> = {
  'auth/invalid-email': 'Enter an email address in the correct format, like name@example.com',
  'auth/missing-password': 'Enter your password',
  'auth/weak-password': 'Password must be at least 10 characters',
  'auth/invalid-credential': STANDARD.wrongPassword,
  'auth/email-already-in-use': 'An account already exists with this email address. Sign in instead',
  'auth/popup-blocked': 'Your browser blocked the Google window. Allow pop-ups for this page and try again',
  'auth/popup-closed-by-user': 'The Google window was closed before you finished signing in. Try again',
  'auth/unauthorized-domain': 'This web address isn’t on the list of allowed addresses in Firebase',
  'auth/network-request-failed': 'There’s a problem with your internet connection. Try again',
  'auth/requires-recent-login': 'For your security, sign in again, then try once more',
  'permission-denied': 'You don’t have permission to do that',
  unavailable: 'You seem to be offline. Try again when you’re connected',
};

export function explainError(e: unknown): string {
  const code = typeof e === 'object' && e !== null && 'code' in e ? String((e as { code: unknown }).code) : '';
  const text = PLAIN[code] ?? 'Something went wrong. Try again';
  return code ? `${text} (${code})` : text;
}
