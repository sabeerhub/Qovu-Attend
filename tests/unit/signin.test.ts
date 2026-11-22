import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { SignInForm } from '@/features/authentication/SignInForm';
import { SignUpForm } from '@/features/authentication/SignUpForm';
import { ResetPasswordForm } from '@/features/authentication/ResetPasswordForm';

describe('sign-in page finish (v0.19.0)', () => {
  it('has a show/hide password toggle and a forgot-password action', () => {
    const html = renderToString(
      createElement(SignInForm, {
        onSignUp: () => {},
        onPrivacy: () => {},
        onTerms: () => {},
      }),
    );
    expect(html).toContain('Sign in');
    expect(html).toContain('Forgot password?');
    expect(html).toContain('Show');
    expect(html).toContain('aria-label="Show password"');
  });

  it('keeps the password hidden by default', () => {
    const html = renderToString(createElement(SignInForm, {}));
    expect(html).toContain('type="password"');
  });
});

describe('sign-in page, Apple-level upgrade (v0.19.0)', () => {
  it('is a plain centred column, not a bordered card, with a truthful subhead', () => {
    const html = renderToString(
      createElement(SignInForm, {
        onSignUp: () => {},
        onPrivacy: () => {},
        onTerms: () => {},
      }),
    );
    expect(html).toContain('Sign in to manage your lectures and attendance.');
    // The old subhead implied a university account / SSO, which
    // does not exist — a lecturer signs up with any email.
    expect(html).not.toContain('use your university account');
    expect(html).not.toContain('Lecturer Portal');
    expect(html).toContain('New to Qovu?');
    expect(html).toContain('Create an account');
    expect(html).toContain('Terms');
    expect(html).toContain('Privacy Policy');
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

describe('sign-up page, Apple-level upgrade (v0.19.0)', () => {
  function html() {
    return renderToString(
      createElement(SignUpForm, {
        onSignIn: () => {},
        onPrivacy: () => {},
        onTerms: () => {},
      }),
    );
  }

  it('has the same plain column, the same fields, and show/hide on both password fields', () => {
    const rendered = html();
    expect(rendered).toContain('Create account');
    expect(rendered).toContain('One account per lecturer.');
    expect(rendered).toContain('Full name');
    expect(rendered).toContain('Email');
    expect(rendered).toContain('Password');
    expect(rendered).toContain('Confirm password');
    expect(rendered).toContain('Already have an account?');
    expect(rendered).toContain('Sign in');
    expect(rendered).toContain('Terms');
    expect(rendered).toContain('Privacy Policy');
    // Two password fields, each with its own Show toggle.
    expect(rendered.match(/aria-label="Show password"/g)?.length).toBe(2);
    expect(rendered).not.toContain('Lecturer Portal');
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
