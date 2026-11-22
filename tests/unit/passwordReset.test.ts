import { describe, expect, it } from 'vitest';
import {
  buildResetRedirectUrl,
  isPasswordRecoveryHash,
  validateNewPassword,
} from '@/lib/passwordReset';

describe('isPasswordRecoveryHash — the reset email return (v0.19.0)', () => {
  it('is true for a recovery hash in either order', () => {
    expect(isPasswordRecoveryHash('#type=recovery&access_token=abc')).toBe(true);
    expect(isPasswordRecoveryHash('#access_token=abc&type=recovery')).toBe(true);
    expect(isPasswordRecoveryHash('type=recovery')).toBe(true);
  });

  it('is false for anything else', () => {
    expect(isPasswordRecoveryHash('')).toBe(false);
    expect(isPasswordRecoveryHash('#type=signup')).toBe(false);
    expect(isPasswordRecoveryHash('#access_token=abc')).toBe(false);
    expect(isPasswordRecoveryHash('#type=recoveryx')).toBe(false);
  });
});

describe('buildResetRedirectUrl — where the reset email points back', () => {
  it('points at /signin on the same origin', () => {
    expect(buildResetRedirectUrl('https://qovu.vercel.app')).toBe(
      'https://qovu.vercel.app/signin',
    );
  });

  it('tolerates a trailing slash on the origin', () => {
    expect(buildResetRedirectUrl('https://qovu.vercel.app/')).toBe(
      'https://qovu.vercel.app/signin',
    );
  });
});

describe('validateNewPassword — the same bar as sign-up (v0.7.0)', () => {
  it('needs at least 8 characters', () => {
    expect(validateNewPassword('abc123', 'abc123')).toBe('Use at least 8 characters.');
    expect(validateNewPassword('', '')).toBe('Use at least 8 characters.');
  });

  it('needs a letter and a number', () => {
    expect(validateNewPassword('password', 'password')).toBe(
      'Include at least one letter and one number.',
    );
    expect(validateNewPassword('12345678', '12345678')).toBe(
      'Include at least one letter and one number.',
    );
  });

  it('needs both fields to match', () => {
    expect(validateNewPassword('pass1234', 'pass1235')).toBe('Passwords do not match.');
  });

  it('accepts a matching password that meets the bar', () => {
    expect(validateNewPassword('pass1234', 'pass1234')).toBeNull();
  });
});
