import { useState, type FormEvent } from 'react';
import { supabase } from '@/lib/supabase';
import { validateSignup, type SignupErrors } from '@/lib/signupValidation';
import { ensureLecturerProfile } from './lecturerProfile';
import { AuthLayout } from './AuthLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

/**
 * Lecturer sign-up (v0.7.0), wired to Supabase Auth. Client
 * validation first (plain inline errors), then `signUp` with the
 * full name stored as user metadata, then the lecturer profile row
 * is created for the new user (see lecturerProfile.ts — self-insert
 * only, under the existing RLS policy).
 *
 * Email confirmation is currently OFF in the Supabase project, so
 * sign-up normally returns a session at once and the lecturer lands
 * on the dashboard. If confirmation is ever switched back on, the
 * sign-up returns no session: the form then says to check email,
 * and the profile row is created on the first sign-in instead
 * (SignInForm calls the same helper).
 *
 * Presentation (v0.19.0, Apple-level upgrade): the same plain
 * centred column as sign-in — large title, one quiet subhead,
 * stacked fields, one blue action. Show/hide toggles on both
 * password fields, as on sign-in. The name field has no
 * placeholder now: the old one carried a real person's name as
 * an example, and a labelled field needs none. No new fields,
 * no change to the validation or the flow.
 */
export function SignUpForm({
  onSignIn,
  onPrivacy,
  onTerms,
}: {
  onSignIn?: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<SignupErrors>({});
  const [error, setError] = useState<string | null>(null);
  const [needsConfirmation, setNeedsConfirmation] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setNeedsConfirmation(false);
    const validation = validateSignup({ fullName, email, password, confirmPassword });
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    if (!supabase) {
      setError('Supabase is not connected yet.');
      return;
    }
    setLoading(true);
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { data: { full_name: fullName.trim() } },
    });
    if (signUpError) {
      setLoading(false);
      setError(signUpError.message);
      return;
    }
    if (!data.session || !data.user) {
      // Confirmation required: no session yet. The profile row is
      // created on the first sign-in (SignInForm).
      setLoading(false);
      setNeedsConfirmation(true);
      return;
    }
    const profile = await ensureLecturerProfile(supabase, data.user);
    setLoading(false);
    if (!profile.ok) {
      // Signed in but no profile row: sign back out so the lecturer
      // sees this error instead of a dashboard with no profile.
      await supabase.auth.signOut();
      setError(profile.message);
      return;
    }
    // Signed in with a profile: the auth listener moves the
    // lecturer to the dashboard automatically.
  }

  if (needsConfirmation) {
    return (
      <AuthLayout
        title="Check your email"
        description={`We sent a confirmation link to ${email.trim()}. Open it, then sign in.`}
      >
        {onSignIn ? (
          <Button variant="secondary" className="w-full" onClick={onSignIn}>
            Back to sign in
          </Button>
        ) : null}
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Create account" description="One account per lecturer.">
      <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
        <label className="flex flex-col gap-2 text-[14px] font-medium text-ink">
          Full name
          <Input
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              setErrors((prev) => ({ ...prev, fullName: undefined }));
            }}
          />
          {errors.fullName ? (
            <span className="text-[13px] font-normal text-danger">{errors.fullName}</span>
          ) : null}
        </label>
        <label className="flex flex-col gap-2 text-[14px] font-medium text-ink">
          Email
          <Input
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="you@university.edu"
          />
          {errors.email ? (
            <span className="text-[13px] font-normal text-danger">{errors.email}</span>
          ) : null}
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
            autoComplete="new-password"
            required
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setErrors((prev) => ({ ...prev, password: undefined }));
            }}
          />
          {errors.password ? (
            <span className="text-[13px] font-normal text-danger">{errors.password}</span>
          ) : null}
        </label>
        <label className="flex flex-col gap-2 text-[14px] font-medium text-ink">
          <span className="flex items-center justify-between">
            Confirm password
            <button
              type="button"
              className="font-normal text-accent"
              onClick={() => setShowConfirmPassword((v) => !v)}
              aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
            >
              {showConfirmPassword ? 'Hide' : 'Show'}
            </button>
          </span>
          <Input
            type={showConfirmPassword ? 'text' : 'password'}
            autoComplete="new-password"
            required
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
            }}
          />
          {errors.confirmPassword ? (
            <span className="text-[13px] font-normal text-danger">{errors.confirmPassword}</span>
          ) : null}
        </label>
        {error ? (
          <p className="text-[14px] text-danger" role="alert">
            {error}
          </p>
        ) : null}
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'Creating your account…' : 'Create account'}
        </Button>
        {onSignIn ? (
          <p className="border-t border-line pt-5 text-center text-[14px] text-muted">
            Already have an account?{' '}
            <button type="button" className="font-medium text-accent" onClick={onSignIn}>
              Sign in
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
