import { QovuBrand } from '@/components/brand/QovuBrand';

/**
 * Real footer for the public pages (v0.20.0). The v0.19.0 footer
 * was one brand block and a single row of links — minimal to the
 * point of empty. This one has real structure: the brand, a
 * Learn column and a Company column, and a bottom row with the
 * copyright. How it works / FAQ are landing-page anchors, so
 * that column only renders where they exist.
 */
export function PublicFooter({
  onContact,
  onPrivacy,
  onTerms,
  onHowItWorks,
  onFaq,
}: {
  onContact: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
  onHowItWorks?: () => void;
  onFaq?: () => void;
}) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-10 px-4 py-12 md:flex-row md:items-start md:justify-between md:px-6">
        <div className="flex flex-col gap-2 md:max-w-[280px]">
          <QovuBrand markSize={24} textClassName="text-[17px]" />
          <p className="text-[14px] leading-relaxed text-muted">
            Attendance, verified. Show a code in the lecture hall. Qovu checks the students
            who mark themselves present are really in the room.
          </p>
        </div>
        <nav className="flex flex-col gap-8 sm:flex-row sm:gap-16" aria-label="Footer">
          {onHowItWorks || onFaq ? (
            <div className="flex flex-col gap-3">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink">
                Learn
              </p>
              {onHowItWorks ? (
                <button type="button" className="text-left text-[14px] text-muted hover:text-ink" onClick={onHowItWorks}>
                  How it works
                </button>
              ) : null}
              {onFaq ? (
                <button type="button" className="text-left text-[14px] text-muted hover:text-ink" onClick={onFaq}>
                  FAQ
                </button>
              ) : null}
            </div>
          ) : null}
          <div className="flex flex-col gap-3">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink">
              Company
            </p>
            <button type="button" className="text-left text-[14px] text-muted hover:text-ink" onClick={onContact}>
              Contact us
            </button>
            <button type="button" className="text-left text-[14px] text-muted hover:text-ink" onClick={onPrivacy}>
              Privacy Policy
            </button>
            <button type="button" className="text-left text-[14px] text-muted hover:text-ink" onClick={onTerms}>
              Terms &amp; Conditions
            </button>
          </div>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-1 px-4 py-5 text-[13px] text-faint sm:flex-row sm:items-center sm:justify-between md:px-6">
          <p>© 2026 Qovu</p>
          <p>Attendance, verified.</p>
        </div>
      </div>
    </footer>
  );
}
