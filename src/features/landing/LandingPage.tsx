import {
  Camera,
  Eye,
  EyeOff,
  Fingerprint,
  ImageOff,
  ListChecks,
  MapPin,
  ShieldCheck,
  Smartphone,
  UserX,
} from 'lucide-react';
import { PublicTopBar } from '@/components/layout/PublicTopBar';
import { PublicFooter } from '@/components/layout/PublicFooter';
import { Button } from '@/components/ui/button';
import { LandingFaq } from './LandingFaq';

/**
 * Public landing page (v0.20.0 rebuild, redirected by the
 * owner). He looked at v0.19.0 live and called it AI slop, and
 * then redirected this rebuild himself:
 *
 * - NO product screenshots or mockups on the landing page at
 *   all. The "our products" section is gone, and the hero shows
 *   no dashboard image. The page is type, breathing room and
 *   the product's own words — nothing that looks like a
 *   wireframe.
 * - NO "30 metres" in the hero. It stays in "What Qovu checks",
 *   where it belongs as a factual check.
 * - The hero is SOFT: a gentle canvas background, big confident
 *   type, generous space, calm. Apple-like, not harsh flat
 *   white with flat boxes.
 * - The copy is plain human words. Short sentences. NO
 *   em-dashes anywhere in the UI copy — that is a durable taste
 *   rule for Qovu now, not a one-off fix.
 *
 * Headings are never inside a scroll reveal: a heading caught
 * mid-fade read as washed-out grey while scrolling. This page
 * has no reveal at all now — the words are always fully opaque.
 *
 * Everything claimed here is true of the product (see
 * docs/SECURITY_MODEL.md): the 30 m hall rule, one device per
 * student, the live selfie, the class list, refused tries. No
 * testimonials, no university logos or names, no user counts,
 * no "trusted by", no invented statistics, no pricing — there
 * is no billing, so there is no price to show.
 */
