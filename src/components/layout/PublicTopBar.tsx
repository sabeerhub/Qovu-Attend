import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { QovuBrand } from '@/components/brand/QovuBrand';
import { Button } from '@/components/ui/button';

/**
 * Slim sticky top bar for public pages. Qovu mark on the left,
 * real navigation in the middle on larger screens, and Create
 * account on the right. On phones the navigation links move
 * behind a clear menu icon so the bar stays calm and usable.
 * Solid white with a hairline border: no blur, no glass, no
 * shadow.
 */
export function PublicTopBar({
  onHome,
  onSignIn,
  onSignUp,
  onContact,
  onHowItWorks,
  onFaq,
}: {
  onHome: () => void;
  onSignIn: () => void;
  onSignUp: () => void;
  onContact: () => void;
  onHowItWorks?: () => void;
  onFaq?: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (action: () => void) => {
    setMenuOpen(false);
    action();
  };

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex h-[68px] w-full max-w-[1120px] items-center justify-between gap-4 px-4 md:h-16 md:px-6">
        <button
          type="button"
          onClick={() => go(onHome)}
          aria-label="Back to the home page"
          className="shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
        >
          <QovuBrand markSize={24} textClassName="text-[17px]" />
        </button>

        <nav
          className="hidden items-center gap-6 text-[14px] min-[480px]:flex"
          aria-label="Product"
        >
          {onHowItWorks ? (
            <button
              type="button"
              className="rounded-md px-1 py-2 text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
              onClick={onHowItWorks}
            >
              How it works
            </button>
          ) : null}
          {onFaq ? (
            <button
              type="button"
              className="rounded-md px-1 py-2 text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
              onClick={onFaq}
            >
              FAQ
            </button>
          ) : null}
          <button
            type="button"
            className="rounded-md px-1 py-2 text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
            onClick={onContact}
          >
            Contact
          </button>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            className="hidden h-10 rounded-full px-5 min-[480px]:inline-flex"
            onClick={onSignUp}
          >
            Create account
          </Button>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 min-[480px]:hidden"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="public-mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="public-mobile-navigation"
          className="border-t border-line bg-surface px-4 py-3 min-[480px]:hidden"
          aria-label="Mobile product"
        >
          <div className="flex flex-col">
            {onHowItWorks ? (
              <button
                type="button"
                className="rounded-lg px-3 py-3 text-left text-[17px] font-medium text-ink hover:bg-canvas"
                onClick={() => go(onHowItWorks)}
              >
                How it works
              </button>
            ) : null}
            {onFaq ? (
              <button
                type="button"
                className="rounded-lg px-3 py-3 text-left text-[17px] font-medium text-ink hover:bg-canvas"
                onClick={() => go(onFaq)}
              >
                FAQ
              </button>
            ) : null}
            <button
              type="button"
              className="rounded-lg px-3 py-3 text-left text-[17px] font-medium text-ink hover:bg-canvas"
              onClick={() => go(onContact)}
            >
              Contact
            </button>
            <button
              type="button"
              className="rounded-lg px-3 py-3 text-left text-[17px] font-medium text-ink hover:bg-canvas"
              onClick={() => go(onSignIn)}
            >
              Sign in
            </button>
            <Button className="mt-2 h-12 w-full rounded-full" onClick={() => go(onSignUp)}>
              Create account
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
