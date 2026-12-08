import { explainError as kitExplain } from '../lib/errors';

/** App-only error codes on top of the kit list (lib/errors.ts). Same pattern: plain words, code in brackets. */
const APP: Record<string, string> = {
  'app/not-configured': 'Sign-in is not set up yet. Please try again later',
  'app/needs-email': 'Enter your email address',
  'auth/invalid-action-code': 'This sign-in link has expired or has already been used. Ask for a new one',
  'auth/too-many-requests': 'Too many tries in a short time. Wait a few minutes, then try again',
  'auth/user-disabled': 'This account has been turned off. Use the feedback form or contact link to ask why',
};

export function explainError(e: unknown): string {
  const code = typeof e === 'object' && e !== null && 'code' in e ? String((e as { code: unknown }).code) : '';
  return APP[code] ? `${APP[code]} (${code})` : kitExplain(e);
}

export const appError = (code: string): Error & { code: string } => Object.assign(new Error(code), { code });
