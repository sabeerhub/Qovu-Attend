import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { LandingPage } from '@/features/landing/LandingPage';
import { LandingFaq } from '@/features/landing/LandingFaq';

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

// renderToString inserts <!-- --> between JSX text expressions,
// so a line built from parts never matches literally — strip
// the comments before asserting.
function clean(html: string): string {
  return html.replace(/<!-- -->/g, '');
}

describe('landing page rebuild (v0.20.0, owner redirect) — soft hero, no mockups, plain words', () => {
  it('keeps the headline, one account action each, and a secondary how-it-works action', () => {
    const html = clean(renderLanding());
    expect((html.match(/<h1/g) ?? []).length).toBe(1);
    expect(html).toContain('Attendance, verified.');
    // Four "Create account" actions: desktop header, hero,
    // final dark panel, and footer. Sign in is in the footer
    // and the closed mobile menu.
    expect((html.match(/Create account/g) ?? []).length).toBe(4);
    expect((html.match(/Sign in/g) ?? []).length).toBe(1);
    expect(html).toContain('aria-label="Open navigation"');
    expect(html).toContain('See how it works');
  });

  it('hero is soft: a gentle canvas background, big type, no mockup, no 30 metres', () => {
    const html = clean(renderLanding());
    expect(html).toContain('bg-canvas');
    expect(html).toContain('lg:text-[88px]');
    expect(html).toContain('min-h-[calc(100svh-68px)]');
    expect(html).toContain('with no account and no app');
    // The hero video is light and lazy: poster first, no video
    // download in the first HTML, and no heavy original file.
    expect(html).toContain('qovu-hero-poster');
    expect(html).toContain('preload="none"');
    expect(html).not.toContain('qovu-hero-ribbons.webm');
    expect(html).not.toContain('qovu-hero-ribbons.mp4');
    // No dashboard image, no frame, no staging URL anywhere.
    expect(html).not.toContain('qovu.vercel.app');
    expect(html).not.toContain('Next lectures');
    expect(html).not.toContain('Recent sessions');
    expect(html).not.toContain('Start session');
    expect(html).not.toContain('shadow-product');
    expect(html).not.toContain('Illustration of');
    expect(html).not.toContain('482917');
    expect(html).not.toContain('REG-');
    // "30 metres" belongs in the checks section only — it
    // appears exactly once on the whole page, there.
    expect((html.match(/Within 30 metres/g) ?? []).length).toBe(1);
    expect(html).not.toContain('Within 30 metres of you');
    // The hero proof pills are gone. Qovu is for lecturers.
    expect(html).toContain('For lecturers');
    expect(html).not.toContain('One phone, one student');
    expect(html).not.toContain('Live selfie, every time');
  });

  it('has no product section and no Product link in the top navigation', () => {
    const html = clean(renderLanding());
    expect(html).not.toContain('id="product"');
    expect(html).not.toContain('See the actual product.');
    // Product appears in the mobile and desktop footer only,
    // not as a top nav link.
    expect((html.match(/>Product</g) ?? []).length).toBe(2);
    expect(html).toContain('How it works');
    expect(html).toContain('FAQ');
    expect(html).toContain('Contact');
    expect(html).toContain('id="how-it-works"');
    expect(html).toContain('id="faq"');
  });

  it('tells how it works in four numbered steps, plain words, no visuals', () => {
    const html = clean(renderLanding());
    expect(html).toContain('Four steps, one lecture.');
    expect(html).toContain('Plan your lectures.');
    expect(html).toContain('Count, then start.');
    expect(html).toContain('Show the code.');
    expect(html).toContain('Close and check.');
    expect(html).toContain('Add each lecture once. Course, day, time, room.');
    expect(html).toContain('That number is the check no phone can fake.');
    expect(html).toContain('No accounts. No app to install. No list to print.');
  });

  it('states what Qovu checks as icon cards, including the honest limit', () => {
    const html = clean(renderLanding());
    expect(html).toContain('What Qovu checks.');
    expect(html).toContain('Within 30 metres');
    expect(html).toContain('One device, one student');
    expect(html).toContain('On the class list');
    expect(html).toContain('Live selfie');
    expect(html).toContain('Refused tries, visible');
    expect(html).toContain('The honest limit');
    expect(html).toContain('Already submitted. Outside the hall. No selfie.');
    expect(html).toContain('The headcount you count is the check no phone can fake.');
  });

  it('states the real NUC 75% rule, counted from lectures actually held', () => {
    const html = clean(renderLanding());
    expect(html).toContain('Built for Nigerian universities');
    expect(html).toContain('75%');
    expect(html).toContain('National Universities Commission');
    expect(html).toContain('lectures actually held');
    expect(html).toContain('A cancelled lecture never counts against a student');
    expect(html).toContain('The lecturer and the head of department decide');
    // No eligibility view any more — the number stands on its own.
    expect(html).not.toContain('Below the bar');
    expect(html).not.toContain('100.0%');
  });

  it('has a tighter privacy section with four true data facts', () => {
    const html = clean(renderLanding());
    expect(html).toContain('Your data stays yours.');
    expect(html).toContain('No student accounts');
    expect(html).toContain('Photos deleted');
    expect(html).toContain('Selfie photos are deleted when the session is finalized');
    expect(html).toContain('Device hash only');
    expect(html).toContain('Raw device details never leave the phone');
    expect(html).toContain('Your records are yours');
  });

  it('answers the lecturers’ questions in Apple style — and the final call to action is a dark panel', () => {
    const html = clean(renderLanding());
    expect(html).toContain('Questions, answered.');
    expect(html).toContain('Do students need an account?');
    expect(html).toContain('What if a student has no front camera?');
    expect(html).toContain('What if the GPS is weak inside the hall?');
    expect(html).toContain('What happens to the selfie photos?');
    expect(html).toContain('Can I use Qovu for more than one course?');
    expect(html).toContain('What happens when a student tries twice');
    expect(html).toContain('Does it work without mobile data?');
    expect(html).toContain('What does the 75% mean?');
    // Plus affordance on every question, Apple Support style.
    expect(html).toContain('lucide-plus');
    // The first answer starts open with useful detail.
    expect(html).toContain('There is no student account and no app to install.');
    expect(html).toContain('The lecturer is the only person who creates an account.');
    expect(html).toContain('Ready when your next lecture starts.');
    // Dark panel, not a smaller repeat of the hero on white.
    expect(html).toContain('bg-ink');
  });

  it('has an Apple style footer with real columns and a legal row', () => {
    const html = clean(renderLanding());
    expect(html).toContain('Copyright © 2026 Qovu. All rights reserved.');
    expect(html).toContain('Product');
    expect(html).toContain('Account');
    expect(html).toContain('Support');
    expect(html).toContain('Legal');
    expect(html).toContain('Contact us');
    expect(html).toContain('Privacy Policy');
    expect(html).toContain('Terms &amp; Conditions');
    expect(html).toContain('English (Nigeria)');
    expect(html).toContain('Students do not need a Qovu account or an app to check in.');
  });

  it('has no scroll reveal anywhere — headings can never render grey', () => {
    const html = clean(renderLanding());
    expect(html).not.toContain('reveal');
  });

  it('has no em-dash anywhere in the rendered copy', () => {
    const html = clean(renderLanding());
    expect(html).not.toContain('—');
    expect(html).not.toContain('---');
  });

  it('never invents people, real names or made-up counts', () => {
    const html = clean(renderLanding());
    expect(html).not.toContain('1,240');
    expect(html).not.toContain('students use Qovu');
    expect(html).not.toContain('trusted by');
  });
});

