import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { LandingPage } from '@/features/landing/LandingPage';
import { LandingIllustration } from '@/features/landing/LandingIllustration';
import {
  CodeIllustration,
  HallCheckIllustration,
  WeekPlanIllustration,
} from '@/features/landing/SectionIllustrations';
import { LandingFaq } from '@/features/landing/LandingFaq';
import {
  AttendanceListMockup,
  DashboardMockup,
  QrMockup,
} from '@/features/landing/ProductMockups';

function renderLanding(): string {
  return renderToString(
    createElement(LandingPage, {
      onSignIn: () => {},
      onSignUp: () => {},
      onContact: () => {},
      onPrivacy: () => {},
      onTerms: () => {},
    }),
  );
}

describe('landing page rebuild (v0.19.0) — proof, not drawings of the idea', () => {
  it('has exactly one hero heading and each account action once', () => {
    const html = renderLanding();
    expect((html.match(/<h1/g) ?? []).length).toBe(1);
    expect(html).toContain('Attendance, verified.');
    // Two "Create account" (the hero button and the final call
    // to action) and one "Sign in" (the header) — the old page
    // said them three and two times.
    expect((html.match(/Create account/g) ?? []).length).toBe(2);
    expect((html.match(/Sign in/g) ?? []).length).toBe(1);
  });

  it('has real navigation: Product, How it works, FAQ, Contact', () => {
    const html = renderLanding();
    expect(html).toContain('Product');
    expect(html).toContain('How it works');
    expect(html).toContain('FAQ');
    expect(html).toContain('Contact');
    expect(html).toContain('id="product"');
    expect(html).toContain('id="how-it-works"');
    expect(html).toContain('id="faq"');
  });

  it('shows the real product: the dashboard mockup in the hero', () => {
    const html = renderLanding();
    expect(html).toContain('qovu.vercel.app');
    expect(html).toContain('Next lectures');
    expect(html).toContain('CIT 301 — Web Technology');
    expect(html).toContain('CSC 301 — Computer Architecture');
    expect(html).toContain('Start session');
    expect(html).toContain('Recent sessions');
  });

  it('shows the QR screen and the attendance list in the Product section', () => {
    const html = renderLanding();
    expect(html).toContain('See the actual product.');
    expect(html).toContain('Attendance is open');
    expect(html).toContain('482917');
    expect(html).toContain('REG-001');
    expect(html).toContain('Verified');
  });

  it('tells how it works in four numbered steps with full copy', () => {
    const html = renderLanding();
    expect(html).toContain('Four steps, one lecture.');
    expect(html).toContain('Plan your lectures.');
    expect(html).toContain('Count, then start.');
    expect(html).toContain('Show the code.');
    expect(html).toContain('Close and check.');
    expect(html).toContain('75% eligibility');
    expect(html).toContain('Ready when your next lecture starts.');
  });

  it('states what Qovu checks, and the honest limit', () => {
    const html = renderLanding();
    expect(html).toContain('What Qovu checks.');
    expect(html).toContain('Within 30 metres');
    expect(html).toContain('One device, one student');
    expect(html).toContain('On the class list');
    expect(html).toContain('Live selfie');
    expect(html).toContain('Refused tries, visible');
    expect(html).toContain('The headcount you count is the check no phone can fake.');
  });

  it('states the real NUC 75% rule, counted from lectures actually held', () => {
    const html = renderLanding();
    expect(html).toContain('Built for Nigerian universities');
    expect(html).toContain('75%');
    expect(html).toContain('National Universities Commission');
    expect(html).toContain('lectures actually held');
    expect(html).toContain('a cancelled lecture never counts against a student');
    expect(html).toContain('The lecturer and the head of department decide');
  });

  it('has a privacy strip with only true data facts', () => {
    const html = renderLanding();
    expect(html).toContain('Your data stays yours.');
    expect(html).toContain('No student accounts');
    expect(html).toContain('Photos deleted');
    expect(html).toContain('Selfie photos are deleted when the session is finalized');
    expect(html).toContain('Device hash only');
    expect(html).toContain('Raw device details never leave the phone');
    expect(html).toContain('Your records are yours');
  });

  it('answers the lecturers’ questions — and the final call to action', () => {
    const html = renderLanding();
    expect(html).toContain('Asked by lecturers.');
    expect(html).toContain('Do students need an account?');
    expect(html).toContain('What if a student has no front camera?');
    expect(html).toContain('What if the GPS is weak inside the hall?');
    expect(html).toContain('What happens to the selfie photos?');
    expect(html).toContain('Can I use Qovu for more than one course?');
    expect(html).toContain('What happens when a student tries twice');
    expect(html).toContain('Does it work without mobile data?');
    expect(html).toContain('What does the 75% mean?');
    // Answers stay closed until asked — the questions render, the
    // answers do not (see the LandingFaq tests for the open state).
    expect(html).not.toContain('No account, no app to install');
    expect(html).toContain('Ready when your next lecture starts.');
  });

  it('has a real footer with copyright and links', () => {
    const html = renderLanding();
    expect(html).toContain('© 2026 Qovu');
    expect(html).toContain('Contact us');
    expect(html).toContain('Privacy Policy');
    expect(html).toContain('Terms &amp; Conditions');
  });

  it('shows the supporting cartoons and the mockups — and nothing else decorative', () => {
    const html = renderLanding();
    expect(html).toContain('A lecturer showing a QR code and students scanning it');
    expect(html).toContain('A circle showing the thirty metre area around the lecturer');
    expect(html).toContain('A week from Monday to Saturday with one block for each planned lecture');
    expect(html).not.toContain('animate-spin');
    expect(html).not.toContain('gradient');
  });

  it('renders the story content visible by default (scroll reveal never hides it)', () => {
    const html = renderLanding();
    expect(html).toContain('reveal reveal-visible');
    expect(html).toContain('Four steps, one lecture.');
  });

  it('never invents people, real names or made-up counts', () => {
    const html = renderLanding();
    expect(html).not.toContain('1,240');
    expect(html).not.toContain('students use Qovu');
    expect(html).not.toContain('trusted by');
  });
});

