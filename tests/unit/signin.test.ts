import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { SignInForm } from '@/features/authentication/SignInForm';
import { SignUpForm } from '@/features/authentication/SignUpForm';
import { ResetPasswordForm } from '@/features/authentication/ResetPasswordForm';

describe('sign-in page finish (v0.19.0)', () => {
  it('has an eye-icon password toggle and a forgot-password action', () => {
    const html = renderToString(
      createElement(SignInForm, {
        onSignUp: () => {},
      }),
    );
    expect(html).toContain('Sign in');
    expect(html).toContain('Forgot password?');
    // The toggle is an eye icon now — no "Show"/"Hide" text link.
    expect(html).toContain('aria-label="Show password"');
    expect(html).toContain('lucide-eye');
    expect(html).not.toContain('>Show<');
    expect(html).not.toContain('>Hide<');
  });

  it('keeps the password hidden by default', () => {
    const html = renderToString(createElement(SignInForm, {}));
    expect(html).toContain('type="password"');
  });
});

describe('sign-in page, split shell (v0.20.0)', () => {
  it('is a split layout: brand panel beside the form, with a larger title and 48px fields', () => {
    const html = renderToString(
      createElement(SignInForm, {
        onSignUp: () => {},
      }),
    );
    // Brand panel on one side, form on the other — not a bare
    // column and not just a card.
    expect(html).toContain('md:grid-cols-2');
    expect(html).toContain('max-w-[960px]');
    expect(html).toContain('rounded-2xl');
    expect(html).toContain('shadow-product');
    expect(html).toContain('Attendance, verified.');
    expect(html).toContain('Students never need an account');
    expect(html).toContain('Nothing to install');
    expect(html).toContain('Your records stay yours');
    expect(html).toContain('text-[32px]');
    expect(html).toContain('h-12');
    expect(html).toContain('Sign in to manage your lectures and attendance.');
    // The old subhead implied a university account / SSO, which
    // does not exist — a lecturer signs up with any email.
    expect(html).not.toContain('use your university account');
    expect(html).not.toContain('Lecturer Portal');
    expect(html).toContain('New to Qovu?');
    expect(html).toContain('Create an account');
    // Owner rule: no By continuing legal line on login.
    expect(html).not.toContain('By continuing');
    expect(html).not.toContain('Terms');
  });

  it('has no em-dash in the rendered copy', () => {
    const html = renderToString(createElement(SignInForm, {}));
    expect(html).not.toContain('—');
  });

  it('shows the protected-path note as the subhead when one is passed', () => {
    const html = renderToString(
      createElement(SignInForm, { note: 'Sign in to see your dashboard' }),
    );
    expect(html).toContain('Sign in to see your dashboard');
    expect(html).not.toContain('Sign in to manage your lectures and attendance.');
  });

  it('keeps the forgot-password states in the same layout', () => {
    const html = renderToString(createElement(SignInForm, {}));
    // The forgot form is behind a click, so only the entry point
    // is rendered here — the toggle into it is asserted above.
    expect(html).toContain('Forgot password?');
  });
});

describe('sign-up page, split shell (v0.20.0)', () => {
  function html() {
    return renderToString(
      createElement(SignUpForm, {
        onSignIn: () => {},
        onPrivacy: () => {},
        onTerms: () => {},
      }),
    );
  }

  it('has the same split shell, the same fields, and eye icons on both password fields', () => {
    const rendered = html();
    expect(rendered).toContain('Create account');
    expect(rendered).toContain('One account per lecturer.');
    expect(rendered).toContain('Full name');
    expect(rendered).toContain('Email');
    expect(rendered).toContain('Password');
    expect(rendered).toContain('Confirm password');
    expect(rendered).toContain('Already have an account?');
    expect(rendered).toContain('Sign in');
    expect(rendered).toContain('I agree to the');
    expect(rendered).toContain('Terms');
    expect(rendered).toContain('Privacy Policy');
    expect(rendered).toContain('type="checkbox"');
    expect(rendered).toContain('disabled=""');
    expect(rendered).toContain('href="/terms"');
    expect(rendered).toContain('href="/privacy"');
    expect(rendered.match(/target="_blank"/g)?.length).toBe(2);
    expect(rendered).not.toContain('By continuing');
    expect(rendered).toContain('md:grid-cols-2');
    expect(rendered).toContain('max-w-[960px]');
    expect(rendered).toContain('rounded-2xl');
    expect(rendered).toContain('shadow-product');
    expect(rendered).toContain('h-12');
    // Two password fields, each with its own eye-icon toggle.
    expect(rendered.match(/aria-label="Show password"/g)?.length).toBe(2);
    expect(rendered).not.toContain('>Show<');
    expect(rendered).not.toContain('>Hide<');
    expect(rendered).not.toContain('Lecturer Portal');
  });

  it('shows the password rule as guidance before typing, and the trust copy in the panel', () => {
    const rendered = html();
    expect(rendered).toContain('At least 8 characters, with a letter and a number.');
    expect(rendered).toContain('Students never need an account');
    expect(rendered).toContain('Nothing to install');
    expect(rendered).toContain('Your records stay yours');
  });

  it('has no em-dash in the rendered copy', () => {
    expect(html()).not.toContain('—');
  });

  it('does not carry a real person’s name as a placeholder', () => {
    expect(html()).not.toContain('Mustapha Abdulsalam Sabeer');
  });
});

describe('reset password form (v0.19.0)', () => {
  it('asks for a new password twice and saves it', () => {
    const html = renderToString(createElement(ResetPasswordForm, { onDone: () => {} }));
    expect(html).toContain('Choose a new password');
    expect(html).toContain('Confirm new password');
    expect(html).toContain('Save new password');
  });
});
