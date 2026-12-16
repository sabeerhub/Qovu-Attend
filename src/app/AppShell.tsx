import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { getSubmitRoute } from '@/lib/edgeFunctions';
import {
  AUTH_VIEW_PATHS,
  initialAuthView,
  isProtectedPath,
  type AuthView,
} from '@/lib/authRoutes';
import { isPasswordRecoveryHash } from '@/lib/passwordReset';
import { useAuth } from '@/hooks/useAuth';
import { LogoSplash } from '@/components/brand/LogoSplash';
import { NAV_TITLES, type NavKey } from './routes';
import { Overview } from './Overview';
import { MobileNav, Sidebar } from '@/components/layout/Sidebar';
import { SignInForm } from '@/features/authentication/SignInForm';
import { SignUpForm } from '@/features/authentication/SignUpForm';
import { LandingPage } from '@/features/landing/LandingPage';
import { ContactPage } from '@/features/contact/ContactPage';
import { PrivacyPage } from '@/features/legal/PrivacyPage';
import { TermsPage } from '@/features/legal/TermsPage';
import type { PublicPageNav } from '@/components/layout/PublicPageLayout';
import { SubmitAttendance } from '@/features/submission/SubmitAttendance';
import { SubmitEntry } from '@/features/submission/SubmitEntry';
import { DepartmentList } from '@/features/departments/DepartmentList';
import { CourseList } from '@/features/courses/CourseList';
import { LecturePlanScreen } from '@/features/plan/LecturePlanScreen';
import { SemesterScreen } from '@/features/semesters/SemesterScreen';
import { SessionWorkspace } from '@/features/attendance/SessionWorkspace';
import type { CreatedDraftSession } from '@/lib/sessionCreation';
import { HistoryList } from '@/features/history/HistoryList';
import { ReportsPanel } from '@/features/reports/ReportsPanel';
import { AnalyticsScreen } from '@/features/analytics/AnalyticsScreen';
import { ProfileScreen } from '@/features/profile/ProfileScreen';
import { ResetPasswordForm } from '@/features/authentication/ResetPasswordForm';
import { PublicFooter } from '@/components/layout/PublicFooter';
import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { QovuBrand } from '@/components/brand/QovuBrand';
import { EmptyState, LoadingState } from '@/components/ui/empty-state';

/**
 * Slim header for the signed-out auth screens (v0.19.0) — the
 * brand on the left (goes home) and a plain "Back to home" link
 * on the right. The sign-in page used to strand the visitor: no
 * header, no way back. The card below carries the title, so the
 * old centred brand + "Lecturer Portal" heading is gone — it
 * repeated the card's own heading.
 */
function AuthHeader({ onHome }: { onHome: () => void }) {
  return (
    <header className="border-b border-line pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex w-full max-w-[1120px] items-center justify-between px-4 py-3 md:px-6">
        <button type="button" onClick={onHome} aria-label="Back to the home page">
          <QovuBrand markSize={24} textClassName="text-[17px]" />
        </button>
        <button
          type="button"
          className="text-[14px] text-muted hover:text-ink"
          onClick={onHome}
        >
          Back to home
        </button>
      </div>
    </header>
  );
}

