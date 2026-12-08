/** Password rules (PLAYBOOK section 13). */
export const MIN_PASSWORD_LENGTH = 10;

/** Returns an error message in GOV.UK style, or null when the password is acceptable. */
export function passwordProblem(pw: string): string | null {
  const t = pw.trim();
  if (!t) return 'Enter a password';
  if (t.length < MIN_PASSWORD_LENGTH) return `Password must be at least ${MIN_PASSWORD_LENGTH} characters`;
  return null;
}

export const WRONG_PASSWORD = 'That password is not right. Please check it and try again.';
export const CHECKING = 'Checking password, please wait';
