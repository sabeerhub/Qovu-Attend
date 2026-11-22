import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Landing FAQ (v0.19.0 refinement) — the questions a lecturer
 * actually asks, answered honestly from the product's real
 * behaviour (see docs/SECURITY_MODEL.md). Apple-quiet, like the
 * FAQ the owner approved for NotX Labs: one question per row,
 * hairline dividers, a plus that turns to a minus. No invented
 * answers: every answer below is true of the product today.
 *
 * Deliberately NOT asked here: "How much does Qovu cost?" —
 * there is no billing and no price, so there is no honest answer
 * to give. When pricing exists, the question belongs here.
 */
export const LANDING_FAQ: Array<{ question: string; answer: string }> = [
  {
    question: 'Do students need an account?',
    answer:
      'No. A student opens the link or scans the code, types their registration number and the 6-digit code, and that is all. No account, no app to install, nothing to print.',
  },
  {
    question: 'What if a student has no front camera?',
    answer:
      'They go to the lecturer, who adds them by hand. That is the only way in without a selfie. Self-submission always needs one. The server refuses a submission that has no photo.',
  },
  {
    question: 'What if the GPS is weak inside the hall?',
    answer:
      'The app waits up to two minutes for a fix good enough to check (100 metres or better) and never accepts a rough guess. If it cannot lock, the student goes to the lecturer for a manual add. Honestly, indoor GPS can drift 10 to 20 metres, so a student at the back of a large hall can occasionally be refused while inside. The headcount you counted is the backstop.',
  },
  {
    question: 'What happens to the selfie photos?',
    answer:
      'They are deleted when the session is finalized. Only the check result stays. Whether the face was flagged for review and what you decided. There is no public access to the photos at any point.',
  },
  {
    question: 'Can I use Qovu for more than one course?',
    answer:
      'Yes. Create as many courses as you teach, in any department. One lecturer can teach across departments and levels, and the analytics view covers all of your courses together.',
  },
  {
    question: 'What happens when a student tries twice, or from outside the hall?',
    answer:
      'The try is refused. It is written down with the reason in plain words in the session\u2019s Refused tries list, for you to see. Already submitted. Outside the hall. No selfie. A refused try is never counted as attendance.',
  },
  {
    question: 'Does it work without mobile data?',
    answer:
      'The phone\u2019s GPS works without mobile data. But the attendance itself still needs internet to send. Campus Wi-Fi or a hotspot. The app waits patiently for a GPS fix rather than guessing from a rough network location.',
  },
  {
    question: 'What does the 75% mean?',
    answer:
      'The National Universities Commission requires a minimum of 75% attendance before a student can sit an exam. Qovu counts it only from lectures actually held. A cancelled lecture never counts against a student. You can change the bar for a course if your department uses a different one.',
  },
];

export function LandingFaq({
  defaultOpenIndex = null,
}: {
  /** Test hook: render one answer open. Visitors start with all closed. */
  defaultOpenIndex?: number | null;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div className="mx-auto flex w-full max-w-[720px] flex-col divide-y divide-line">
      {LANDING_FAQ.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.question} className="py-5 first:pt-0 last:pb-0">
            <button
              type="button"
              aria-expanded={open}
              aria-controls={`landing-faq-answer-${index}`}
              onClick={() => setOpenIndex(open ? null : index)}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="text-[18px] font-semibold text-ink">{item.question}</span>
              <ChevronDown
                size={20}
                aria-hidden="true"
                className={cn(
                  'shrink-0 text-muted transition-transform duration-200',
                  open && 'rotate-180',
                )}
              />
            </button>
            {open ? (
              <p
                id={`landing-faq-answer-${index}`}
                className="mt-2 max-w-[640px] text-[15px] leading-relaxed text-muted"
              >
                {item.answer}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