export function AppShell() {
  const [current, setCurrent] = useState<NavKey>('overview');
  const auth = useAuth();

  // A draft session just created from My Lecture Plan: the Sessions
  // screen opens it straight into the monitor, so the lecturer
  // reviews the headcount and activates without hunting the list.
  const [pendingSession, setPendingSession] = useState<CreatedDraftSession | null>(null);

  // Lecturer-portal auth view (v0.7.0): the landing page at `/`,
  // sign-in at `/signin`, sign-up at `/signup`. The view is kept in
  // state and mirrored to the URL so the back button works; the
  // public student submission routes above take precedence.
  // A protected path (v0.19.0, e.g. /dashboard) opens the sign-in
  // screen instead of silently showing the landing page.
  const [authView, setAuthView] = useState<AuthView>(() =>
    typeof window !== 'undefined' ? initialAuthView(window.location.pathname) : 'landing',
  );
  const goAuth = useCallback((view: AuthView) => {
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', AUTH_VIEW_PATHS[view]);
    }
    setAuthView(view);
  }, []);
  useEffect(() => {
    function onPopState() {
      setAuthView(initialAuthView(window.location.pathname));
    }
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Logo splash (v0.19.0): it used to cover every full load for
  // 7 seconds, so a signed-out visitor saw only a logo on blank
  // white before the landing page painted. Now it only plays when
  // the app loads with a lecturer already signed in — and only on
  // that first load, never after signing in from the sign-in page.
  // The landing page, sign-in page and student submission paint
  // at once, with no splash in the way.
  const [splashDone, setSplashDone] = useState(false);
  const [splashEligible, setSplashEligible] = useState<boolean | null>(null);

  // Password recovery (v0.19.0): the reset email returns to
  // /signin with `#type=recovery` in the URL hash. The Supabase
  // client turns that into a session, so the lecturer would land
  // on the dashboard — instead the app shows the new-password
  // form. Cleared once the password is set, so a normal sign-in
  // afterwards goes to the dashboard as usual.
  const [isRecovery, setIsRecovery] = useState(
    () => typeof window !== 'undefined' && isPasswordRecoveryHash(window.location.hash),
  );

  useEffect(() => {
    if (auth.status === 'loading' || splashEligible !== null) return;
    setSplashEligible(auth.status === 'signed-in' && !isRecovery);
  }, [auth.status, isRecovery, splashEligible]);

  // Public student submission is rendered without sign-in and
  // before any auth gate. A QR link (`?submit=<sessionId>`) shows
  // the attendance form; `/submit` with no session shows the
  // passcode entry page (v0.5.4). Both ask only for a registration
  // number and expose no other session's data.
  const submitRoute =
    typeof window !== 'undefined'
      ? getSubmitRoute(window.location.pathname, window.location.search)
      : null;
  if (submitRoute?.kind === 'session') {
    return (
      <div className="min-h-screen bg-surface">
        <SubmitAttendance />
      </div>
    );
  }
  if (submitRoute?.kind === 'entry') {
    return (
      <div className="min-h-screen bg-surface">
        <SubmitEntry />
      </div>
    );
  }

  if (auth.status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface">
        <LoadingState label="Loading…" />
      </div>
    );
  }

  if (auth.status === 'not-configured') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-surface px-4">
        <div className="text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-ink">
            <QovuBrand markSize={28} textClassName="text-2xl" />
          </h1>
          <p className="mt-1 text-[13px] text-muted">Lecturer Portal</p>
        </div>
        <EmptyState
          title="Supabase is not configured yet"
          description="Supabase is not connected yet. Sign-in is unavailable until then."
        />
      </div>
    );
  }

  if (auth.status === 'signed-out') {
    // Shared navigation for every public page (v0.8.2): landing,
    // contact, privacy, terms, sign-in and sign-up all move through
    // the same state machine, so the back button works everywhere.
    const publicNav: PublicPageNav = {
      onHome: () => goAuth('landing'),
      onSignIn: () => goAuth('signin'),
      onSignUp: () => goAuth('signup'),
      onContact: () => goAuth('contact'),
      onPrivacy: () => goAuth('privacy'),
      onTerms: () => goAuth('terms'),
    };
    if (authView === 'landing') {
      return (
        <LandingPage
          onSignIn={() => goAuth('signin')}
          onSignUp={() => goAuth('signup')}
          onContact={() => goAuth('contact')}
          onPrivacy={() => goAuth('privacy')}
          onTerms={() => goAuth('terms')}
        />
      );
    }
    if (authView === 'contact') {
      return <ContactPage nav={publicNav} />;
    }
    if (authView === 'privacy') {
      return <PrivacyPage nav={publicNav} />;
    }
    if (authView === 'terms') {
      return <TermsPage nav={publicNav} />;
    }
    // Auth pages (v0.19.0, Apple-level upgrade): the form sits in
    // the upper third, not dead-centred — the way Apple's own
    // sign-in sits — with the same footer as the landing page
    // below it, so the auth pages feel like one product with the
    // public pages instead of a bare card on empty white.
    return (
      <div className="flex min-h-screen flex-col bg-canvas">
        <AuthHeader onHome={() => goAuth('landing')} />
        <main className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col items-center px-4 pb-16 pt-12 md:pt-20">
          {authView === 'signup' ? (
            <SignUpForm onSignIn={() => goAuth('signin')} onPrivacy={() => goAuth('privacy')} onTerms={() => goAuth('terms')} />
          ) : (
            <SignInForm
              onSignUp={() => goAuth('signup')}
              onPrivacy={() => goAuth('privacy')}
              onTerms={() => goAuth('terms')}
              // A protected path asked for the dashboard (v0.19.0):
              // say so plainly as the subhead instead of silently
              // showing the landing page.
              note={
                typeof window !== 'undefined' &&
                isProtectedPath(window.location.pathname)
                  ? 'Sign in to see your dashboard'
                  : undefined
              }
            />
          )}
        </main>
        <PublicFooter
          onContact={publicNav.onContact}
          onPrivacy={publicNav.onPrivacy}
          onTerms={publicNav.onTerms}
          onSignIn={publicNav.onSignIn}
          onSignUp={publicNav.onSignUp}
        />
      </div>
    );
  }

  // Password recovery (v0.19.0): the lecturer arrived from the
  // reset email — show the new-password form, not the dashboard.
  if (auth.status === 'signed-in' && isRecovery) {
    return (
      <div className="flex min-h-screen flex-col bg-canvas">
        <AuthHeader onHome={() => goAuth('landing')} />
        <main className="mx-auto flex w-full max-w-[1120px] flex-1 flex-col items-center px-4 pb-16 pt-12 md:pt-20">
          <ResetPasswordForm
            onDone={() => {
              setIsRecovery(false);
              void supabase?.auth.signOut();
              goAuth('signin');
            }}
          />
        </main>
        <PublicFooter
          onContact={() => goAuth('contact')}
          onPrivacy={() => goAuth('privacy')}
          onTerms={() => goAuth('terms')}
          onSignIn={() => goAuth('signin')}
          onSignUp={() => goAuth('signup')}
        />
      </div>
    );
  }

  return (
    <>
      {auth.status === 'signed-in' && splashEligible && !splashDone ? (
        <LogoSplash onDone={() => setSplashDone(true)} />
      ) : null}
      <div className="flex min-h-screen bg-surface">
      <Sidebar current={current} onNavigate={setCurrent} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-surface px-4 pb-4 pt-[max(1rem,env(safe-area-inset-top))] md:px-6 md:py-5">
          <h1 className="text-2xl font-semibold tracking-tight text-ink">{NAV_TITLES[current]}</h1>
          {/* Icon-only sign-out (v0.13.1): signs out immediately,
              exactly as the old text button did — there is no
              confirmation step anywhere today. */}
          <Button
            variant="ghost"
            aria-label="Sign out"
            title="Sign out"
            className="h-11 w-11 rounded-full p-0"
            onClick={() => {
              void supabase?.auth.signOut();
            }}
          >
            <LogOut size={22} aria-hidden="true" />
          </Button>
        </header>
        <main className="mx-auto w-full max-w-[1120px] px-4 py-6 pb-[calc(6rem+env(safe-area-inset-bottom))] md:px-6 md:py-8 md:pb-8">
          {current === 'overview' ? (
            <Overview
              onOpenSession={(session) => {
                setPendingSession(session);
                setCurrent('sessions');
              }}
              onOpenPlan={() => setCurrent('plan')}
            />
          ) : null}
          {current === 'departments' ? <DepartmentList /> : null}
          {current === 'courses' ? <CourseList /> : null}
          {current === 'plan' ? (
            <LecturePlanScreen
              onOpenSession={(session) => {
                setPendingSession(session);
                setCurrent('sessions');
              }}
            />
          ) : null}
          {current === 'sessions' ? (
            <SessionWorkspace
              initialSession={
                pendingSession
                  ? {
                      session: pendingSession,
                      courseCode: pendingSession.courses?.code ?? null,
                    }
                  : null
              }
              onInitialSessionConsumed={() => setPendingSession(null)}
            />
          ) : null}
          {current === 'history' ? <HistoryList /> : null}
          {current === 'reports' ? <ReportsPanel /> : null}
          {current === 'analytics' ? <AnalyticsScreen /> : null}
          {current === 'semesters' ? <SemesterScreen /> : null}
          {current === 'profile' ? <ProfileScreen /> : null}
        </main>
        {/* Floating pill tab bar on mobile; the pb-24 above keeps it
            from ever covering content. Desktop uses the sidebar. */}
        <MobileNav
          current={current}
          onNavigate={setCurrent}
          onSignOut={() => {
            void supabase?.auth.signOut();
          }}
        />
      </div>
      </div>
    </>
  );
}
