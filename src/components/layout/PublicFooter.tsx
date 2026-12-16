import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { QovuBrand } from '@/components/brand/QovuBrand';

type FooterLink = {
  label: string;
  onClick: () => void;
};

function FooterColumn({ title, links }: { title: string; links: FooterLink[] }) {
  if (links.length === 0) return null;

  return (
    <div>
      <h2 className="text-[12px] font-semibold text-ink">{title}</h2>
      <ul className="mt-2 space-y-2">
        {links.map((link) => (
          <li key={link.label}>
            <button
              type="button"
              className="rounded-sm text-left text-[12px] leading-relaxed text-muted hover:text-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
              onClick={link.onClick}
            >
              {link.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Apple style public footer. Quiet grey ground, small text,
 * hairlines, real link columns, and a legal row. No fake
 * company links, no social icons, and no invented claims.
 */
export function PublicFooter({
  onContact,
  onPrivacy,
  onTerms,
  onHowItWorks,
  onFaq,
  onSignIn,
  onSignUp,
}: {
  onContact: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
  onHowItWorks?: () => void;
  onFaq?: () => void;
  onSignIn?: () => void;
  onSignUp?: () => void;
}) {
  const productLinks: FooterLink[] = [
    ...(onHowItWorks ? [{ label: 'How it works', onClick: onHowItWorks }] : []),
    ...(onFaq ? [{ label: 'FAQ', onClick: onFaq }] : []),
  ];
  const accountLinks: FooterLink[] = [
    ...(onSignUp ? [{ label: 'Create account', onClick: onSignUp }] : []),
    ...(onSignIn ? [{ label: 'Sign in', onClick: onSignIn }] : []),
  ];
  const sections = [
    { title: 'Product', links: productLinks },
    { title: 'Account', links: accountLinks },
    { title: 'Support', links: [{ label: 'Contact us', onClick: onContact }] },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', onClick: onPrivacy },
        { label: 'Terms & Conditions', onClick: onTerms },
      ],
    },
  ].filter((section) => section.links.length > 0);
  const [openSection, setOpenSection] = useState<string | null>(null);

  return (
    <footer className="bg-canvas text-muted">
      <div className="mx-auto w-full max-w-[1024px] px-5 pb-6 pt-5 md:px-6">
        <div className="space-y-2 border-b border-line pb-4 text-[12px] leading-relaxed">
          <p>Students do not need a Qovu account or an app to check in.</p>
          <p>
            Attendance checks support the lecturer. They do not replace the lecturer&apos;s
            final decision.
          </p>
        </div>

        <div className="flex items-center gap-2 border-b border-line py-4">
          <QovuBrand markSize={18} textClassName="text-[13px]" />
          <span aria-hidden="true" className="text-[12px] text-faint">
            ›
          </span>
          <span className="text-[12px]">Attendance, verified.</span>
        </div>

        <nav className="md:hidden" aria-label="Footer">
          {sections.map((section) => {
            const open = openSection === section.title;
            const panelId = `footer-${section.title.toLowerCase()}-links`;
            return (
              <div key={section.title} className="border-b border-line">
                <button
                  type="button"
                  className="flex w-full items-center justify-between py-3 text-left text-[12px] font-semibold text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenSection(open ? null : section.title)}
                >
                  {section.title}
                  {open ? (
                    <Minus size={14} aria-hidden="true" className="text-faint" />
                  ) : (
                    <Plus size={14} aria-hidden="true" className="text-faint" />
                  )}
                </button>
                {open ? (
                  <ul id={panelId} className="space-y-1 pb-3">
                    {section.links.map((link) => (
                      <li key={link.label}>
                        <button
                          type="button"
                          className="block w-full rounded-sm py-1.5 text-left text-[12px] leading-relaxed text-muted hover:text-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
                          onClick={link.onClick}
                        >
                          {link.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            );
          })}
        </nav>

        <nav
          className="hidden py-6 md:grid md:grid-cols-4 md:gap-x-6"
          aria-label="Footer"
        >
          {sections.map((section) => (
            <FooterColumn key={section.title} title={section.title} links={section.links} />
          ))}
        </nav>

        <p className="border-b border-line pb-4 pt-4 text-[12px] leading-relaxed md:pt-0">
          More ways to reach Qovu:{' '}
          <button
            type="button"
            className="rounded-sm text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
            onClick={onContact}
          >
            Contact us
          </button>
          .
        </p>

        <div className="flex flex-col gap-3 pt-4 text-[12px] leading-relaxed md:flex-row md:items-center md:justify-between">
          <p>Copyright © 2026 Qovu. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <button
              type="button"
              className="rounded-sm hover:text-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
              onClick={onPrivacy}
            >
              Privacy Policy
            </button>
            <span aria-hidden="true" className="text-faint">
              |
            </span>
            <button
              type="button"
              className="rounded-sm hover:text-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
              onClick={onTerms}
            >
              Terms &amp; Conditions
            </button>
            <span aria-hidden="true" className="text-faint">
              |
            </span>
            <button
              type="button"
              className="rounded-sm hover:text-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
              onClick={onContact}
            >
              Contact
            </button>
          </div>
          <p>English (Nigeria)</p>
        </div>
      </div>
    </footer>
  );
}
