import { PublicTopBar } from '@/components/layout/PublicTopBar';
import { PublicFooter } from '@/components/layout/PublicFooter';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/ui/reveal';
import { LandingIllustration } from './LandingIllustration';
import { HallCheckIllustration, WeekPlanIllustration } from './SectionIllustrations';
import { LandingFaq } from './LandingFaq';
import {
  AttendanceListMockup,
  DashboardMockup,
  QrMockup,
} from './ProductMockups';

/**
 * Public landing page (v0.19.0 rebuild). The v0.8.2 page was
 * clean but thin: a hero that was mostly blank white, three
 * sections in the same pattern, and no picture of the actual
 * product anywhere. This rebuild keeps the colour system and the
 * calm Apple tone, and fills the page with substance:
 *
 * - The hero shows the real product (a faithful mockup of the
 *   dashboard) instead of a small drawing floating in white space.
 * - The Product section shows the QR screen and the attendance
 *   list — what the lecturer and the students actually use.
 * - How it works is four numbered steps with full copy, not one
 *   sentence each, plus what Qovu checks and the honest limits.
 * - The header has real navigation (Product / How it works /
 *   FAQ / Contact). "Create account" appears twice (the hero
 *   button and the final call to action) and "Sign in" once (the
 *   header) — no more repetition.
 * - The footer is real: brand, tagline, copyright, links.
 * - A "Built for Nigerian universities" section states the real
 *   NUC 75% exam rule (verified: NUC Benchmark Minimum Academic
 *   Standards and the JIOS paper on the NUC 75% requirement) and
 *   why Qovu counts only lectures actually held. A quiet privacy
 *   strip ("Your data stays yours") states only true data facts.
 * - An FAQ answers the questions lecturers actually ask, from the
 *   product's real behaviour. No testimonials, no university
 *   logos or names, no user counts, no "trusted by", no invented
 *   statistics, no pricing — there is no billing, so there is no
 *   price to show; a pricing question is deliberately left out.
 *
 * Everything claimed here is true of the product (see
 * docs/SECURITY_MODEL.md): the 30 m hall rule, one device per
 * student, the live selfie, the class list, refused tries. The
 * mockups use the seeded example courses only; dates and lecture
 * numbers are illustrative and the registration numbers are
 * placeholders — no real people, no real names, no made-up counts.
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
        onProduct={() => scrollTo('product')}
        onHowItWorks={() => scrollTo('how-it-works')}
        onFaq={() => scrollTo('faq')}
        showSignUp={false}
      />

      <main className="flex-1">
        {/* Hero — the statement, then the product itself */}
        <section className="mx-auto flex w-full max-w-[1120px] flex-col items-center px-4 pb-16 pt-14 text-center md:px-6 md:pb-24 md:pt-20">
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">
            For lecturers
          </p>
          <h1 className="mt-4 max-w-[800px] text-[40px] font-semibold leading-[1.05] tracking-tight text-ink md:text-[72px]">
            Attendance, verified.
          </h1>
          <p className="mt-5 max-w-[640px] text-[17px] leading-relaxed text-muted md:text-[21px]">
            Qovu is attendance you can trust. You show a code in the lecture hall, students
            mark themselves present, and Qovu checks they are really in the room — within
            30 metres of where you are standing, on a device that has not marked anyone else
            present, with a live selfie to match.
          </p>
          <p className="mt-4 text-[13px] text-faint">Students never need an account.</p>
          <div className="mt-8">
            <Button onClick={onSignUp}>Create account</Button>
          </div>
          <div className="mt-14 w-full max-w-[980px] text-left">
            <DashboardMockup />
          </div>
          <div className="mt-10 grid w-full max-w-[980px] grid-cols-1 gap-6 text-left sm:grid-cols-3">
            <div>
              <p className="text-[15px] font-semibold text-ink">30 metres</p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">
                The hall is the boundary. Outside it does not count.
              </p>
            </div>
            <div>
              <p className="text-[15px] font-semibold text-ink">One device</p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">
                One phone marks one student present per lecture.
              </p>
            </div>
            <div>
              <p className="text-[15px] font-semibold text-ink">Live selfie</p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">
                Every self-submission needs a photo taken on the spot.
              </p>
            </div>
          </div>
        </section>

        {/* The product — the actual screens, not drawings of the idea */}
        <section id="product" className="scroll-mt-20 bg-canvas">
          <div className="mx-auto flex w-full max-w-[1120px] flex-col items-center px-4 py-16 text-center md:px-6 md:py-24">
            <Reveal>
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">
                The product
              </p>
              <h2 className="mt-3 text-[32px] font-semibold leading-tight tracking-tight text-ink md:text-[48px]">
                See the actual product.
              </h2>
              <p className="mx-auto mt-4 max-w-[560px] text-[17px] leading-relaxed text-muted">
                No drawings of the idea — this is what you and your students actually use.
                The dashboard puts your next lecture first, the hall sees the code, and the
                list shows every check-in as it happens.
              </p>
              <div className="mt-12 grid w-full grid-cols-1 gap-6 text-left md:grid-cols-2">
                <div>
                  <QrMockup />
                  <p className="mt-3 text-[13px] text-muted">
                    The projector screen — the QR code and the 6-digit code, shown once when
                    the session opens.
                  </p>
                </div>
                <div>
                  <AttendanceListMockup />
                  <p className="mt-3 text-[13px] text-muted">
                    The attendance list — every check-in, with the verification the lecturer
                    sees.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* How it works — four numbered steps with full copy */}
        <section id="how-it-works" className="scroll-mt-20">
          <div className="mx-auto flex w-full max-w-[1120px] flex-col px-4 py-16 md:px-6 md:py-24">
            <Reveal>
              <div className="text-center">
                <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">
                  How it works
                </p>
                <h2 className="mt-3 text-[32px] font-semibold leading-tight tracking-tight text-ink md:text-[48px]">
                  Four steps, one lecture.
                </h2>
              </div>

              <div className="mt-16 flex flex-col gap-16 md:gap-24">
                <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
                  <div>
                    <p className="text-[15px] font-semibold text-ink">01</p>
                    <h3 className="mt-2 text-[24px] font-semibold leading-tight tracking-tight text-ink">
                      Plan your lectures.
                    </h3>
                    <p className="mt-3 text-[17px] leading-relaxed text-muted">
                      Add each lecture once — course, day, time, room — in My Lecture Plan.
                      Monday to Saturday, your own timetable, your own courses. When the
                      lecture starts, one tap turns it into a live session.
                    </p>
                  </div>
                  <WeekPlanIllustration />
                </div>

                <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
                  <div className="md:order-2">
                    <p className="text-[15px] font-semibold text-ink">02</p>
                    <h3 className="mt-2 text-[24px] font-semibold leading-tight tracking-tight text-ink">
                      Count, then start.
                    </h3>
                    <p className="mt-3 text-[17px] leading-relaxed text-muted">
                      Count the students in the room — that number is the check no phone can
                      fake. Then start the session where you are standing: your phone&apos;s
                      location becomes the anchor, and the hall is the boundary.
                    </p>
                  </div>
                  <div className="md:order-1">
                    <HallCheckIllustration />
                  </div>
                </div>

                <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
                  <div>
                    <p className="text-[15px] font-semibold text-ink">03</p>
                    <h3 className="mt-2 text-[24px] font-semibold leading-tight tracking-tight text-ink">
                      Show the code.
                    </h3>
                    <p className="mt-3 text-[17px] leading-relaxed text-muted">
                      Project the QR code or read out the 6-digit code. Students scan it or
                      type the code, allow location, and take a live selfie. That is the
                      whole setup — no accounts, no app to install, no list to print.
                    </p>
                  </div>
                  <LandingIllustration />
                </div>

                <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
                  <div className="md:order-2">
                    <p className="text-[15px] font-semibold text-ink">04</p>
                    <h3 className="mt-2 text-[24px] font-semibold leading-tight tracking-tight text-ink">
                      Close and check.
                    </h3>
                    <p className="mt-3 text-[17px] leading-relaxed text-muted">
                      Close the session and compare: the headcount you counted against the
                      students who checked in. Anything that does not match is a number to
                      review — never automatic fraud.
                    </p>
                  </div>
                  <div className="flex flex-col divide-y divide-line md:order-1">
                    <div className="py-3 first:pt-0">
                      <p className="text-[15px] font-semibold text-ink">Headcount cross-check</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-muted">
                        Verified and manual check-ins against the number you counted.
                      </p>
                    </div>
                    <div className="py-3">
                      <p className="text-[15px] font-semibold text-ink">75% eligibility</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-muted">
                        Counted only from lectures actually held — never from the calendar.
                      </p>
                    </div>
                    <div className="py-3 last:pb-0">
                      <p className="text-[15px] font-semibold text-ink">CSV and PDF exports</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-muted">
                        One click, for a session or a whole course.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* What Qovu checks — the rules, and the honest limits */}
        <section className="bg-canvas">
          <div className="mx-auto flex w-full max-w-[1120px] flex-col px-4 py-16 md:px-6 md:py-24">
            <Reveal>
              <div className="text-center">
                <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">
                  The checks
                </p>
                <h2 className="mt-3 text-[32px] font-semibold leading-tight tracking-tight text-ink md:text-[48px]">
                  What Qovu checks.
                </h2>
              </div>
              <dl className="mx-auto mt-12 flex w-full max-w-[720px] flex-col divide-y divide-line">
                <div className="py-5 first:pt-0">
                  <dt className="text-[17px] font-semibold text-ink">Within 30 metres</dt>
                  <dd className="mt-1 text-[15px] leading-relaxed text-muted">
                    The student&apos;s phone must be within 30 m of where you activated the
                    session. The distance is checked on the server, not on the phone.
                  </dd>
                </div>
                <div className="py-5">
                  <dt className="text-[17px] font-semibold text-ink">One device, one student</dt>
                  <dd className="mt-1 text-[15px] leading-relaxed text-muted">
                    A phone can mark one registration number present in a lecture. The same
                    phone for a second number is refused, and the refused try is logged for
                    you to see.
                  </dd>
                </div>
                <div className="py-5">
                  <dt className="text-[17px] font-semibold text-ink">On the class list</dt>
                  <dd className="mt-1 text-[15px] leading-relaxed text-muted">
                    A number that is not on your class list is refused. Add the list once, by
                    CSV or one by one.
                  </dd>
                </div>
                <div className="py-5">
                  <dt className="text-[17px] font-semibold text-ink">Live selfie</dt>
                  <dd className="mt-1 text-[15px] leading-relaxed text-muted">
                    Every self-submission needs a live selfie taken on the spot. If the same
                    face is used for two numbers in one lecture, both are flagged for your
                    review — never refused automatically.
                  </dd>
                </div>
                <div className="py-5 last:pb-0">
                  <dt className="text-[17px] font-semibold text-ink">Refused tries, visible</dt>
                  <dd className="mt-1 text-[15px] leading-relaxed text-muted">
                    Every blocked try is written down with its reason in plain words —
                    already submitted, outside the hall, no selfie — and shown to you in the
                    session. A refused try is never counted as attendance.
                  </dd>
                </div>
              </dl>
              <p className="mx-auto mt-10 max-w-[720px] text-center text-[13px] leading-relaxed text-muted">
                These are checks, not guarantees. GPS can be faked, and a phone proves the
                device, not the person. The headcount you count is the check no phone can
                fake.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Built for Nigerian universities — the 75% rule, counted honestly */}
        <section>
          <div className="mx-auto flex w-full max-w-[1120px] flex-col items-center px-4 py-16 text-center md:px-6 md:py-24">
            <Reveal>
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
                held — a cancelled lecture never counts against a student — because strikes
                and cancellations mean the calendar is not the truth.
              </p>
              <p className="mx-auto mt-4 max-w-[640px] text-[17px] leading-relaxed text-muted">
                When the department publishes the eligible list before exams, Qovu&apos;s
                eligibility view is the list — ready to print or export. The lecturer and
                the head of department decide; the list never bans anyone on its own. And it
                is built for how lecturers actually teach: many courses, across departments
                and levels, all in one view.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Privacy — what Qovu keeps, and what it never keeps */}
        <section className="bg-canvas">
          <div className="mx-auto flex w-full max-w-[1120px] flex-col px-4 py-16 md:px-6 md:py-24">
            <Reveal>
              <div className="text-center">
                <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">
                  Privacy
                </p>
                <h2 className="mt-3 text-[32px] font-semibold leading-tight tracking-tight text-ink md:text-[48px]">
                  Your data stays yours.
                </h2>
              </div>
              <div className="mt-12 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <p className="text-[15px] font-semibold text-ink">No student accounts</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">
                    Students never register. A registration number is all they type.
                  </p>
                </div>
                <div>
                  <p className="text-[15px] font-semibold text-ink">Photos deleted</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">
                    Selfie photos are deleted when the session is finalized. Only the check
                    result stays.
                  </p>
                </div>
                <div>
                  <p className="text-[15px] font-semibold text-ink">Device hash only</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">
                    Only a hash of the device is stored. Raw device details never leave the
                    phone.
                  </p>
                </div>
                <div>
                  <p className="text-[15px] font-semibold text-ink">Your records are yours</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">
                    A lecturer sees only their own courses and sessions — enforced in the
                    database, not just on screen.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* FAQ — the questions lecturers actually ask */}
        <section id="faq" className="scroll-mt-20">
          <div className="mx-auto flex w-full max-w-[1120px] flex-col px-4 py-16 md:px-6 md:py-24">
            <Reveal>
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
            </Reveal>
          </div>
        </section>

        {/* Closing — the final call to action */}
        <section className="mx-auto flex w-full max-w-[1120px] flex-col items-center px-4 py-16 text-center md:px-6 md:py-24">
          <h2 className="text-[32px] font-semibold leading-tight tracking-tight text-ink md:text-[48px]">
            Ready when your next lecture starts.
          </h2>
          <p className="mt-4 max-w-[520px] text-[17px] leading-relaxed text-muted">
            Set up your first course in minutes. No student accounts. Nothing to install.
          </p>
          <div className="mt-8">
            <Button onClick={onSignUp}>Create account</Button>
          </div>
        </section>
      </main>

      <PublicFooter
        onContact={onContact}
        onPrivacy={onPrivacy}
        onTerms={onTerms}
        onProduct={() => scrollTo('product')}
        onHowItWorks={() => scrollTo('how-it-works')}
        onFaq={() => scrollTo('faq')}
      />
    </div>
  );
}
