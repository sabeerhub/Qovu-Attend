/**
 * Password reset (v0.19.0) — pure helpers, no I/O.
 *
 * The flow: the sign-in page offers "Forgot password?", Supabase
 * sends a reset link to the lecturer's email, the link returns to
 * `/signin` with `#type=recovery` in the URL hash, and the app
 * shows the new-password form. Nothing here is faked: the email
 * goes through `supabase.auth.resetPasswordForEmail` and the new
 * password through `supabase.auth.updateUser`, both with the
 * recovery session the link establishes.
 */

/** True when the URL hash is a Supabase password-recovery return. */
export function isPasswordRecoveryHash(hash: string): boolean {
  if (!hash) return false;
  const params = new URLSearchParams(hash.startsWith('#') ? hash.slice(1) : hash);
  return params.get('type') === 'recovery';
}

/** Where the reset email points back to: the sign-in page on this site. */
export function buildResetRedirectUrl(origin: string): string {
  const clean = origin.endsWith('/') ? origin.slice(0, -1) : origin;
  return `${clean}/signin`;
}

/** The new password must meet the same bar as sign-up (v0.7.0). */
export function validateNewPassword(password: string, confirmPassword: string): string | null {
  if (password.length < 8) return 'Use at least 8 characters.';
  if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
    return 'Include at least one letter and one number.';
  }
  if (confirmPassword !== password) return 'Passwords do not match.';
  return null;
}
