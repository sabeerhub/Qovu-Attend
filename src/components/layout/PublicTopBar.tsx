import { QovuBrand } from '@/components/brand/QovuBrand';
import { Button } from '@/components/ui/button';

/**
 * Slim sticky top bar for public pages (v0.8.2; real navigation
 * added v0.19.0) — landing, contact, privacy, terms. Qovu mark on
 * the left (goes home), real navigation in the middle (Product /
 * How it works / FAQ / Contact), Sign in on the right. Solid white with
 * a hairline border: no blur, no glass, no shadow.
 *
 * The landing page shows Sign in only here: its one "Create
 * account" button lives in the hero, not repeated in every
 * section. The other public pages keep both buttons (their
 * visitors have no hero button to use). Product / How it works /
 * FAQ are landing-page anchors, so they only appear there.
 */
export function PublicTopBar({
  onHome,
  onSignIn,
  onSignUp,
  onContact,
  onProduct,
  onHowItWorks,
  onFaq,
  showSignUp = true,
}: {
  onHome: () => void;
  onSignIn: () => void;
  onSignUp: () => void;
  onContact: () => void;
  onProduct?: () => void;
  onHowItWorks?: () => void;
  onFaq?: () => void;
  showSignUp?: boolean;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex w-full max-w-[1120px] items-center justify-between gap-4 px-4 py-3 md:px-6">
        <button
          type="button"
          onClick={onHome}
          aria-label="Qovu — back to the home page"
          className="shrink-0"
        >
          <QovuBrand markSize={24} textClassName="text-[17px]" />
        </button>
        <nav
          className="hidden min-[480px]:flex items-center gap-6 text-[14px]"
          aria-label="Product"
        >
          {onProduct ? (
            <button type="button" className="text-muted hover:text-ink" onClick={onProduct}>
              Product
            </button>
          ) : null}
          {onHowItWorks ? (
            <button type="button" className="text-muted hover:text-ink" onClick={onHowItWorks}>
              How it works
            </button>
          ) : null}
          {onFaq ? (
            <button type="button" className="text-muted hover:text-ink" onClick={onFaq}>
              FAQ
            </button>
          ) : null}
          <button type="button" className="text-muted hover:text-ink" onClick={onContact}>
            Contact
          </button>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Button variant="ghost" onClick={onSignIn}>
            Sign in
          </Button>
          {showSignUp ? <Button onClick={onSignUp}>Create account</Button> : null}
        </div>
      </div>
    </header>
  );
}
