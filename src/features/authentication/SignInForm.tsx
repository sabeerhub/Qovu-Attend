import { useState, type FormEvent } from 'react';
import { supabase } from '@/lib/supabase';
import { buildResetRedirectUrl } from '@/lib/passwordReset';
import { ensureLecturerProfile } from './lecturerProfile';
import { AuthLayout } from './AuthLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

/**
 * Lecturer sign-in, wired to Supabase Auth. No fake login.
 * (v0.19.0: show/hide password, and a real "Forgot password?"
 * flow — a reset link by email, then the new-password form.)
 *
 * Presentation (v0.19.0, Apple-level upgrade): no bordered card —
 * a plain centred column, large title, one quiet subhead line,
 * stacked fields, one blue action, quiet links below. The old
 * subhead said "use your university account", which is not true:
 * a lecturer signs up with any email, there is no university
 * account or SSO. The honest line is what the portal does.
 * The optional `note` replaces the subhead when the lecturer
 * arrived here from a protected path (e.g. /dashboard).
 */
export function SignInForm({
  onSignUp,
  onPrivacy,
  onTerms,
  note,
}: {
  onSignUp?: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
  note?: string;
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'signin' | 'forgot'>('signin');
  const [resetSent, setResetSent] = useState(false);
  const [resetError, setResetError] = useState<string | null>(null);
  const [resetLoading, setResetLoading] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    if (!supabase) {
      setError('Supabase is not connected yet.');
      return;
    }
    setLoading(true);
    const { data, error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (signInError) {
      setError(signInError.message);
      return;
    }
    // Best-effort: lecturers who signed up while email confirmation
    // was on have an account but no profile row yet. Creating it
    // here never blocks sign-in — if it fails, the dashboard shows
    // the honest "no profile" state as before.
    if (data.user) {
      void ensureLecturerProfile(supabase, data.user);
    }
  }

  async function onForgotSubmit(event: FormEvent) {
    event.preventDefault();
    setResetError(null);
    if (!supabase) {
      setResetError('Supabase is not connected yet.');
      return;
    }
    setResetLoading(true);
    const { error: resetRequestError } = await supabase.auth.resetPasswordForEmail(
      email.trim(),
      { redirectTo: buildResetRedirectUrl(window.location.origin) },
    );
    setResetLoading(false);
    if (resetRequestError) {
      setResetError(resetRequestError.message);
      return;
    }
    setResetSent(true);
  }

  if (mode === 'forgot') {
    if (resetSent) {
      return (
        <AuthLayout
          title="Check your email"
          description={`We sent a password reset link to ${email.trim()}. Open it, then choose a new password.`}
        >
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => {
              setMode('signin');
              setResetSent(false);
            }}
          >
            Back to sign in
          </Button>
        </AuthLayout>
      );
    }
    return (
      <AuthLayout
        title="Forgot password?"
        description="Enter the email you signed up with and we will send you a reset link."
      >
        <form onSubmit={onForgotSubmit} className="flex flex-col gap-5">
          <label className="flex flex-col gap-2 text-[14px] font-medium text-ink">
            Email
            <Input
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@university.edu"
            />
          </label>
          {resetError ? (
            <p className="text-[14px] text-danger" role="alert">
              {resetError}
            </p>
          ) : null}
          <Button type="submit" disabled={resetLoading} className="w-full">
            {resetLoading ? 'Sending…' : 'Send reset link'}
          </Button>
          <p className="text-center text-[14px] text-muted">
            <button
              type="button"
              className="font-medium text-accent"
              onClick={() => setMode('signin')}
            >
              Back to sign in
            </button>
          </p>
        </form>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Sign in"
      description={note ?? 'Sign in to manage your lectures and attendance.'}
    >
      <form onSubmit={onSubmit} className="flex flex-col gap-5">
        <label className="flex flex-col gap-2 text-[14px] font-medium text-ink">
          Email
          <Input
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@university.edu"
          />
        </label>
        <label className="flex flex-col gap-2 text-[14px] font-medium text-ink">
          <span className="flex items-center justify-between">
            Password
            <button
              type="button"
              className="font-normal text-accent"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </span>
          <Input
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <p className="-mt-2 text-right text-[14px]">
          <button
            type="button"
            className="font-medium text-accent"
            onClick={() => setMode('forgot')}
          >
            Forgot password?
          </button>
        </p>
        {error ? (
          <p className="text-[14px] text-danger" role="alert">
            {error}
          </p>
        ) : null}
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'Signing in…' : 'Sign in'}
        </Button>
        {onSignUp ? (
          <p className="border-t border-line pt-5 text-center text-[14px] text-muted">
            New to Qovu?{' '}
            <button type="button" className="font-medium text-accent" onClick={onSignUp}>
              Create an account
            </button>
          </p>
        ) : null}
        {onPrivacy && onTerms ? (
          <p className="text-center text-[13px] leading-relaxed text-faint">
            By continuing, you agree to the{' '}
            <button type="button" className="font-medium text-accent" onClick={onTerms}>
              Terms
            </button>{' '}
            and{' '}
            <button type="button" className="font-medium text-accent" onClick={onPrivacy}>
              Privacy Policy
            </button>
            .
          </p>
        ) : null}
      </form>
    </AuthLayout>
  );
}
