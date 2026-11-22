import { QovuBrand } from '@/components/brand/QovuBrand';

/**
 * Real footer for the public pages (v0.19.0). The old footer was
 * three buttons and a tagline; this one carries the brand, the
 * tagline, the copyright line, and the links a visitor actually
 * needs. Product / How it works / FAQ are landing-page anchors, so they
 * are only passed in there.
 */
export function PublicFooter({
  onContact,
  onPrivacy,
  onTerms,
  onProduct,
  onHowItWorks,
  onFaq,
}: {
  onContact: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
  onProduct?: () => void;
  onHowItWorks?: () => void;
  onFaq?: () => void;
}) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-6 px-4 py-10 md:flex-row md:items-start md:justify-between md:px-6">
        <div className="flex flex-col gap-2">
          <QovuBrand markSize={24} textClassName="text-[17px]" />
          <p className="text-[13px] text-muted">Attendance, verified.</p>
          <p className="text-[13px] text-faint">© 2026 Qovu</p>
        </div>
        <nav className="flex flex-col gap-3 text-[14px] sm:flex-row sm:gap-8" aria-label="Footer">
          {onProduct ? (
            <button type="button" className="text-left text-muted hover:text-ink" onClick={onProduct}>
              Product
            </button>
          ) : null}
          {onHowItWorks ? (
            <button type="button" className="text-left text-muted hover:text-ink" onClick={onHowItWorks}>
              How it works
            </button>
          ) : null}
          {onFaq ? (
            <button type="button" className="text-left text-muted hover:text-ink" onClick={onFaq}>
              FAQ
            </button>
          ) : null}
          <button type="button" className="text-left text-muted hover:text-ink" onClick={onContact}>
            Contact us
          </button>
          <button type="button" className="text-left text-muted hover:text-ink" onClick={onPrivacy}>
            Privacy Policy
          </button>
          <button type="button" className="text-left text-muted hover:text-ink" onClick={onTerms}>
            Terms &amp; Conditions
          </button>
        </nav>
      </div>
    </footer>
  );
}
