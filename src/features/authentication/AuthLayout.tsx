/**
 * Shared shell for the auth pages (v0.19.0, Apple-level upgrade).
 *
 * Checked against the real Apple sign-in first (appleid.apple.com
 * and icloud.com, fetched 22 Nov): a centred narrow column, a
 * large title, one quiet subhead line, stacked fields, one blue
 * action, quiet links below — and NO bordered card around the
 * form. The page is the form. The old auth pages were a small
 * card floating in empty white; this is the considered
 * composition that replaces it. Presentation only — no auth
 * logic lives here.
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
    <div className="w-full max-w-[380px]">
      <h1 className="text-center text-[28px] font-semibold leading-tight tracking-tight text-ink">
        {title}
      </h1>
      {description ? (
        <p className="mt-2 text-center text-[17px] leading-relaxed text-muted">{description}</p>
      ) : null}
      <div className="mt-8">{children}</div>
    </div>
  );
}
