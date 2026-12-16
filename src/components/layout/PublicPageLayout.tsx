import type { ReactNode } from 'react';
import { PublicTopBar } from '@/components/layout/PublicTopBar';
import { PublicFooter } from '@/components/layout/PublicFooter';

export interface PublicPageNav {
  onHome: () => void;
  onSignIn: () => void;
  onSignUp: () => void;
  onContact: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

/**
 * Shared shell for the public pages (v0.8.2) — contact, privacy,
 * terms. Same slim sticky top bar as the landing page, one narrow
 * centred column of content, and the same minimal footer with
 * links to the three public pages.
 */
export function PublicPageLayout({
  title,
  intro,
  nav,
  children,
}: {
  title: string;
  intro?: string;
  nav: PublicPageNav;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <PublicTopBar
        onHome={nav.onHome}
        onSignIn={nav.onSignIn}
        onSignUp={nav.onSignUp}
        onContact={nav.onContact}
      />

      <main className="mx-auto w-full max-w-[680px] flex-1 px-4 py-12 md:px-6 md:py-16">
        <h1 className="text-[32px] font-semibold leading-tight tracking-tight text-ink">{title}</h1>
        {intro ? <p className="mt-3 text-[17px] leading-relaxed text-muted">{intro}</p> : null}
        <div className="mt-8">{children}</div>
      </main>

      <PublicFooter
        onContact={nav.onContact}
        onPrivacy={nav.onPrivacy}
        onTerms={nav.onTerms}
        onSignIn={nav.onSignIn}
        onSignUp={nav.onSignUp}
      />
    </div>
  );
}
