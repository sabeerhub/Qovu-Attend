# Product Requirements — UniAttend Lecturer Portal

Source: Lecturer Dashboard — Complete Product Specification v1.0
(`docs/LECTURER_DASHBOARD_SPEC.md`). This document restates that spec in
requirements form, updated for the decisions the owner has made since
(the spec file itself is a frozen historical record and is not edited).
It adds nothing beyond the spec and those decisions.

## Product

University Attendance Management System. Module: Lecturer Portal.
Primary users: lecturers and authorized university administrators.
Academic structure: lectures, not weeks — since v0.17.0 weeks are
gone from Qovu entirely (owner correction, 2026-11-22). A semester
is a name + academic session + start date, owned by one lecturer.

## Objective

A centralized interface for managing teaching assignments, departments,
courses, lecture rooms, attendance sessions, student attendance records,
historical reports and attendance exports.

Core principle: every attendance record must belong to a specific lecturer,
department, course, academic session, semester and lecture session.

## Navigation (10 sections)

1. Overview
2. My Departments
3. My Courses
4. My Lecture Plan
5. My Semesters
6. Attendance Sessions
7. Attendance History
8. Reports & Exports
9. Analytics
10. Profile & Settings

Responsive, mobile-first; desktop and tablet optimized.

## Functional requirements

### Overview (rebuilt v0.18.0 — one hierarchy, owner request)

- Next lectures first: the lecturer's own weekly timetable (My
  Lecture Plan), today first then the next few days, each with a
  "Start session" action that creates a Draft and opens it in the
  session workspace. No plan rows: one quiet line pointing to My
  Lecture Plan — never an apology card.
- Summary statistics, quieter: assigned departments, assigned
  courses, attendance sessions, attendance records — 24px numbers
  in a plain row, supporting the top section, not the star.
- Department filter: sits directly above the content it filters
  (stats, recent sessions, courses with no sessions). It does not
  filter Next lectures.
- Recent sessions only, with lecture number, date and status.
  Recent records are not shown here — they live inside the
  session monitor.
- Courses with no sessions this semester, as a quiet list.
- Statistics must be calculated from actual database records, never
  hardcoded values.

### Departments

- A lecturer accesses multiple departments, subject to university
  assignment.
- Each department shows: name, faculty, assigned courses, academic
  session, department-specific attendance history.
- Selecting a department opens its own workspace.
- Department creation and assignment are controlled by the university
  administrator. Lecturers cannot create departments or grant themselves
  assignments.

### Courses

Each course has: title, code, department, faculty, academic level,
semester, credit unit (where applicable), academic session, assigned
lecturer(s).

- Lecturers only see courses assigned to them.
- A course may have more than one assigned lecturer if the institution
  permits it. Access is controlled by the assignment.

### Academic calendar

- A semester is a name + academic session + start date, owned by one
  lecturer (v0.17.0). There is no week count and no end date; the
  start date is display-only information.
- Lecturers create and manage their own semesters under My Semesters;
  the newest is current by default and "Make current" switches it.
- History is organized by academic session, semester and lecture.
- A session has a date + start time; its lecture number (Lecture 1,
  Lecture 2, …) is derived from the course's sessions in date order.

### Attendance sessions

- Multiple sessions per course on one date are allowed (e.g. CIT 301,
  three separate sessions on one day).
- Required fields: department (from authorized assignments), course,
  academic session, semester, attendance title / lecture
  topic, lecture date, lecture room, expected/physically counted student
  total, QR expiration duration, classroom verification settings.
- The system records lecturer, creation timestamp and session status
  automatically.
- Lifecycle: Draft → Active → Closed → Finalized → Archived.
- Starting a session generates a secure, short-lived QR token and shows
  the classroom passcode (Phase 2).
- Finalized records are read-only for ordinary use. Corrections require
  an authorized action and an audit log entry.

### Attendance monitoring (Phase 2)

- During an active session: physical headcount, verified attendance,
  lecturer-authorized manual attendance, pending submissions, rejected
  submissions, suspicious submissions requiring review, and the
  difference between headcount and submissions.
- A headcount discrepancy must NOT automatically be treated as fraud.
- Lecturer can: view submitted registration numbers, review verification
  status, manually add a student with a reason, resolve pending cases,
  correct a mistake with a reason, close and finalize a session.
- Every manual entry and correction records lecturer, timestamp, reason
  and previous/new status.

### Attendance history (Phase 3 — built v0.14.0)

- Permanent core feature. Lecturers can revisit completed sessions at
  any time within their authorized access.
- Filters: department, course code, academic session, semester, lecture
  number, date range, attendance title, session status.
- Historical session detail shows title, department/faculty, course,
  session/semester, lecture, date/time, room, lecturer, headcount, verified,
  manual, pending/rejected, registration numbers and statuses,
  verification details where permitted, and audit history.
- Finalized historical records cannot be silently rewritten.

Built in v0.14.0 with department, course, status and date-range
filters; opening a session shows the session monitor (counts,
records, manual attendance, lifecycle, exports). Semester, lecture
and title filters and an audit-history view are not built yet.

### Reports and exports (Phase 3 — built v0.14.0)

- PDF: clean printable A4 report — university name/logo, faculty and
  department, course code/title, session/semester, lecture, title, date and
  room, lecturer name, headcount, attendance summary, registration
  numbers, status, signature area, generation date. Professional print
  layout, page numbers, repeated table headers on multi-page reports.
- CSV / Excel-compatible: registration number, student name (if available
  and authorized), department, course code, academic session, semester,
  week, attendance title, lecture date, attendance status, verification
  method, submission timestamp, manual attendance reason if applicable.
  Consistent date formats, properly escaped values.
- Export scopes: one session; all sessions for a course; a selected
  week; an entire semester for a course; a selected department's
  authorized records.
- Exports respect lecturer permissions and never expose another
  lecturer's records without authorization.

Built in v0.14.0 for two scopes — one session, and all sessions for a
course — as a printable A4 report (browser print, no PDF library) and
a formula-safe CSV with a UTF-8 BOM. Week, semester and department
scopes are not built yet. The report header has no university name or
logo: none is configured in Qovu, and nothing is invented — a
university name/logo setting is still an open question for the owner.

## Non-functional requirements

- No student account required for the MVP.
- Free-tier infrastructure only, within published quotas.
- Accessible buttons, forms and status indicators; clear empty, loading,
  error and success states.

## Acceptance criteria (pilot readiness)

1. Lecturer can access multiple assigned departments.
2. Each department displays only its authorized courses.
3. A semester supports 15 weeks.
4. Multiple sessions per course per week are possible.
5. Every session has a unique identifier and attendance title.
6. Student attendance cannot be duplicated within the same session.
7. Lecturer can monitor attendance while a session is active.
8. Manual attendance and corrections are auditable.
9. Finalized sessions remain available in history.
10. History filters by department, course, semester, week and date.
11. Lecturer can generate a printable PDF report.
12. Lecturer can export authorized records to CSV.
13. Department and lecturer access restrictions are enforced by the
    backend.
14. Portal works on mobile and desktop.