describe('landing illustration (v0.8.1)', () => {
  it('is a single inline SVG in ink with one accent-blue square', () => {
    const html = renderToString(createElement(LandingIllustration));
    expect(html).toContain('<svg');
    expect(html).toContain('#111111');
    expect((html.match(/#0071e3/g) ?? []).length).toBe(1);
    expect(html).not.toContain('gradient');
  });
});

describe('scroll-story illustrations (v0.8.2)', () => {
  it.each([
    ['code', CodeIllustration],
    ['hall check', HallCheckIllustration],
    ['week plan', WeekPlanIllustration],
  ] as const)('%s is a single inline SVG with exactly one accent-blue element', (_name, Component) => {
    const html = renderToString(createElement(Component));
    expect(html).toContain('<svg');
    expect(html).toContain('#111111');
    expect((html.match(/#0071e3/g) ?? []).length).toBe(1);
    expect(html).not.toContain('gradient');
  });
});

describe('product mockups (v0.19.0)', () => {
  it('dashboard mockup uses the seeded courses only, no counts', () => {
    const html = renderToString(createElement(DashboardMockup));
    expect(html).toContain('CIT 301 — Web Technology');
    expect(html).toContain('CSC 301 — Computer Architecture');
    expect(html).toContain('CIT 305 — Database Systems');
    expect(html).not.toContain('gradient');
  });

  it('QR mockup shows the code and the passcode', () => {
    const html = renderToString(createElement(QrMockup));
    expect(html).toContain('Attendance is open');
    expect(html).toContain('482917');
    expect(html).toContain('#0071e3');
  });

  it('attendance list mockup uses placeholder registration numbers', () => {
    const html = renderToString(createElement(AttendanceListMockup));
    expect(html).toContain('REG-001');
    expect(html).toContain('Verified');
    expect(html).toContain('Manual');
    expect(html).toContain('Pending');
    expect(html).toContain('Example registration numbers');
  });
});

describe('landing FAQ (v0.19.0 refinement)', () => {
  it('asks eight questions, all from the product’s real behaviour', () => {
    const html = renderToString(createElement(LandingFaq));
    expect(html).toContain('Do students need an account?');
    expect(html).toContain('What if a student has no front camera?');
    expect(html).toContain('What if the GPS is weak inside the hall?');
    expect(html).toContain('What happens to the selfie photos?');
    expect(html).toContain('Can I use Qovu for more than one course?');
    expect(html).toContain('What happens when a student tries twice');
    expect(html).toContain('Does it work without mobile data?');
    expect(html).toContain('What does the 75% mean?');
  });

  it('starts with every answer closed — nothing is claimed until asked', () => {
    const html = renderToString(createElement(LandingFaq));
    expect(html).not.toContain('No account, no app to install');
    expect(html).not.toContain('They are deleted when the session is finalized');
    expect(html).not.toContain('National Universities Commission requires');
  });

  it('opens one answer when asked (defaultOpenIndex), with the honest limits inside', () => {
    const gps = renderToString(createElement(LandingFaq, { defaultOpenIndex: 2 }));
    expect(gps).toContain('waits up to two minutes');
    expect(gps).toContain('indoor GPS can drift 10–20 metres');
    const photos = renderToString(createElement(LandingFaq, { defaultOpenIndex: 3 }));
    expect(photos).toContain('They are deleted when the session is finalized');
    const rule = renderToString(createElement(LandingFaq, { defaultOpenIndex: 7 }));
    expect(rule).toContain('National Universities Commission requires a minimum of 75%');
    expect(rule).toContain('a cancelled lecture never counts against a student');
  });

  it('never invents a price, a testimonial or a count', () => {
    const html = renderToString(createElement(LandingFaq));
    expect(html).not.toContain('₦');
    expect(html).not.toContain('$');
    expect(html).not.toContain('trusted by');
    expect(html).not.toContain('testimonial');
  });
});
