import { ShieldCheck, Smartphone, UserX } from 'lucide-react';
import { QovuBrand } from '@/components/brand/QovuBrand';

/**
 * Shared shell for the auth pages (v0.20.0) — a split layout,
 * not just a card.
 *
 * The owner was clear: sign-up must be REAL standard premium.
 * The v0.19.0 plain column was called AI slop, and a bare card
 * on its own would not have fixed it either. So the auth pages
 * are a split: a calm brand panel on one side — the product's
 * own line and the three things a lecturer actually needs to
 * hear before signing up — and the form on the other, in a
 * white card with generous padding. One shell for sign-in,
 * sign-up, forgot password and reset, so they feel like one
 * product. On a phone the brand panel is hidden. Login and
 * sign-up stay clean: title, fields, one action. No footer.
 * Presentation only — no auth logic lives here.
 */
export function AuthLayout({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="w-full max-w-[420px] md:grid md:max-w-[960px] md:grid-cols-2 md:overflow-hidden md:rounded-2xl md:border md:border-line md:bg-surface md:shadow-product">
      {/* Brand panel — the product, and why it is safe to trust */}
      <div className="hidden bg-canvas px-10 py-12 md:flex md:flex-col md:gap-8">
        <QovuBrand markSize={28} textClassName="text-[20px]" />
        <div>
          <h2 className="text-[28px] font-semibold leading-tight tracking-tight text-ink">
            Attendance, verified.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            Show a code in the lecture hall. Qovu checks the students who mark themselves
            present are really in the room.
          </p>
        </div>
        <ul className="flex flex-col gap-4">
          <li className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface text-ink" aria-hidden="true">
              <UserX size={17} />
            </span>
            <p className="text-[15px] font-medium text-ink">Students never need an account</p>
          </li>
          <li className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface text-ink" aria-hidden="true">
              <Smartphone size={17} />
            </span>
            <p className="text-[15px] font-medium text-ink">Nothing to install</p>
          </li>
          <li className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface text-ink" aria-hidden="true">
              <ShieldCheck size={17} />
            </span>
            <p className="text-[15px] font-medium text-ink">Your records stay yours</p>
          </li>
        </ul>
      </div>

      {/* Form — the card the owner asked for, with room to breathe */}
      <div className="px-0 py-0 md:px-10 md:py-12">
        <h1 className="text-center text-[28px] font-medium leading-tight tracking-tight text-ink md:text-[32px] md:font-semibold">
          {title}
        </h1>
        {description ? (
          <p className="mt-2 text-center text-[15px] leading-relaxed text-muted md:text-[17px]">{description}</p>
        ) : null}
        <div className="mt-7 md:mt-8">{children}</div>
      </div>
    </div>
  );
}