export function LandingPage({
  onSignIn,
  onSignUp,
  onContact,
  onPrivacy,
  onTerms,
}: {
  onSignIn: () => void;
  onSignUp: () => void;
  onContact: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}) {
  const scrollTo = (id: string) => {
    if (typeof window === 'undefined') return;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <PublicTopBar
        onHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onSignIn={onSignIn}
        onSignUp={onSignUp}
        onContact={onContact}
        onHowItWorks={() => scrollTo('how-it-works')}
        onFaq={() => scrollTo('faq')}
        showSignUp={false}
      />

      <main className="flex-1">
        {/* Hero — soft, calm, confident. Type and breathing room, nothing else. */}
        <section className="bg-canvas">
          <div className="mx-auto flex w-full max-w-[1120px] flex-col items-center px-4 pb-20 pt-20 text-center md:px-6 md:pb-28 md:pt-28">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">
              For lecturers
            </p>
            <h1 className="mt-5 max-w-[800px] text-[44px] font-semibold leading-[1.05] tracking-tight text-ink md:text-[76px]">
              Attendance, verified.
            </h1>
            <p className="mt-6 max-w-[620px] text-[17px] leading-relaxed text-muted md:text-[21px]">
              Show a code in the lecture hall. Students mark themselves present. Qovu checks
              they are really in the room.
            </p>
            <p className="mt-4 text-[13px] text-faint">Students never need an account.</p>
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
              <Button onClick={onSignUp}>Create account</Button>
              <Button variant="secondary" onClick={() => scrollTo('how-it-works')}>
                See how it works
              </Button>
            </div>
            <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:gap-10">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface text-ink" aria-hidden="true">
                  <Smartphone size={16} />
                </span>
                <p className="text-[14px] font-medium text-ink">One phone, one student</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface text-ink" aria-hidden="true">
                  <Camera size={16} />
                </span>
                <p className="text-[14px] font-medium text-ink">Live selfie, every time</p>
              </div>
            </div>
          </div>
        </section>

        {/* How it works — four steps, plain words, hairline dividers */}
        <section id="how-it-works" className="scroll-mt-20">
          <div className="mx-auto flex w-full max-w-[1120px] flex-col items-center px-4 py-16 text-center md:px-6 md:py-24">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">
              How it works
            </p>
            <h2 className="mt-3 text-[32px] font-semibold leading-tight tracking-tight text-ink md:text-[48px]">
              Four steps, one lecture.
            </h2>
            <div className="mt-12 flex w-full max-w-[720px] flex-col divide-y divide-line text-left">
              <div className="py-8 first:pt-0">
                <p className="text-[15px] font-semibold text-ink">01</p>
                <h3 className="mt-2 text-[24px] font-semibold leading-tight tracking-tight text-ink">
                  Plan your lectures.
                </h3>
                <p className="mt-3 text-[17px] leading-relaxed text-muted">
                  Add each lecture once. Course, day, time, room. When the lecture starts, one
                  tap turns it into a live session.
                </p>
              </div>
              <div className="py-8">
                <p className="text-[15px] font-semibold text-ink">02</p>
                <h3 className="mt-2 text-[24px] font-semibold leading-tight tracking-tight text-ink">
                  Count, then start.
                </h3>
                <p className="mt-3 text-[17px] leading-relaxed text-muted">
                  Count the students in the room. That number is the check no phone can fake.
                  Then start the session where you are standing. Your phone&apos;s location
                  becomes the anchor.
                </p>
              </div>
              <div className="py-8">
                <p className="text-[15px] font-semibold text-ink">03</p>
                <h3 className="mt-2 text-[24px] font-semibold leading-tight tracking-tight text-ink">
                  Show the code.
                </h3>
                <p className="mt-3 text-[17px] leading-relaxed text-muted">
                  Project the QR code or read out the 6-digit code. Students scan it or type
                  the code, allow location, and take a live selfie. That is the whole setup.
                  No accounts. No app to install. No list to print.
                </p>
              </div>
              <div className="py-8 last:pb-0">
                <p className="text-[15px] font-semibold text-ink">04</p>
                <h3 className="mt-2 text-[24px] font-semibold leading-tight tracking-tight text-ink">
                  Close and check.
                </h3>
                <p className="mt-3 text-[17px] leading-relaxed text-muted">
                  Close the session and compare. The headcount you counted against the
                  students who checked in. Anything that does not match is a number to
                  review. Never automatic fraud. Then export the session or the whole
                  course as a CSV or a PDF, in one click.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What Qovu checks — the rules, and the honest limit */}
        <section className="bg-canvas">
          <div className="mx-auto flex w-full max-w-[1120px] flex-col px-4 py-16 md:px-6 md:py-24">
            <div className="text-center">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">
                The checks
              </p>
              <h2 className="mt-3 text-[32px] font-semibold leading-tight tracking-tight text-ink md:text-[48px]">
                What Qovu checks.
              </h2>
            </div>
            <div className="mt-12 grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-line bg-surface p-6 shadow-card">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-canvas text-ink" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <h3 className="mt-4 text-[17px] font-semibold text-ink">Within 30 metres</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">
                  The student&apos;s phone must be within 30 m of where you activated the
                  session. The distance is checked on the server, not on the phone.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-surface p-6 shadow-card">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-canvas text-ink" aria-hidden="true">
                  <Smartphone size={18} />
                </span>
                <h3 className="mt-4 text-[17px] font-semibold text-ink">One device, one student</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">
                  A phone can mark one registration number present in a lecture. The same
                  phone for a second number is refused. The refused try is logged for you
                  to see.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-surface p-6 shadow-card">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-canvas text-ink" aria-hidden="true">
                  <ListChecks size={18} />
                </span>
                <h3 className="mt-4 text-[17px] font-semibold text-ink">On the class list</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">
                  A number that is not on your class list is refused. Add the list once, by
                  CSV or one by one.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-surface p-6 shadow-card">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-canvas text-ink" aria-hidden="true">
                  <Camera size={18} />
                </span>
                <h3 className="mt-4 text-[17px] font-semibold text-ink">Live selfie</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">
                  Every self-submission needs a live selfie taken on the spot. If the same
                  face is used for two numbers in one lecture, both are flagged for your
                  review. Never refused automatically.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-surface p-6 shadow-card">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-canvas text-ink" aria-hidden="true">
                  <Eye size={18} />
                </span>
                <h3 className="mt-4 text-[17px] font-semibold text-ink">Refused tries, visible</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">
                  Every blocked try is written down with its reason in plain words. Already
                  submitted. Outside the hall. No selfie. A refused try is never counted as
                  attendance.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-surface p-6 shadow-card">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-canvas text-ink" aria-hidden="true">
                  <EyeOff size={18} />
                </span>
                <h3 className="mt-4 text-[17px] font-semibold text-ink">The honest limit</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">
                  These are checks, not guarantees. GPS can be faked. A phone proves the
                  device, not the person. The headcount you count is the check no phone can
                  fake.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Built for Nigerian universities — the 75% rule, counted honestly */}
        <section>
          <div className="mx-auto flex w-full max-w-[1120px] flex-col items-center px-4 py-16 text-center md:px-6 md:py-24">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">
              Built for Nigerian universities
            </p>
            <p className="mt-8 text-[64px] font-semibold leading-none tracking-tight text-ink md:text-[96px]">
              75%
            </p>
            <h2 className="mt-6 text-[32px] font-semibold leading-tight tracking-tight text-ink md:text-[48px]">
              The line for the exam. Counted from lectures actually held.
            </h2>
            <p className="mx-auto mt-5 max-w-[640px] text-[17px] leading-relaxed text-muted">
              The National Universities Commission requires a minimum of 75% attendance
              before a student can sit an exam. Qovu counts it only from lectures actually
              held. A cancelled lecture never counts against a student. Strikes and
              cancellations mean the calendar is not the truth.
            </p>
            <p className="mx-auto mt-4 max-w-[640px] text-[17px] leading-relaxed text-muted">
              When the department publishes the eligible list before exams, Qovu&apos;s
              eligibility view is the list. Ready to print or export. The lecturer and the
              head of department decide. The list never bans anyone on its own.
            </p>
          </div>
        </section>

        {/* Privacy — what Qovu keeps, and what it never keeps */}
        <section className="bg-canvas">
          <div className="mx-auto flex w-full max-w-[1120px] flex-col px-4 py-10 md:px-6 md:py-14">
            <div className="text-center">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">
                Privacy
              </p>
              <h2 className="mt-3 text-[32px] font-semibold leading-tight tracking-tight text-ink md:text-[48px]">
                Your data stays yours.
              </h2>
            </div>
            <div className="mt-10 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-line bg-surface p-6 shadow-card">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-canvas text-ink" aria-hidden="true">
                  <UserX size={18} />
                </span>
                <h3 className="mt-4 text-[15px] font-semibold text-ink">No student accounts</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">
                  Students never register. A registration number is all they type.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-surface p-6 shadow-card">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-canvas text-ink" aria-hidden="true">
                  <ImageOff size={18} />
                </span>
                <h3 className="mt-4 text-[15px] font-semibold text-ink">Photos deleted</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">
                  Selfie photos are deleted when the session is finalized. Only the check
                  result stays.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-surface p-6 shadow-card">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-canvas text-ink" aria-hidden="true">
                  <Fingerprint size={18} />
                </span>
                <h3 className="mt-4 text-[15px] font-semibold text-ink">Device hash only</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">
                  Only a hash of the device is stored. Raw device details never leave the
                  phone.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-surface p-6 shadow-card">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-canvas text-ink" aria-hidden="true">
                  <ShieldCheck size={18} />
                </span>
                <h3 className="mt-4 text-[15px] font-semibold text-ink">Your records are yours</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">
                  A lecturer sees only their own courses and sessions. This is enforced in
                  the database, not just on screen.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ — the questions lecturers actually ask */}
        <section id="faq" className="scroll-mt-20">
          <div className="mx-auto flex w-full max-w-[1120px] flex-col px-4 py-16 md:px-6 md:py-24">
            <div className="text-center">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">
                Questions
              </p>
              <h2 className="mt-3 text-[32px] font-semibold leading-tight tracking-tight text-ink md:text-[48px]">
                Asked by lecturers.
              </h2>
            </div>
            <div className="mt-12">
              <LandingFaq />
            </div>
          </div>
        </section>

        {/* Closing — the final call to action, in a dark panel */}
        <section className="mx-auto flex w-full max-w-[1120px] flex-col px-4 pb-16 md:px-6 md:pb-24">
          <div className="rounded-2xl bg-ink px-6 py-12 text-center md:py-16">
            <h2 className="text-[32px] font-semibold leading-tight tracking-tight text-white md:text-[48px]">
              Ready when your next lecture starts.
            </h2>
            <p className="mx-auto mt-4 max-w-[520px] text-[17px] leading-relaxed text-white/70">
              Set up your first course in minutes. No student accounts. Nothing to install.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Button onClick={onSignUp}>Create account</Button>
              <Button variant="secondary" onClick={() => scrollTo('how-it-works')}>
                See how it works
              </Button>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter
        onContact={onContact}
        onPrivacy={onPrivacy}
        onTerms={onTerms}
        onHowItWorks={() => scrollTo('how-it-works')}
        onFaq={() => scrollTo('faq')}
      />
    </div>
  );
}
