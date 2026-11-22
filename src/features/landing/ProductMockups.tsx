import { StatusBadge } from '@/components/ui/badge';

/**
 * Product mockups (v0.19.0) — the landing page's proof. The
 * review found no picture of the actual product anywhere: the
 * page described the idea but never showed it. These are faithful
 * in-app mockups built from the real screens (Overview, the QR
 * projector view, the session monitor) with the real UI chrome —
 * not screenshots, which do not exist in this environment, and
 * not drawings of the idea.
 *
 * The content uses the seeded example courses only (CIT 301 Web
 * Technology, CIT 305 Database Systems, CSC 301 Computer
 * Architecture). Dates and lecture numbers are illustrative; the
 * registration numbers are plainly placeholders (REG-001…) — no
 * real people, no real names, no made-up counts anywhere.
 */

/** A browser frame around a mockup: dots + the product address. */
function BrowserFrame({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="overflow-hidden rounded-xl border border-line bg-surface text-left shadow-card"
      role="img"
      aria-label={label}
    >
      <div className="flex items-center gap-3 border-b border-line bg-canvas px-4 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </span>
        <span className="truncate rounded-md bg-surface px-3 py-1 text-[12px] text-muted">
          qovu.vercel.app
        </span>
      </div>
      <div className="px-4 py-5 sm:px-6">{children}</div>
    </div>
  );
}

/**
 * The dashboard, as the lecturer sees it (v0.18.0 layout): next
 * lectures first, then recent sessions. No numbers are shown
 * here — the seeded data has courses, not counts.
 */
export function DashboardMockup() {
  return (
    <BrowserFrame label="Illustration of the Qovu dashboard: next lectures first, then recent sessions">
      <h3 className="text-[17px] font-semibold text-ink">Next lectures</h3>
      <ul className="mt-3 flex flex-col divide-y divide-line">
        <li className="flex flex-col gap-3 py-4 first:pt-1 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <p className="text-[15px] font-medium text-ink">
              Today · 10:00–11:00 · CIT 301 — Web Technology
            </p>
            <p className="mt-1 text-[13px] text-muted">Information Technology · Level 300</p>
          </div>
          <span className="shrink-0 rounded-lg bg-accent px-4 py-2 text-center text-[14px] font-medium text-white">
            Start session
          </span>
        </li>
        <li className="flex flex-col gap-3 py-4 last:pb-0 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <p className="text-[15px] font-medium text-ink">
              Tomorrow · 09:00–10:00 · CSC 301 — Computer Architecture
            </p>
            <p className="mt-1 text-[13px] text-muted">Computer Science · Level 300</p>
          </div>
          <span className="shrink-0 rounded-lg bg-accent px-4 py-2 text-center text-[14px] font-medium text-white">
            Start session
          </span>
        </li>
      </ul>

      <h3 className="mb-1 mt-8 text-[15px] font-semibold text-ink">Recent sessions</h3>
      <ul className="flex flex-col divide-y divide-line">
        <li className="flex items-center justify-between gap-4 py-3 first:pt-1 last:pb-0">
          <div className="min-w-0">
            <p className="truncate text-[17px] text-ink">CIT 301 — Web Technology</p>
            <p className="text-[13px] text-muted">Lecture 2 · 20 Nov 2026</p>
          </div>
          <StatusBadge status="finalized" />
        </li>
        <li className="flex items-center justify-between gap-4 py-3 first:pt-1 last:pb-0">
          <div className="min-w-0">
            <p className="truncate text-[17px] text-ink">CIT 305 — Database Systems</p>
            <p className="text-[13px] text-muted">Lecture 1 · 18 Nov 2026</p>
          </div>
          <StatusBadge status="finalized" />
        </li>
      </ul>
    </BrowserFrame>
  );
}

/** A 9×9 QR-style grid for the mockup. The centre cell is accent blue. */
const QR9: number[][] = [
  [1, 1, 1, 0, 1, 1, 0, 1, 1],
  [1, 0, 1, 1, 0, 1, 1, 0, 1],
  [1, 1, 1, 0, 1, 0, 1, 1, 1],
  [0, 1, 0, 1, 1, 0, 1, 0, 0],
  [1, 0, 1, 1, 1, 1, 0, 1, 1],
  [1, 1, 0, 0, 1, 0, 1, 1, 0],
  [0, 1, 1, 1, 0, 1, 0, 1, 1],
  [1, 0, 1, 0, 1, 1, 1, 0, 1],
  [1, 1, 0, 1, 0, 1, 0, 1, 1],
];

function QrMockGrid() {
  return (
    <svg
      viewBox="0 0 108 108"
      role="img"
      aria-label="Illustration of a QR code"
      className="mx-auto h-auto w-[180px] border border-line bg-white p-2 sm:w-[200px]"
    >
      {QR9.map((row, r) =>
        row.map((cell, c) =>
          cell ? (
            <rect
              key={`${r}-${c}`}
              x={c * 12}
              y={r * 12}
              width="10"
              height="10"
              fill={r === 4 && c === 4 ? '#0071e3' : '#111111'}
            />
          ) : null,
        ),
      )}
    </svg>
  );
}

/**
 * The projector screen (from QrDisplay): the QR, the 6-digit
 * code, the expiry. The code shown is the example from the
 * existing illustration — an illustration, not a live code.
 */
export function QrMockup() {
  return (
    <div
      className="flex flex-col items-center rounded-xl border border-line bg-surface px-4 py-8 text-center shadow-card"
      role="img"
      aria-label="Illustration of the projector screen: a QR code and the six-digit code 482917"
    >
      <h3 className="text-[17px] font-semibold text-ink">Attendance is open</h3>
      <div className="mt-5">
        <QrMockGrid />
      </div>
      <p className="mt-5 text-[15px] text-muted">No camera? Use the passcode</p>
      <p className="mt-1 text-[40px] font-semibold leading-none tracking-[0.2em] text-ink">
        482917
      </p>
      <p className="mt-3 text-[13px] text-muted">Expires in 04:59</p>
    </div>
  );
}

/**
 * The attendance list (from the session monitor): one row per
 * registration number, with the verification status the lecturer
 * sees. The numbers are placeholders — the real list shows the
 * course's own registration numbers.
 */
export function AttendanceListMockup() {
  const rows: Array<{ reg: string; status: string }> = [
    { reg: 'REG-001', status: 'verified' },
    { reg: 'REG-002', status: 'verified' },
    { reg: 'REG-003', status: 'manual' },
    { reg: 'REG-004', status: 'pending' },
  ];
  return (
    <div
      className="rounded-xl border border-line bg-surface px-4 py-5 text-left shadow-card sm:px-6"
      role="img"
      aria-label="Illustration of an attendance list with example registration numbers and their verification status"
    >
      <h3 className="text-[17px] font-semibold text-ink">CIT 301 — Web Technology</h3>
      <p className="mt-1 text-[13px] text-muted">Lecture 2 · Active</p>
      <ul className="mt-4 flex flex-col divide-y divide-line">
        {rows.map((row) => (
          <li
            key={row.reg}
            className="flex items-center justify-between gap-4 py-3 first:pt-1 last:pb-0"
          >
            <p className="text-[17px] text-ink">{row.reg}</p>
            <StatusBadge status={row.status} />
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[13px] text-faint">
        Example registration numbers — the real list shows your students.
      </p>
    </div>
  );
}
