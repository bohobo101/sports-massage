import { describe, expect, it } from 'vitest';
import { MIN_PASSWORD_LENGTH, passwordProblem } from '../lib/password';

describe('password rules', () => {
  it('needs at least 10 characters', () => {
    expect(MIN_PASSWORD_LENGTH).toBe(10);
    expect(passwordProblem('')).toBe('Enter a password');
    expect(passwordProblem('123456789')).toMatch(/at least 10/);
    expect(passwordProblem('1234567890')).toBeNull();
  });
});

import { explainError } from '../lib/errors';
describe('plain errors', () => {
  it('shows plain words with the code', () => {
    expect(explainError({ code: 'auth/invalid-credential' })).toBe('That password is not right. Please check it and try again. (auth/invalid-credential)');
    expect(explainError(new Error('x'))).toBe('Something went wrong. Try again');
  });
});
