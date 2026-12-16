import { useState, type FormEvent } from 'react';
import { supabase } from '@/lib/supabase';
import { validateNewPassword } from '@/lib/passwordReset';
import { AuthLayout } from './AuthLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

/**
 * Set a new password after a reset link (v0.19.0). Shown instead
 * of the dashboard when the lecturer arrives from the reset email
 * (`#type=recovery` in the URL hash): the link has already established
 * a recovery session, so `updateUser` sets the password for this
 * account. On success the lecturer signs back out and signs in
 * with the new password.
 *
 * Presentation (v0.19.0, Apple-level upgrade): the same plain
 * centred column as sign-in and sign-up. The flow is unchanged.
 */
export function ResetPasswordForm({ onDone }: { onDone: () => void }) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    const validation = validateNewPassword(password, confirmPassword);
    if (validation) {
      setError(validation);
      return;
    }
    if (!supabase) {
      setError('Supabase is not connected yet.');
      return;
    }
    setLoading(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    setDone(true);
  }

  if (done) {
    return (
      <AuthLayout title="Password changed" description="Sign in with your new password.">
        <Button className="h-12 w-full rounded-full md:h-9 md:rounded-lg" onClick={onDone}>
          Back to sign in
        </Button>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Choose a new password"
      description="This link signs you in for this one change only."
    >
      <form onSubmit={onSubmit} className="flex flex-col gap-5">
        <label className="flex flex-col gap-2 text-[14px] font-medium text-ink">
          New password
          <Input
            type="password"
            autoComplete="new-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <label className="flex flex-col gap-2 text-[14px] font-medium text-ink">
          Confirm new password
          <Input
            type="password"
            autoComplete="new-password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </label>
        {error ? (
          <p className="text-[14px] text-danger" role="alert">
            {error}
          </p>
        ) : null}
        <Button type="submit" disabled={loading} className="h-12 w-full rounded-full md:h-9 md:rounded-lg">
          {loading ? 'Saving…' : 'Save new password'}
        </Button>
      </form>
    </AuthLayout>
  );
}