describe('landing FAQ (Apple style, fuller answers, plain words)', () => {
  it('asks eight questions, all from the product’s real behaviour', () => {
    const html = clean(renderToString(createElement(LandingFaq)));
    expect(html).toContain('Do students need an account?');
    expect(html).toContain('What if a student has no front camera?');
    expect(html).toContain('What if the GPS is weak inside the hall?');
    expect(html).toContain('What happens to the selfie photos?');
    expect(html).toContain('Can I use Qovu for more than one course?');
    expect(html).toContain('What happens when a student tries twice');
    expect(html).toContain('Does it work without mobile data?');
    expect(html).toContain('What does the 75% mean?');
  });

  it('has a plus affordance on every question, with categories', () => {
    const html = clean(renderToString(createElement(LandingFaq)));
    expect(html).toContain('lucide-plus');
    expect((html.match(/lucide-plus/g) ?? []).length).toBe(8);
    expect(html).toContain('Getting started');
    expect(html).toContain('Privacy');
    expect(html).toContain('Eligibility');
    expect(html).toContain('text-[17px]');
  });

  it('starts with the first answer open and the rest closed', () => {
    const html = clean(renderToString(createElement(LandingFaq)));
    expect(html).toContain('There is no student account and no app to install.');
    expect(html).not.toContain('deleted when the session is finalized');
    expect(html).not.toContain('National Universities Commission requires');
  });

  it('opens one answer when asked (defaultOpenIndex), with the honest limits inside', () => {
    const gps = clean(renderToString(createElement(LandingFaq, { defaultOpenIndex: 2 })));
    expect(gps).toContain('waits up to two minutes');
    expect(gps).toContain('within 30 metres of where the lecturer activated the session');
    const photos = clean(renderToString(createElement(LandingFaq, { defaultOpenIndex: 3 })));
    expect(photos).toContain('deleted when the session is finalized');
    const rule = clean(renderToString(createElement(LandingFaq, { defaultOpenIndex: 7 })));
    expect(rule).toContain('National Universities Commission requires a minimum of 75%');
    expect(rule).toContain('a cancelled lecture does not punish the student');
  });

  it('has no em-dash in any answer', () => {
    for (const index of [0, 1, 2, 3, 4, 5, 6, 7]) {
      const html = clean(renderToString(createElement(LandingFaq, { defaultOpenIndex: index })));
      expect(html).not.toContain('—');
    }
  });

  it('never invents a price, a testimonial or a count', () => {
    const html = clean(renderToString(createElement(LandingFaq)));
    expect(html).not.toContain('₦');
    expect(html).not.toContain('$');
    expect(html).not.toContain('trusted by');
    expect(html).not.toContain('testimonial');
  });
});
