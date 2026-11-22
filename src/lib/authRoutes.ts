/**
 * Lecturer-portal auth routing (v0.7.0) + public pages (v0.8.2).
 *
 * Signed-out visitors see the public landing page at `/`; the
 * sign-in and sign-up screens live at `/signin` and `/signup`; the
 * public Contact, Privacy Policy and Terms pages live at
 * `/contact`, `/privacy` and `/terms`. This is a tiny path-based
 * router, not a framework: AppShell keeps the current view in state
 * and `pushState`s the matching path so the URL stays shareable
 * and the back button works. The public student submission routes
 * (`/submit`, `?submit=...`) are decided earlier by
 * `getSubmitRoute` and never reach this router.
 */

export type AuthView = 'landing' | 'signin' | 'signup' | 'contact' | 'privacy' | 'terms';

export const AUTH_VIEW_PATHS: Record<AuthView, string> = {
  landing: '/',
  signin: '/signin',
  signup: '/signup',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',
};

/**
 * Paths that belong to the signed-in lecturer portal but are
 * reachable by URL (v0.19.0). The app has no other URL-routed
 * protected pages — the dashboard and the rest of the portal are
 * state-based, so a signed-out visitor only ever lands on one of
 * these by typing or bookmarking it. A typo'd unknown path is NOT
 * protected: it still shows the landing page, as before.
 */
export const PROTECTED_PATHS: readonly string[] = ['/dashboard'];

/** True when a signed-out visitor on this path should be asked to sign in. */
export function isProtectedPath(pathname: string): boolean {
  const clean = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  return (PROTECTED_PATHS as readonly string[]).includes(clean);
}

/**
 * Which auth view a path opens with (v0.19.0). A protected path
 * opens the sign-in screen instead of silently showing the
 * landing page; everything else follows getAuthView.
 */
export function initialAuthView(pathname: string): AuthView {
  if (isProtectedPath(pathname)) return 'signin';
  return getAuthView(pathname);
}

/** Which auth view a path is. Anything unknown is the landing page. */
export function getAuthView(pathname: string): AuthView {
  if (pathname === '/signup') return 'signup';
  if (pathname === '/signin') return 'signin';
  if (pathname === '/contact') return 'contact';
  if (pathname === '/privacy') return 'privacy';
  if (pathname === '/terms') return 'terms';
  return 'landing';
}
