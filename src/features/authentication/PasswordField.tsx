import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Input } from '@/components/ui/input';

/**
 * Password field shared by sign-in and sign-up (v0.20.0).
 *
 * The old toggle was "Show" as a small blue text link. The
 * toggle is now an eye icon inside the field — the standard
 * affordance — with the same aria-labels ("Show password" /
 * "Hide password") so screen readers hear the same thing. The
 * field is 48px tall with 16px text on every width, so iOS
 * never zooms on focus. The optional hint is the password rule
 * itself ("At least 8 characters, with a letter and a number."),
 * shown before the lecturer types — not only as an error after.
 */
export function PasswordField({
  label,
  value,
  onChange,
  autoComplete,
  error,
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: string;
  error?: string;
  hint?: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <label className="flex flex-col gap-2 text-[14px] font-medium text-ink">
      {label}
      <span className="relative block">
        <Input
          type={show ? 'text' : 'password'}
          autoComplete={autoComplete}
          required
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-12 pr-11 md:h-12 md:text-base"
        />
        <button
          type="button"
          aria-label={show ? 'Hide password' : 'Show password'}
          onClick={() => setShow((v) => !v)}
          className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-muted hover:text-ink"
        >
          {show ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </span>
      {hint ? <span className="text-[13px] font-normal text-muted">{hint}</span> : null}
      {error ? <span className="text-[13px] font-normal text-danger">{error}</span> : null}
    </label>
  );
}
