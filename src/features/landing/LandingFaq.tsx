import { useState } from 'react';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Landing FAQ. Apple Support style: quiet hairlines, one
 * question per row, plus turning to close, and answers with
 * enough detail to trust the product without turning into a
 * manual. Every answer is true of Qovu today.
 */
export const LANDING_FAQ: Array<{
  category: string;
  question: string;
  answer: string;
  details: string[];
}> = [
  {
    category: 'Getting started',
    question: 'Do students need an account?',
    answer:
      'No. A student scans the QR code or opens the link, types their registration number, enters the 6-digit code, and takes a live selfie. There is no student account and no app to install.',
    details: [
      'If the course has a class list, the registration number must be on it.',
      'The lecturer is the only person who creates an account.',
    ],
  },
  {
    category: 'In the hall',
    question: 'What if a student has no front camera?',
    answer:
      'The student goes to the lecturer, who adds them by hand. Self-submission always needs a live selfie, so there is no quiet way around the camera check.',
    details: [
      'A manual add is made by the lecturer, not by the student.',
      'Manual attendance counts as present.',
    ],
  },
  {
    category: 'In the hall',
    question: 'What if the GPS is weak inside the hall?',
    answer:
      'Qovu waits up to two minutes for a location fix that is accurate enough to check. It does not accept a rough network guess. If the phone cannot lock, the student goes to the lecturer for a manual add.',
    details: [
      'The student must be within 30 metres of where the lecturer activated the session.',
      'Indoor GPS can drift, so the headcount remains an important backstop.',
    ],
  },
  {
    category: 'Privacy',
    question: 'What happens to the selfie photos?',
    answer:
      'Selfie photos are kept in private storage during the session and deleted when the session is finalized. They are not public, and students do not create a photo profile.',
    details: [
      'Only the check result stays after finalizing.',
      'If the same face is used for two numbers, both records are flagged for lecturer review.',
    ],
  },
  {
    category: 'Courses',
    question: 'Can I use Qovu for more than one course?',
    answer:
      'Yes. Create each course you teach, add its class list, and plan its lectures. Qovu keeps each course separate while still letting you see attendance across your courses.',
    details: [
      'Courses can sit in different departments and levels.',
      'Eligibility and exports are kept per course.',
    ],
  },
  {
    category: 'Checks',
    question: 'What happens when a student tries twice, or from outside the hall?',
    answer:
      'The try is refused and written down with the reason in plain words. You can review refused tries inside the session instead of guessing what happened.',
    details: [
      'Reasons include already submitted, outside the hall, and no selfie.',
      'A refused try is never counted as attendance.',
    ],
  },
  {
    category: 'Connection',
    question: 'Does it work without mobile data?',
    answer:
      'GPS can work without mobile data, but the attendance record still needs internet to reach Qovu. Campus Wi-Fi, mobile data, or a hotspot can carry the submission.',
    details: [
      'Qovu waits for a real GPS fix instead of using a rough location.',
      'If there is no connection, the lecturer can add the student by hand.',
    ],
  },
  {
    category: 'Eligibility',
    question: 'What does the 75% mean?',
    answer:
      'The National Universities Commission requires a minimum of 75% attendance before a student can sit an exam. Qovu counts only lectures that were actually held, so a cancelled lecture does not punish the student.',
    details: [
      'Manual attendance counts as present.',
      'You can change the percentage for a course if your department uses a different bar.',
    ],
  },
];

export function LandingFaq({
  defaultOpenIndex = 0,
}: {
  /** Test hook: choose the first open answer. Visitors start with the first open. */
  defaultOpenIndex?: number | null;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div className="w-full border-t border-line">
      {LANDING_FAQ.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.question} className="border-b border-line">
            <button
              type="button"
              aria-expanded={open}
              aria-controls={`landing-faq-answer-${index}`}
              onClick={() => setOpenIndex(open ? null : index)}
              className="group flex w-full items-start justify-between gap-5 py-4 text-left md:gap-6 md:py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
            >
              <span>
                <span className="hidden text-[12px] font-medium uppercase tracking-[0.08em] text-faint md:block">
                  {item.category}
                </span>
                <span className="block text-[17px] font-medium leading-snug tracking-tight text-ink md:mt-2 md:text-[21px] md:font-semibold">
                  {item.question}
                </span>
              </span>
              <span className="mt-0.5 grid h-7 w-7 shrink-0 md:mt-1 md:h-8 md:w-8 place-items-center rounded-full bg-canvas text-muted transition-colors group-hover:text-ink">
                <Plus
                  size={17}
                  aria-hidden="true"
                  className={cn('transition-transform duration-200', open && 'rotate-45')}
                />
              </span>
            </button>
            {open ? (
              <div id={`landing-faq-answer-${index}`} className="max-w-[680px] pb-5 pr-8 md:pb-7 md:pr-10">
                <p className="text-[15px] leading-relaxed text-ink/70 md:text-[16px]">{item.answer}</p>
                <ul className="mt-2.5 space-y-1 md:mt-4 md:space-y-2">
                  {item.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex gap-2.5 text-[13px] leading-relaxed text-muted md:gap-3 md:text-[14px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
