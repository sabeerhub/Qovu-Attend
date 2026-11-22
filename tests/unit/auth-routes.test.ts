import { describe, expect, it } from 'vitest';
import { AUTH_VIEW_PATHS, getAuthView, initialAuthView, isProtectedPath } from '@/lib/authRoutes';

describe('getAuthView — lecturer-portal auth routing (v0.7.0)', () => {
  it('shows the landing page at / and on unknown paths', () => {
    expect(getAuthView('/')).toBe('landing');
    expect(getAuthView('/anything-else')).toBe('landing');
  });

  it('routes /signin and /signup to their screens', () => {
    expect(getAuthView('/signin')).toBe('signin');
    expect(getAuthView('/signup')).toBe('signup');
  });

  it('routes the public pages — contact, privacy, terms', () => {
    expect(getAuthView('/contact')).toBe('contact');
    expect(getAuthView('/privacy')).toBe('privacy');
    expect(getAuthView('/terms')).toBe('terms');
  });

  it('maps every view to its path', () => {
    expect(AUTH_VIEW_PATHS).toEqual({
      landing: '/',
      signin: '/signin',
      signup: '/signup',
      contact: '/contact',
      privacy: '/privacy',
      terms: '/terms',
    });
  });
});

describe('isProtectedPath — protected entry paths (v0.19.0)', () => {
  it('treats /dashboard as protected (with or without a trailing slash)', () => {
    expect(isProtectedPath('/dashboard')).toBe(true);
    expect(isProtectedPath('/dashboard/')).toBe(true);
  });

  it('treats the public paths as not protected', () => {
    expect(isProtectedPath('/')).toBe(false);
    expect(isProtectedPath('/signin')).toBe(false);
    expect(isProtectedPath('/signup')).toBe(false);
    expect(isProtectedPath('/contact')).toBe(false);
    expect(isProtectedPath('/privacy')).toBe(false);
    expect(isProtectedPath('/terms')).toBe(false);
    expect(isProtectedPath('/submit')).toBe(false);
  });

  it('treats a typo’d unknown path as not protected — it still shows the landing page', () => {
    expect(isProtectedPath('/anything-else')).toBe(false);
  });
});

describe('initialAuthView — what a signed-out visitor opens with (v0.19.0)', () => {
  it('opens the sign-in screen on a protected path', () => {
    expect(initialAuthView('/dashboard')).toBe('signin');
  });

  it('follows getAuthView everywhere else', () => {
    expect(initialAuthView('/')).toBe('landing');
    expect(initialAuthView('/signin')).toBe('signin');
    expect(initialAuthView('/signup')).toBe('signup');
    expect(initialAuthView('/contact')).toBe('contact');
    expect(initialAuthView('/anything-else')).toBe('landing');
  });
});
