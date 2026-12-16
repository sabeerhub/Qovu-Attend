# Changelog — UniAttend

## v0.20.3 — 2026-12-16 — Clean mobile login and sign-up

- Login and sign-up no longer show a footer. Landing and public pages keep the footer.
- Mobile login and sign-up are clean and focused. The desktop brand panel is hidden on phones, titles are medium weight, and the main button is a full width pill.
- Login no longer shows a By continuing legal line.
- Sign-up now requires a tick to accept the Terms and Privacy Policy. Create account stays silent until ticked. Terms and Privacy open in a new tab so typed details stay.

## v0.20.2 — 2026-12-16 — Phone hero animation, lecturer meta and no black closing panel

- Hero video now forces muted inline playback in code and no longer skips animation on Save Data or 2G, after the owner reported it was not animating on his phone.
- Search and share meta now say Qovu is for lecturers, with canonical and Open Graph tags.
- The black Ready when your next lecture starts closing panel was removed on the owner instruction.

## v0.20.1 — 2026-12-16 — Centered ribbon hero, Apple footer and quieter FAQ (owner approved)

- Hero uses the owner supplied blue ribbon video, centered copy, one primary Create account action and a quiet How it works link. The optimized WebM is 281 KB, MP4 fallback 324 KB and poster 24 KB. Poster shows first, video loads after idle, pauses offscreen, and does not load on Save Data, 2G or reduced motion.
- Mobile public nav has a menu icon. Desktop nav action is Create account.
- Public footer follows the Apple pattern with real links only, desktop columns and mobile accordion rows.
- FAQ answers carry two short true details each. Mobile FAQ is smaller, tighter and medium weight, with categories hidden to reduce noise.
- Landing tests pass and the production build is green. Owner phone check remains the final verdict after deployment.

## v0.20.0 — 2026-11-22 — Landing rebuilt soft with no mockups + sign-up split layout (owner redirect)

- **The owner redirected this version himself, twice.** First he looked at v0.19.0 live and called it AI slop, "specially our products and hero then after hero section and signup is not like apple standard". Then he redirected the rebuild: remove the products section entirely, remove "30 metres" from the hero, make the hero SOFT and GOAT-level, and rewrite the copy because it reads like AI slop, especially the em-dashes. The v0.20.0 mockup work (real QR, dense seeded content, frames with depth) was thrown away mid-build on his instruction — it is not in this version.
- **Landing page: no product images at all.** The products section is deleted, the hero shows no dashboard image, How it works is text only, and the 75% section stands on its own number. The page is type, breathing room and the product's own words — nothing that looks like a wireframe. The Product nav link is gone too (How it works / FAQ / Contact remain); the footer column is now "Learn" and only renders where its links exist.
- **Hero: soft.** A gentle canvas background instead of harsh flat white, bigger type (76px on desktop), more air above and below, two proof points with icons (one phone one student, live selfie every time). No "30 metres" anywhere in the hero — it stays in "What Qovu checks", where it belongs as a factual check.
- **Copy: plain human words, short sentences, no em-dashes.** Every landing, auth and public-page sentence was rewritten — the hero subhead, all four steps, all six check cards, the 75% copy, the privacy cards, all eight FAQ answers, the footer tagline, the contact/privacy/terms pages. No em-dash renders anywhere on the landing or auth pages; the tests assert it. Durable rule, now in docs/DESIGN_SYSTEM.md: no em-dashes anywhere in Qovu UI copy.
- **Sign-up: a real premium page, not just a card.** A split layout: a calm brand panel on one side (the product's own line, "Attendance, verified.", and three trust points with icons — students never need an account, nothing to install, your records stay yours) and the form on the other, in a white card with generous padding. Larger heading (32px), 48px inputs with a clear focus ring (new: the shared Input now carries the design system's 2px accent ring), eye-icon password toggles, the password rule shown as guidance before typing. Sign-in, forgot password and reset share the same shell, so they feel like one product. On a phone the panel stacks above the form, compact. Fields, validation and auth logic are unchanged.
- **FAQ fade fixed for good.** The page has no scroll reveal at all any more — headings can never render washed-out grey while scrolling. The FAQ keeps its chevron affordances and larger question type.
- **Footer with real structure.** Brand column with the full tagline, a Learn column (How it works, FAQ), a Company column (Contact us, Privacy Policy, Terms & Conditions), and a bottom row with the copyright.
- **Deleted:** `src/features/landing/ProductMockups.tsx`, `src/features/landing/LandingIllustration.tsx`, `src/features/landing/SectionIllustrations.tsx`, `src/lib/landingShowcase.ts`, `tests/unit/landingShowcase.test.ts` — the drawings and the mockup work are gone from the tree (the parent removes them from the repo separately; snapshot pushes never delete). New: `src/features/authentication/PasswordField.tsx` (shared eye-icon field). `shadow-product` (soft monochrome frame shadow) stays in the design system for the auth shell only.
- **Tests:** 520 passing (was 523), 47 files. The 9 deleted showcase tests account for the drop; new coverage asserts the soft hero, no mockups, no 30 m in the hero, no em-dash in any rendered landing/auth copy, the split auth shell, and the focus ring. Updated: `tests/unit/landing.test.ts` (rewritten), `tests/unit/signin.test.ts` (split shell).
- **Not verified live.** No live DB and no screenshots in this environment — verified by unit tests + build + preview smoke only. The soft hero and the split sign-up page have not been seen rendered; the owner is the real test on his phone and PC. The password-reset email flow is still unproven live.

## v0.19.0 — 2026-11-22 — Landing page rebuilt with real product proof + sign-in finished (owner request)

- **The live review (22 Nov, desktop): the landing page was clean but thin — not AI slop, not Apple-level.** No gradients, no emoji, no card soup, disciplined colours — but a hero that was ~60% blank white, three sections in the same pattern, and no picture of the actual product anywhere. The sign-in page was bare and stranded (no way back home, no forgot password). A signed-out visitor opening /dashboard got the landing page with no message at all. This version fixes all three, without touching the colour system.
- **Real product proof — the biggest gap.** The hero now shows the actual product: a faithful mockup of the dashboard (Next lectures first, recent sessions — the v0.18.0 layout) in a browser frame. The Product section shows the QR projector screen (QR + 6-digit code 482917) and the attendance list (registration number + verification status). Mockups are built from the real screens with real UI chrome — not screenshots (none exist in this environment). Content uses the seeded example courses only (CIT 301 Web Technology, CIT 305 Database Systems, CSC 301 Computer Architecture); dates and lecture numbers are illustrative and the registration numbers are plainly placeholders (REG-001…) — no real people, no real names, no made-up counts anywhere. New: `src/features/landing/ProductMockups.tsx`.
- **Fuller sections.** Hero: eyebrow, the same strong headline, a fuller subhead, and a three-point proof strip (30 metres / one device / live selfie) under the mockup. Product: eyebrow + "See the actual product." + a sentence that says what the screens are. How it works: four numbered steps with full copy (plan, count then start, show the code, close and check) instead of one sentence each. A new "What Qovu checks" section states the five checks in plain words (30 m, one device, class list, live selfie, refused tries visible) and the honest limit: "These are checks, not guarantees… The headcount you count is the check no phone can fake." Every claim is true of the product (docs/SECURITY_MODEL.md).
- **Real nav + real footer.** The header now has Product / How it works / Contact (anchor links to the page sections). "Create account" appears once (the hero button) and "Sign in" once (the header) — the old page said them three and two times. The footer is real: brand, tagline, "© 2026 Qovu", and the links (Product, How it works, Contact, Privacy, Terms). New shared `src/components/layout/PublicFooter.tsx`, used by the landing page and the public pages (contact/privacy/terms).
- **Faster first paint.** The logo splash used to cover every full load for 7 seconds, so a signed-out visitor saw only a logo on blank white before the hero appeared. The splash now only plays for a lecturer who loads the app already signed in — and only on that first load, never after signing in from the sign-in page. The landing page, sign-in page and student submission paint at once. The 7-second splash itself is unchanged (still skippable, still skipped for reduced motion). Moved from `src/App.tsx` into `src/app/AppShell.tsx`.
- **Sign-in page finished.** A slim header with the brand and a "Back to home" link (the visitor was stranded before — the old centred brand + "Lecturer Portal" heading is gone, it repeated the card's own heading). Show/hide password toggle. A real "Forgot password?" flow: a reset link by email (`supabase.auth.resetPasswordForEmail`, back to /signin), and the new-password form when the link returns (`#type=recovery` → `supabase.auth.updateUser`, same 8-char + letter + number bar as sign-up), after which the lecturer signs back in with the new password. New: `src/features/authentication/ResetPasswordForm.tsx`, `src/lib/passwordReset.ts` (pure helpers). Note for the owner: the reset email points back to qovu.vercel.app/signin — that origin must stay allowlisted in Supabase Auth → URL Configuration (it is the site URL, so it should already be allowed).
- **/dashboard no longer fails silently.** A signed-out visitor opening /dashboard (or any protected path) now sees the sign-in screen with a plain line — "Sign in to see your dashboard" — instead of the landing page with no message. Pure helpers in `src/lib/authRoutes.ts` (`isProtectedPath`, `initialAuthView`); a typo'd unknown path still shows the landing page, as before. The app has no other URL-routed protected pages (the portal is state-based), so /dashboard is the only protected path.
- **No new dependency, no migration, no binary assets.** The hand-built inline-SVG illustrations stay (WeekPlan, HallCheck, the lecturer scene); the projector-code illustration is retained and tested but not rendered on the new page. No new "UniAttend" strings.
- **Tests:** 523 passing (was 488), 47 files. New: `tests/unit/passwordReset.test.ts` (11 tests), `tests/unit/signin.test.ts` (3 tests, +5 for the auth upgrade). Updated: `tests/unit/landing.test.ts` (rewritten for the new page), `tests/unit/auth-routes.test.ts` (protected paths + initial view).
- **Not verified live.** No live DB and no screenshots in this environment — verified by unit tests + build + preview smoke only. The new landing page has not been seen rendered; the owner is the real test on his phone and PC. The password-reset email flow has not been exercised against the live project (it needs the reset link from a real inbox).
- **Refinement — login and sign-up upgraded to the same Apple standard (owner request, same version, not shipped).** The sign-in and sign-up pages were checked against the real Apple sign-in first (appleid.apple.com and icloud.com, fetched 22 Nov): a centred narrow column, a large title, one quiet subhead line, stacked fields, one blue action, quiet links below — and no bordered card around the form; the page is the form. Applied: a shared `src/features/authentication/AuthLayout.tsx` (plain column, max 380px, 28px title, 17px subhead) replaces the small card that floated in empty white on both pages and on the reset-password form (flow unchanged); the auth pages now sit in the upper third with the same footer as the landing page, so they feel like one product with the public pages; sign-up gets show/hide toggles on both password fields, as on sign-in. One copy fix, to the truth: the sign-in subhead said "use your university account", which is not true — a lecturer signs up with any email, there is no university account or SSO — it now says "Sign in to manage your lectures and attendance."; the sign-up name field no longer carries a real person's name as a placeholder. No new fields, no change to the validation, the open-registration behaviour, or the reset flow. The /dashboard note ("Sign in to see your dashboard") is now the sign-in subhead when a protected path asked for it, instead of a separate line above the form.
- **Refinement — Apple-level premium, global standard (owner request, same version, not shipped).** The rebuilt page was checked against the real apple.com (fetched 22 Nov): slim sticky nav, one idea per screen, the product as the hero image, few words that earn their place, details delayed until after the story, a fat footer. Applied: the hero dashboard mockup is wider (880 → 980px) so the product, not white space, fills the first screen; a "Built for Nigerian universities" section with a large 75% numeral states the real NUC rule — the National Universities Commission requires a minimum of 75% attendance before a student can sit an exam (verified against the NUC Benchmark Minimum Academic Standards and the JIOS paper on the NUC 75% requirement) — and why Qovu counts only lectures actually held; a quiet privacy strip ("Your data stays yours": no student accounts, selfie photos deleted at Finalize, device hash only, your records are yours — every line true per docs/SECURITY_MODEL.md); an FAQ (8 questions, one per row with hairline dividers and a plus that turns to a minus, answers closed until asked) covering student accounts, no front camera, weak indoor GPS, selfie photos, multiple courses, refused tries, mobile data, and the 75% rule — every answer true of the product, including the honest limits; a final call-to-action section with a second "Create account" button (the header nav now reads Product / How it works / FAQ / Contact). New: `src/features/landing/LandingFaq.tsx`. **No faking, deliberately left out:** no testimonials, no university logos or names, no user counts, no "trusted by", no invented statistics, no pricing — there is no billing and no price, so the pricing question is not asked at all.

## v0.18.0 — 2026-11-22 — Overview dashboard rebuilt: one hierarchy (owner request)

- **The owner called the dashboard "scattered" and "ugly" — this is the fix.** The old Overview was five same-weight boxes stacked with no focal point: a department filter FIRST on the page, big 34px numbers, recent sessions AND recent records squeezed into one card, "Courses with no sessions", and a whole card that only said "Upcoming lectures not enabled yet". The rebuild fixes the hierarchy, not the colours — the colour system was fine.
- **Next lectures is the top — and the star.** The first thing on the page is the lecturer's own weekly timetable (My Lecture Plan): today first, then the next few days, each row with a "Start session" action. Pure helper `src/lib/nextLectures.ts` (`orderNextLectures` / `nextLectureDayLabel` / `formatShortDate` / `nextLectureTimeRange`): fewest days away first, then earliest start time; "Today" / "Tomorrow" / short date ("Thu 26 Nov"); capped at 5. "Start session" reuses the existing plan flow exactly (same `sessionInputForPlanEntry` + `validateSessionForm` + `createDraftSession`, same AppShell wiring to open the created Draft in the session workspace). No plan rows: ONE quiet line pointing to My Lecture Plan ("No lectures planned yet…") with an "Open My Lecture Plan" action — never an apology card.
- **The department filter moves to where it belongs:** directly above the content it filters (stats + recent sessions + courses with no sessions), not first on the page. The Next lectures above it are NOT filtered — the top of the dashboard is about what is coming up, not one department.
- **Stats, quieter:** 24px numbers in a plain row under a hairline, not 34px numbers in a heavy card. They support the top section; they are not the star. Same four counts (departments, courses, sessions, records), all still from real database queries.
- **Recent sessions only.** Recent records are gone from the dashboard — they live inside the session monitor, where they belong. The hook no longer loads them (one fewer query). Sessions still show Lecture N + date + status.
- **Courses with no sessions stays, but quiet:** a simple list under a heading, not a heavy card. When the lecturer has no courses at all it says so plainly ("No courses assigned yet.") instead of the old vacuously-true line.
- **No empty apology cards anywhere.** Anything with no data gets a quiet one-line empty state.
- **PC + mobile.** Desktop keeps the centred max-width layout; phones follow the v0.13.0 rules (44px touch targets, 16px form text so iOS doesn't zoom, Start session buttons full-width on phones, rows stack). The floating pill nav is untouched.
- **No new dependency, no migration, no new tables.** Changed: `src/app/Overview.tsx` (rewritten), `src/hooks/useOverviewStats.ts` (plan rows in, recent records out, exposes `nextPlans` / `courses` / `profileId`), `src/components/ui/skeleton.tsx` (OverviewSkeleton mirrors the new layout), `src/app/AppShell.tsx` (Overview gets `onOpenSession` + `onOpenPlan`). New: `src/lib/nextLectures.ts`. Docs: PRODUCT_REQUIREMENTS Overview section, SYSTEM_ARCHITECTURE (timetable integration is now real — Next lectures come from My Lecture Plan), DESIGN_SYSTEM (summary numbers are 24px on the Overview since v0.18.0).
- **Tests:** 488 passing (was 466), 45 files. New: `tests/unit/nextLectures.test.ts` (13 tests: today-first ordering, start-time order, week wrap from Sunday, next-occurrence dates, cap, labels, short dates), `tests/unit/overview.test.ts` (9 tests: heading order, Start session present, no Recent records / Recent activity / Upcoming lectures, filter above stats, 24px not 34px, lecture number shown, empty-plan line, no-courses line, loading skeleton). Updated: `tests/unit/skeletons.test.ts` (Overview skeleton shape).
- **Not verified live.** No live DB and no screenshots in this environment — verified by unit tests + build + preview smoke only. The new dashboard has not been seen rendered; the owner is the real test on his phone and PC.

## v0.17.0 — 2026-11-22 — Semesters the lecturer owns, and lectures instead of weeks (owner correction)

- **Weeks are GONE from Qovu entirely (owner correction, 2026-11-22: "Just lecture 1 lecture 2 etc" + "Not week").** The unit is the LECTURE: for a course, its sessions in date order are Lecture 1, Lecture 2, Lecture 3… The number is derived, never stored — one pure helper `src/lib/lectures.ts` (`lectureNumbers` / `lectureNumberFor` / `compareLectureOrder`), reused by the session list, monitor, eligibility, analytics and exports, so a session is the same lecture number everywhere. A Draft session gets its number from its date order too. Numbers shift if a session is deleted or re-dated — that is fine, they are derived. Ties (two sessions on one date) break by creation order, then id. Numbering is per course: a multi-course list never shares a count.
- **The old "beyond week 15 has no week" rule is gone — and the whole week concept goes with it.** Deleted: `src/lib/calendar.ts` (week derivation), `MIN_WEEK` / `MAX_WEEK` / `isValidWeekNumber` / `weekOptions` / `suggestedWeekForLectureDate`. Session creation has NO week field and NO week/date cross-check — a session has a date + a start time. The eligibility W1–W15 grid is now one cell per HELD lecture (Finalized/Archived only, same held rule): attended / missed, no "no session" state — a lecture only exists once held. Attended/held % and bands are unchanged (the exact % decides). The analytics weekly grid is now per-lecture turnout (students present in each finished lecture, in lecture order); the course summary "weeks with a finished session out of 15" is now "lectures held" (a count, no total). The lecture plan's "Start session" creates a draft with date + start time only, no week suggestion. The academic calendar view shows semesters with name + start date only — no "current teaching week". CSV exports: the "Week" column is now "Lecture", filenames use `lecture-N` instead of `week-N`. The session `week_number` column is DROPPED by the migration (see below) — it was NOT NULL with a 1–15 CHECK and every insert needed a week value, so it could not stay once nothing supplies one. Its data is fully derivable from lecture_date + created_at, so nothing is lost.
- **My Semesters — the lecturer owns their semesters (owner request).** New nav section "My Semesters" (desktop sidebar after My Lecture Plan; mobile More sheet — 10 sections now). The create form has THREE fields only: semester name (e.g. "First Semester"), academic session (e.g. "2025/2026"), start date. No week count, no end date, no shared calendar, no admin, no university table. Every lecturer creates and sees ONLY their own semesters (own-rows RLS, like lecture plans) — a lecturer at one university and one at another each set their own dates and never see each other's. The newest semester is current by default; "Make current" switches it (the previous current semester is cleared in the same transaction, and a partial unique index `semesters_one_current_per_lecturer` is the backstop — two current semesters for one lecturer cannot exist even through a raw API call). New courses default to the current semester (the course form pre-selects it and marks it "(Current)"); the empty state no longer says an administrator sets up semesters — it points to My Semesters. The start date is display-only information (nothing is computed from it), so there is NO lock rule: it can be edited any time, and renaming stays allowed. The academic session name is fixed at creation.
- **Migration `supabase/migrations/20261122000000_semesters.sql` — the owner must run it in the Supabase SQL Editor BEFORE the push.** `academic_sessions` gains `lecturer_id` (nullable, FK to lecturer_profiles, cascade on delete), `university_id` and `end_date` become nullable; `semesters` gains `lecturer_id` (nullable, same FK) + `is_current boolean not null default false`, `end_date` nullable; partial unique index on (lecturer_id) where is_current; `attendance_sessions.week_number` DROPPED (see above); the v0.4.0 broad `semesters_authenticated_read` / `academic_sessions_authenticated_read` policies are DROPPED and replaced with own-read policies (a lecturer sees only own rows plus the assignment-readable ones); NO direct insert/update/delete policies — writes go through the three new SECURITY DEFINER RPCs only: `create_lecturer_semester` (find-or-create the caller's own academic session by name, duplicate-name check, new semester becomes current), `set_current_semester`, `update_lecturer_semester` (rename + start date, no lock). The seeded example semester/session (lecturer_id NULL) stays readable through the Phase 1 assignment-based policies, so existing courses keep working — it does not appear in My Semesters (it belongs to no lecturer). Byte-identical owner copy at `~/workspace/your_files/uniattend-migration-semesters.sql`. **Strict ordering, learned from v0.11.0/v0.16.0:** the client queries the new columns and no longer sends `week_number`, so the old schema would break session creation — the migration MUST be applied before the push. No Edge Function change (grep found no `week_number` in `supabase/functions`), so no redeploy is needed.
- **No new dependency, no binary assets, no fake data.** New: `src/lib/semesters.ts` (validation + RPC calls), `src/lib/lectures.ts` (numbering), `src/features/semesters/SemesterScreen.tsx` + `SemesterForm.tsx`. The landing page's "Your week, planned." stays — it refers to the Monday–Saturday weekly timetable (Lecture Plan), not teaching weeks.
- **Tests:** 466 passing (was 458), 43 files. New: `tests/unit/lectures.test.ts` (13 tests: date order, per-course numbering, ties by creation order then id, drafts included, numbers shifting on delete/re-date, held-only views keeping derived numbers, null for a session not in the list, sort never mutating the input), `tests/unit/semesters.test.ts` (19 tests: three-field validation incl. 80-char cap and impossible dates, current-semester selection incl. the newest fallback, RPC calls incl. trimming and duplicate-name mapping, start-date edit allowed any time). Updated: eligibility (lecture view), analytics (per-lecture turnout, `lecturesHeld`), exports (Lecture column, `lecture-N` filenames, derived numbers in course CSV/report), session-form-validation (week field and suggestion removed), session-creation (no `week_number` sent), lecture-plan (no week suggestion), history (titles only), navigation (10 sections, six items behind More).
- **Not verified live.** The migration has NOT been applied — the owner must run `~/workspace/your_files/uniattend-migration-semesters.sql` first (it drops a column and changes RLS, so it cannot be tested against a real database from here). No live DB in this environment — verified by unit tests + build + preview smoke (`/` and `/submit` 200, new bundle `index-DD3ypgR_.js`) only.

## v0.16.0 — 2026-11-18 — Refused-tries log: the lecturer sees every blocked try (owner request)

- **The gap (owner-reported, verified in code): detection blocked but left no trace.** When a student submitted twice, the system said "already submitted" — correct — but nothing was ever written anywhere. There was no attempts table, and the session monitor only reads `attendance_records`, so the lecturer saw nothing. The same was true for every other refusal: device already used, device registered to another number, outside the hall, location too imprecise, number not on the class list, no selfie. The block worked; it was invisible.
- **New table `attendance_attempts` (migration `20261118000000_attendance_attempts.sql`).** One row per logged refusal: session, registration number (normalized trim + uppercase, same as records), reason (one of seven, enforced by a CHECK constraint), time. Permanent, like records and audit logs — no delete, no expiry. RLS: the assigned lecturer reads only attempts for their own sessions (the same session-lecturer rule as `attendance_records`); NO public read; NO direct client insert — only the Edge Function (service role) writes. No device data is stored here at all, not even a hash. Copy for the owner at `~/workspace/your_files/uniattend-migration-attendance-attempts.sql` — **the owner must run it in the Supabase SQL Editor BEFORE the push**: the monitor will query this table, so it must exist first (strict ordering, learned from v0.11.0).
- **Every logged refusal is written by `attendance-submit` (new pure helper `supabase/functions/attendance-submit/attemptLog.ts`, same pattern as `rosterCheck.ts`).** Logged: idempotency hit (`already_submitted`), the registration-number unique-constraint backstop for a second submission without the same key (`already_submitted`), device already submitted in this session (`device_already_used`), device bound to another number — both the direct check and the race re-read (`device_registered_to_other`), outside the 30 m hall (`outside_hall`), accuracy worse than 100 m (`location_imprecise`), number not on a non-empty class list (`not_on_class_list`), submission with no selfie at all (`selfie_missing`). The student sees exactly the same refusal message as today; nothing about the log ever leaks to the student. **Logging is best-effort and can never break a refusal:** the helper never throws, and if the insert fails (for example the migration has not been applied yet) the original refusal response still stands.
- **Deliberately NOT logged.** Wrong-passcode guesses from the `validate` action: there is no registration number there, and they are rate-limited probes — logging them would flood the table. Malformed selfie input (`invalid_request` — a photo without its hash, a non-JPEG, an oversized photo): only a submission with no selfie at all is logged. Session/token problems (`session_not_active`, `invalid_token`, `token_expired`, `location_not_configured`), rate limits and missing-field requests: these are not a student's try at attendance in a session, so they leave no row.
- **"Refused tries" section in the session monitor.** Below the records, clearly separate: newest first, registration number + the reason in plain words ("Already submitted", "This device already submitted in this session", "This device is registered to another student", "Outside the hall", "Location too imprecise", "Not on this course’s list", "No selfie sent") + time, with the count in the heading. Phones get stacked cards, desktop gets the table — same pattern as the records. Refused tries are never counted as attendance and never change any count; the section says so plainly ("A refused try is never counted as attendance… it is a record of what happened — not proof of cheating"). If the attempts query fails (migration not applied yet), the section shows a plain "Could not load refused tries" state with a retry and the migration hint — the rest of the monitor keeps working. New: `src/lib/attempts.ts` (plain-word reasons), `AttendanceAttempt` in `src/types/database.ts`.
- **Scope: a lecturer sees refused tries only for their own sessions** — RLS on `attendance_attempts`, same session-lecturer rule as records, enforced in Postgres, so even a raw API call cannot read another lecturer's tries.
- **No new dependency, no new Edge Function (attendance-submit extended only), no binary assets, no fake data.** The migration is the only schema change.
- **Tests:** 458 passing (was 450), 43 files. New: `tests/unit/attempt-log.test.ts` (8 tests: insert shape + normalization, all seven reasons, the exact reason list, insert failure and throwing client never throw — the refusal still stands), `tests/unit/attempts.test.ts` (2 tests: plain words for all seven reasons, unknown-reason fallback).
- **Not verified live.** The migration has NOT been applied — the owner must run `~/workspace/your_files/uniattend-migration-attendance-attempts.sql` first. The `attendance-submit` function has NOT been redeployed — the logging only goes live after a redeploy with the owner's Supabase token. Until both happen, the monitor's Refused tries section shows its plain "could not load" state and everything else works. No live DB in this environment — verified by unit tests + build + preview smoke only.

## v0.15.0 — 2026-11-17 — Analytics, the Nigerian-universities way (owner request)

- **One Analytics screen across ALL the lecturer's courses.** The owner approved the analysis first: the 75% bar is the NUC exam rule, departments publish the eligible list about two weeks before exams, the count is "classes actually held" (strikes and cancellations mean a semester rarely holds all 15 weeks), classes run 100–500 students, one lecturer teaches many courses across departments and levels, and the lecturer/HOD decides — analytics never bans anyone. New nav section "Analytics" (desktop sidebar after Reports & Exports; mobile More sheet — 9 sections now, the 4-tabs + More pill is unchanged).
- **Course first, names second.** Each assigned course is one summary row: sessions finished out of sessions created, weeks with a finished session out of 15, average turnout (share of the class present per finished session), and how many students are safe / close to the bar / below the bar. The detail opens underneath a course: a W1–W15 week-by-week grid (students present per week, a dash where no finished session happened — a strike-disrupted semester stays visible, not hidden), the at-risk list, and the sessions to review. New: `src/features/analytics/AnalyticsScreen.tsx`.
- **The at-risk list is the department list.** Below the bar and close to it, worst first, downloadable as CSV and printable as a PDF with the existing v0.14.0 machinery (a third report kind, `at-risk`, in `src/lib/exports.ts` + `PrintReport.tsx` — same A4 print CSS, same signature area, same formula-safe CSV with BOM). The printed list says plainly what it is: a snapshot as of the generated date, counted from sessions actually held, and "the lecturer and the head of department decide who writes the exam — this list never bans anyone on its own."
- **Sessions to review — flags only, never a verdict.** Per session: face-review flags, distinct devices used for more than one registration number, distinct selfie hashes used for more than one number, and the headcount difference — but only once the session is done taking submissions (Closed, Finalized, Archived); a Draft/Active session still taking submissions is never flagged for a difference, because a difference there is expected. Every flag carries the explicit text "A difference or a flag is a number to review — it is not automatic evidence of fraud." No predictions, no "will fail" language anywhere.
- **Same rule everywhere, by construction.** The per-student rows ARE the eligibility computation (`computeEligibility`) — same held-session rule (only Finalized/Archived count), same exact percentage (74.6% is below a 75% bar), same bands — so Analytics, the Eligibility screen and the printed at-risk list can never disagree. The bar stays lecturer-changeable per course, as before. New pure module: `src/lib/analytics.ts` (weekly turnout, per-course summary, session review, at-risk ordering — the one sorter is shared by the screen, the CSV and the print report, so the three can never drift apart).
- **Light on data, lecturer-side only.** Analytics reads only records already in the system — three queries (sessions, records, class lists), all filtered by the lecturer's assignments and RLS, no new data from students, no new checks, no new permissions, no heavy charts, no new dependency. Honest limit: the records for all assigned courses load at once, client-side — fine at the scale Qovu runs at today; if a lecturer's data ever grows very large, the next step is a server-side summary, not loading more here.
- **No migration, no server change, no function redeploy, no new dependency.** This goes live with the web deploy only.
- **Tests:** 450 passing (was 433), 41 files. New: `tests/unit/analytics.test.ts` (17 tests: weekly turnout incl. held-only and archived, course summary incl. average-turnout math and its null cases, bands from the exact percentage, manual vs pending, session review incl. shared device counted once per hash, headcount difference only when submissions are done, clean sessions left out, at-risk ordering, at-risk CSV headers/BOM/formula guard, at-risk report); updated: `tests/unit/navigation.test.ts` (9 sections, five items behind More).
- **Not verified live.** No real phone in this environment — the screen is verified by unit tests + build + preview smoke only, not by a real device; the owner will see the real thing on his phone.

## v0.14.0 — 2026-11-17 — Exports: PDF + CSV, and history that works (owner request)

- **Session export — one tap, from the session workspace.** A new Export section in the session monitor: "Download CSV" and "Print / Save as PDF". The CSV has the contract columns in order (registration number, student name, department, course code, academic session, semester, week, attendance title, lecture date, attendance status, verification method, submission timestamp, manual attendance reason), rows in submission order, UTF-8 BOM so Excel opens it as UTF-8, and formula injection neutralized (leading `=`, `+`, `-`, `@`, tab, carriage return — extended in `lib/csv.ts`, v0.14.0). The PDF is a printable A4 report: Qovu header, department / course / session / week / date / room / lecturer / headcount, the verified / manual / pending / rejected / suspicious summary with the headcount difference (a number to review, never automatic fraud), the full attendance table, and a signature area at the end. New: `src/lib/exports.ts` (pure shaping + CSV + filenames + download), `src/features/reports/SessionExport.tsx`, `src/features/reports/PrintReport.tsx`.
- **Course export — from each course and from Reports.** The spreadsheet keeps session-level detail (one row per student per session, sessions in date order); the printed report is the summary: the session list (date, week, title, status, headcount, present) and each student's attended / held / percentage / band. The summary reuses the eligibility computation itself — same held-session rule, same exact percentage, same bands — so the PDF can never disagree with the Eligibility screen. New: `src/features/reports/CourseExport.tsx`; "Exports" button on every course card, and the Reports screen lists assigned courses with an Export button each.
- **History that works — the HistoryList placeholder is gone.** Real filters (department, course, status, date range) over the lecturer's own sessions, newest first, with a result count and a "Clear filters" button; opening any session shows the session monitor itself — counts, records, manual attendance, lifecycle controls and the export buttons — so history detail can never drift from the workspace. New: `src/lib/history.ts` (pure filters), rewritten `src/features/history/HistoryList.tsx`.
- **PDF = a printable report, no new dependency.** A4 `@page` CSS with repeated table headers, a footer with page numbers on every page, and a signature area (`src/styles/globals.css` print block, `src/features/reports/PrintReport.tsx` opens the browser print dialog on mount and cleans up on `afterprint`). Page numbers come from the print engine's `counter(page)` — Chrome and Edge show them; other browsers show the footer without the numbers. The printed layout is verified by CSS review + build only — no printer in this environment; the owner sees the real print on his device.
- **Header honesty: no university name or logo is invented.** None is configured anywhere in Qovu, so the report header uses the Qovu brand plus the real department, course, session, date and lecturer name. A university name/logo setting is still an open question for the owner.
- **Scope: exports only ever include the signed-in lecturer's own authorized records.** Every export query is the same assignment-scoped, RLS-enforced read as the rest of the portal (sessions and records scoped to `current_lecturer_id()` in the migration's RLS policies; courses through `lecturer_assignments`). That is the server-side enforcement — a raw API call cannot read another lecturer's rows either — so no Edge Function and no migration was needed for exports. Deliberately diverges from the old architecture doc's "exports run server-side (or through an Edge Function)" line; the doc now records the decision.
- **What is NOT built (honest):** week, semester and department export scopes (only one session and all sessions for a course); semester/week/title history filters and an audit-history view in history detail; the university name/logo setting. `docs/DEPLOYMENT_GUIDE.md` is still Cloudflare-based and stale (the app is on Vercel) — that doc is untouched in this version and needs its own rewrite.
- **No migration, no server change, no function redeploy, no new dependency.** This goes live with the web deploy only.
- **Tests:** 433 passing (was 409), 40 files. New: `tests/unit/exports.test.ts` (CSV headers/BOM/order, formula cells, filenames, session + course report data, eligibility reuse), `tests/unit/history.test.ts` (all four filters, inclusive date range, combinations, no match); extended `tests/unit/csv.test.ts` (leading tab/CR, BOM).
- **Not verified live.** No real phone or printer in this environment — the printed PDF layout, the download flow and the history UI are verified by unit tests + build + preview smoke only, not by a real device; the owner will see the real thing on his phone and printer.

## v0.13.3 — 2026-11-17 — README rewritten to world standard, animated logo (owner request)

- **The README was badly stale — it still said v0.3.0, "No live Supabase project yet", "No GitHub repo yet", and Cloudflare Pages. It is now a full rewrite for the real product.** Header: the animated Qovu logo centred at the top, the tagline "Attendance, verified.", and the live link https://qovu.vercel.app. A short badges row (version 0.13.3, React, TypeScript strict, Supabase, Vercel — all checked to resolve). What Qovu is in two sentences, the true feature list only (QR + 6-digit passcode, /submit entry, 30 m lecturer-anchored location check, device binding, headcount cross-check, compulsory live selfie with duplicate-face review, class lists with CSV import, 75% eligibility, Mark all as arrived, My Lecture Plan, liquid-glass mobile nav, contact reports by email), how it works in 3 short steps, the correct stack (Vercel — NOT Cloudflare Pages), live status, and an honest "not yet" line (PDF/CSV exports are next; hall test in progress). The giant stale Phase 1/2 status dump is gone — version history lives in this CHANGELOG, linked from the README. Quick start and the docs list are kept (all 10 docs verified to exist); working rules still point at AGENTS.md. No environment variable names, no setup instructions, no secrets anywhere — the most the README says is "Connection values live in your deployment dashboard, never in this repo."
- **Animated logo (`public/logo-animated.svg`).** The same Qovu lockup as `logo.svg` (Q mark + wordmark, ink `#111111`, one accent `#0071e3`, no gradients), animated with SMIL so it moves when GitHub renders it as an image: the Q circle draws in (1.2 s), the tail follows, the blue dot pops in, the wordmark fades in, then the blue dot breathes slowly (3 s pulse, indefinite). Apple-quiet — no spinning, no bouncing. Every element's base attribute is its final state, so the logo is correct even where SMIL is ignored. Validated well-formed SVG with all 5 animation elements present.
- **No app logic changes, no migration, no server change.** Docs + one SVG only. This goes live with the web deploy only.
- **Tests:** 409 passing, 38 files (unchanged — no logic changed).
- **Not verified live.** The animated SVG and the rendered README cannot be seen on real GitHub from this environment — verified by file inspection + build only; the owner will see the real render on github.com.

## v0.13.2 — 2026-11-17 — The pill nav is REAL liquid glass now (owner request)

- **The owner rejected the v0.13.1 pill: the flat blue did not look like liquid glass, and nothing moved. So the pill is now a material with depth and movement, not just a translucent panel.** The layers (`src/styles/globals.css`, `.liquid-glass-*`): translucent white (65%) + strong blur and saturation (`blur(24px) saturate(1.8)`), a hairline border, a bright inset top highlight — the specular rim where light hits — a soft inner bottom shadow for depth, and one soft drop shadow underneath. No gradients anywhere: the light comes from blurred shapes and inset shadows, not gradient backgrounds. Same layout as before (4 tabs + More, floating 16px above the safe area, content clearance unchanged) — nothing moved, nothing renamed.
- **The active indicator GLIDES.** The old flat `bg-accent/10` highlight jumped between items; it is gone. The active item is now a glassy blue pill-within-a-pill (translucent accent + blur + its own inner top highlight) that travels slot to slot on a springy 450ms transform transition (`cubic-bezier(0.34, 1.56, 0.64, 1)`), carrying the active icon + label with it — the label pops in while the pill travels. The five buttons underneath render icons only; the active button's own icon fades out so the indicator's icon is the one you see. Position comes from one pure helper, `mobileNavActiveIndex` in `src/lib/navigation.ts` (0–3 tabs, 4 = More), so the glide is one slot per step and can never land off-grid.
- **Moving light + press morph.** A slow sheen — a soft blurred white shape — drifts across the pill on a 7s loop, so the glass feels alive even when nobody taps. Tapping an item squashes it slightly (~150ms press morph). Reduced motion: static glass, static highlight, no sheen, no press morph — every movement is off.
- **Colours stay ours:** white glass, ink icons, accent blue `#0071e3` for the active glass. No dark pill, no green, no gradients. The backdrop blur still lives only in this pill (owner-approved exception, noted in `docs/DESIGN_SYSTEM.md`).
- **No migration, no server change, no function redeploy.** This goes live with the web deploy only.
- **Tests:** 409 passing (was 406), 38 files. New: `mobileNavActiveIndex` tests in `tests/unit/navigation.test.ts` (tab slots in bar order, More slot for every section behind More, never out of range).
- **Not verified live.** No real phone in this environment — the glass look and the motion are verified by CSS review + build + preview smoke only, not by a screenshot; the owner will see the real thing on his phone.

## v0.13.1 — 2026-11-17 — Floating pill nav, logout as an icon, Overview rebuilt (owner request)

- **The mobile nav is now a floating frosted-white pill, exactly like the Apple Liquid Glass pill the owner sent — but in our colors.** Centred, floating 16px above the safe area, fully rounded, translucent white (`bg-surface/80`) + backdrop blur + 1px hairline + one soft shadow. Active tab: accent-blue icon + small label inside a soft rounded highlight (`bg-accent/10`); inactive tabs: ink icon only, with the section name as the button's aria-label. NOT the dark pill from the screenshot, no gradients, our colors only. The grouping is unchanged — four tabs (Overview, Courses, Sessions, History) plus "More" already fit the pill's five slots, so nothing moved and nothing is hidden. The backdrop blur here is an owner-approved exception to the no-glassmorphism rule, noted in `docs/DESIGN_SYSTEM.md`; it lives only in this pill. New: `MobileNav` in `src/components/layout/Sidebar.tsx` (desktop sidebar untouched).
- **Logout is an icon everywhere now.** The header "Sign out" text button is a log-out icon button (icon-only, aria-label "Sign out"); the More sheet carries a Sign out row (log-out icon + label, danger color); the Profile screen sign-out is a full-width icon + "Sign out" row button. All three sign out immediately — there is no confirmation step anywhere today, and none was added. The Profile button keeps its signing-out state and error message.
- **Overview rebuilt premium (the owner called it "too ugly").** Same real data, no logic changes: the four stats are now one grouped card with a 2×2 grid of big 34px numbers and labels underneath (no cramped four-card wall); section headings are 15px semibold ink instead of 13px grey; rows are 17px titles with 13px secondary text and more air (py-3, gap-8 between sections); the department filter is full-width on phones. The AppShell header still provides the page title; loading, empty, error and no-profile states are unchanged. `OverviewSkeleton` mirrors the new layout.
- **No migration, no server change, no function redeploy.** This goes live with the web deploy only.
- **Tests:** 406 passing (was 406), 38 files — no logic changed, so no new tests; the existing navigation and skeleton tests stay green.
- **Not verified live.** No real phone in this environment — the phone look was checked by CSS review + build + preview smoke only, not by a screenshot; the owner will see the real thing on his phone.

## v0.13.0 — 2026-11-17 — Whole mobile view upgraded to Apple-level premium (owner request: "not ai slop")

- **Every screen a user touches was upgraded for phone widths (~390px), presentation only — no logic, migration, server change or new dependency.** The audit found the gaps first: touch targets were 36px (below the iOS 44pt minimum), inputs were 14px so iOS Safari auto-zoomed on focus, there was no `viewport-fit=cover` so safe-area insets did nothing on notched iPhones, and tables (sessions, records, eligibility) overflowed sideways at phone width.
- **The shared foundation, so every screen gets it at once:** buttons and inputs are now 44px tall with 17px/16px text on phones (36px / 14px desktop unchanged — `src/components/ui/button.tsx`, `src/components/ui/input.tsx`, `src/styles/globals.css` mobile block with `h-9` select fallback rules, `viewport-fit=cover` + `theme-color` in `index.html`). The app shell and public top bar respect safe-area insets (notch and home indicator), the tab bar keeps its labels, and skeleton/empty/error states match the new sizes. Desktop looks the same — every change is behind a `md:` breakpoint or a max-768px media block.
- **Tables became stacked card rows on phones (never tiny text, never clipped):** session list, session records (with the face-review panel, photo and Correct button inline on the card — the review panel was extracted to a module-level `FaceReviewPanel` so typing a reason never remounts the input), department session history, and the eligibility table (percentage shown big, W1–W15 as a wrapping grid of cells). The full tables stay on desktop. Students list rows stack too (reg number + name, Remove on the right).
- **The hall screens, which are the most-used on a phone:** the QR is bigger on phones (260px, centred) and projector mode respects safe-area insets; the submit flow puts the primary action full-width at the bottom (passcode → number → location → selfie → done, order unchanged, selfie still compulsory, location gate still before the selfie); the selfie guidance text reads at 15px; the session workspace's manual-add, correction, lifecycle and "Mark all as arrived" actions are full-width on phones.
- **The rest:** landing hero is 40px with lighter section padding and full-width stacked CTAs on phones (72px hero kept on desktop); sign-in / sign-up buttons are full-width; overview and course stat cards are tighter on phones; filters and the eligibility bar save full-width; course, session and plan forms stack their action buttons full-width on phones; My Lecture Plan rows stack Start / Edit / Delete full-width; contact "Send report" is full-width. No copy changed anywhere except shorter labels where a layout forced it — none were needed. Subtle ~200ms transitions only, reduced-motion safe.
- **No migration, no server change, no function redeploy.** This goes live with the web deploy only.
- **Tests:** 406 passing (was 406), 38 files — no logic changed, so no new tests; the existing tests stay green.
- **Not verified live.** No real phone in this environment — the phone look was checked by CSS review + build + preview smoke only, not by a screenshot; the owner will see the real thing on his phone.

## v0.12.1 — 2026-11-17 — Live selfie step rebuilt: circular face frame, animated ring (owner request)

- **The selfie step now looks like the Sumsub liveness screen the owner sent — Apple-standard premium.** A clean white card, the live camera inside a CIRCLE (the face frame), an animated dashed ring around it, and short guidance below it: "Look straight into the camera". The ring is hand-built inline SVG (no image assets, no new dependency, CSS/SVG animation only): a faint dotted track, accent-blue dashes that slowly rotate while the camera is live, and a solid arc that progressively fills the ring; when the photo is taken the ring is complete. The ring is Qovu accent blue `#0071e3` — NOT the green from the screenshot (one accent only, per the design system). Reduced motion shows a static complete ring. New: `FaceFrame` inside `src/features/submission/SelfieStep.tsx`; ring keyframes in `src/styles/globals.css`.
- **All states in the same premium style:** camera starting ("Starting camera…"), camera active (animated ring + "Look straight into the camera" + Take photo), captured (photo shown inside the circle, ring complete, "Use this photo" + "Retake"), camera denied/missing (the existing plain message: "You need a front camera to submit your attendance. If your phone has no front camera, go to your lecturer — they will add you by hand." + "Try the camera again"). Phone-first layout: the frame is centred, buttons are full-width tap targets, text is readable at 13–17px.
- **The check itself is UNCHANGED — only the look.** The selfie is still compulsory (no Skip), capture + 8x8 average hash + submit payload are exactly as before, and the server still refuses a submission without a selfie. We did NOT integrate Sumsub or any paid liveness/deepfake service — only the presentation changed.
- **No migration, no server change.** The new code goes live with the web deploy only.
- **Tests:** 406 passing (was 406), 38 files — no logic changed, so no new tests; the existing selfie tests stay green.
- **Not verified live.** No real camera in this environment — the animation and layout are verified by build + bundle text + CSS review only, not by a real phone; the owner will see the real thing on his phone.

## v0.12.0 — 2026-11-17 — Mark all as arrived: one tap marks the whole hall

- **One tap marks every student on the class list as arrived.** The lecturer counts everyone in the hall and has no time to add students one by one — a "Mark all as arrived" button in the session workspace (next to the manual-add form, same session-state rule as a single manual add: only finalized/archived sessions refuse it). It only appears when the course has a class list; with no list the screen says plainly "Add the class list first — there is nobody to mark."
- **Confirm first, before anything is saved.** The confirm step shows the numbers in plain words: students on the list, how many already submitted (these will be skipped), how many will be marked, and the session headcount. When verified + manual after the mark would pass the headcount, the confirm step says so — the lecturer sees the mismatch coming, and the session shows the existing headcount review flag afterwards (a flag to review, never automatic fraud).
- **Server-side, never a client loop (new fourth shape in `manual-attendance`).** The function re-reads the class list and the session's records server-side; the client never decides who gets marked. Anyone who already has a record in this session — verified or manual — is skipped, so nobody is ever counted twice and running it a second time marks nobody new. Each new record is manual attendance with the one shared reason "Marked all as arrived by lecturer", and each one gets its own audit-log row (`bulk_manual_attendance`), same as a single manual add. A course with no class list is refused (`409 empty_class_list`). New pure module: `supabase/functions/manual-attendance/bulkMark.ts` (targets, rows, audit rows, run summary — no imports, like `faceReview.ts`).
- **A partial failure is never a silent half-result.** The bulk insert runs as one statement; if a race (a student submitting mid-run) breaks it, the function retries the remaining numbers one by one — a duplicate is just a skip, a real error is a failure — and the response reports marked / skipped / failed with the numbers that failed. If nothing could be marked at all, it answers a plain failure, not a success. New client lib: `src/lib/bulkMark.ts` (confirm preview, plain-language outcome message); new: `src/features/attendance/BulkMarkAll.tsx`; `bulkMarkAll` in `src/lib/edgeFunctions.ts`.
- **No migration.** Existing tables only — no new columns, no new tables. The `manual-attendance` function changed, so it needs a redeploy with the owner's token before the button does anything live.
- **Tests:** 406 passing (was 383), 38 files. New: `tests/unit/bulk-mark.test.ts` (10 tests: skip existing, normalization, dedupe, second run marks nobody, blank rows, record/audit row shapes, run summary), `tests/unit/bulk-mark-preview.test.ts` (11 tests: confirm counts, headcount-exceed warning, pending/rejected not counted, outcome messages); extended `tests/integration/edge-functions.test.ts` (bulk call body + empty-class-list refusal).
- **Not verified live.** The `manual-attendance` function has NOT been redeployed yet — the bulk mark only goes live after a redeploy with the owner's Supabase token. No live session exists to try it on; the desktop look was checked by CSS review only, no screenshot.

## v0.11.0 — 2026-11-17 — Eligibility: the 75% check (who can write the exam)

- **Attendance % per student, per course.** Attendance % = sessions attended ÷ sessions actually held. A session counts as held only once it is finished and locked (Finalized or Archived); Draft, Active and Closed sessions do not count yet. There is no cancelled session status in this codebase (the lifecycle is draft → active → closed → finalized → archived), so there is nothing extra to exclude. A student added by hand by the lecturer counts as present, the same as a verified one; pending, rejected and suspicious do not count. The percentage is computed, never stored — a stored percentage would go stale the moment a session is finalized. New pure module: `src/lib/eligibility.ts`.
- **The exact percentage decides, never the rounded one.** 74.6% is below a 75% bar. The displayed number is rounded to one decimal for reading only; the band is decided from the exact value.
- **The bar is 75% by default and the lecturer can change it per course** (a whole number 0–100, saved through the server-side `set_eligibility_threshold` RPC, which refuses any course the lecturer is not assigned to; the range is also enforced by a database CHECK constraint). There is no direct client update policy on courses — the RPC is the only write path, following the `create_lecturer_course` / `create_lecture_plan` pattern. Migration `20261117070000_eligibility.sql`; copy for the owner at `~/workspace/your_files/uniattend-migration-eligibility.sql`.
- **Risk bands, and they move with the bar:** below the bar; close to the bar — from the bar up to 9 points above it (so 75–84% when the bar is 75%); safe — 10 or more points above the bar. Students below the bar are not eligible to write the exam.
- **Week view (W1–W15).** Each week shows attended (present in at least one finished session that week), missed (finished sessions that week, present in none), or no session. The attended/held counts stay per session.
- **Who gets a row:** every student on the course's class list (a student with no records shows 0%), plus any registration number that has records but is not on the list (courses without a list). New: `src/features/eligibility/CourseEligibility.tsx` — an Eligibility button on every course card, next to Students, same pattern, no new top-level nav item. Loading, empty ("No finished sessions yet — eligibility appears after the first session is finalized") and error states per the design system.
- **Tests:** 383 passing (was 358), 36 files. New: `tests/unit/eligibility.test.ts` (25 tests: attended/held math, manual counts as present, pending does not, draft/active/closed excluded, archived counts, class-list students with zero attendance at 0%, records not on the list get rows, exact-percentage decision incl. 74.6% below, bands moving with the bar, week mapping incl. two sessions in one week, threshold validation, RPC error mapping and the RPC call itself).
- **Not verified live.** The `eligibility` migration has NOT been applied — the owner must run `~/workspace/your_files/uniattend-migration-eligibility.sql` in the Supabase SQL Editor first. Important: the migration MUST be applied before the push — the course list now selects the new `eligibility_threshold` column, so until the column exists the course list will not load at all (unlike v0.9.0, where only the Students view errored). The threshold RPC is not tested against a live DB, and there are no real finished sessions to show yet. The desktop look was checked by CSS review only, no screenshot.

## v0.10.1 — 2026-11-17 — Location timeout fix: patient GPS wait, accuracy checked before the selfie

- **The timeout was the bug (owner-tested, second phone on a hotspot).** A cold GPS fix without mobile data takes 60–120 s, but the old capture gave up after 30 s of high-accuracy GPS and fell back to a rough network fix — which the 100 m accuracy rule rejects anyway. So the student saw "too imprecise" even though GPS would have locked if the app had waited. Fixed the wait, not just the message: `requestDeviceLocation` (`src/lib/geo.ts`) now waits patiently for a GOOD fix — repeated high-accuracy attempts for up to 120 s in total (4 attempts of at most 30 s each), with a live "still trying" state in plain words ("Waiting for your location… 25s — this can take a minute without mobile data. Stay near a window."). New pure helper `isUsableLocationFix` (accuracy 100 m or better, unreported accuracy passes exactly as the server rule treats it).
- **No rough network fallback, ever.** There is no low-accuracy stage any more: a fix worse than 100 m is discarded and the capture keeps waiting. If no good fix arrives in 120 s, the result is a timeout and the student sees the couldn't-lock screen — "Try again" plus "No GPS signal? Go to your lecturer — they will add you by hand." Never a dead end. A denied permission still fails fast with the existing re-allow instructions (Chrome/Safari) — nobody waits 120 s for a denial.
- **Accuracy is checked BEFORE the selfie (owner-caught flow-order problem).** The old flow let the student tap Allow, walk on to the selfie, and only get rejected for location afterwards — but Allow is only permission, not proof the fix is good. New order: passcode validated and registration number entered → capture the location AND check its accuracy immediately (≤100 m) → only with a good fix in hand does the selfie step appear → submit. A rough fix warns immediately with the patient wait, "Try again", and the manual-add path. The server still re-checks everything at submit (defence in depth) — this change is about the student never doing the selfie first and getting rejected for location afterwards. Same shared capture (and the same patient wait) is used for the lecturer activation anchor in `SessionList.tsx` and `SessionMonitor.tsx` — a rough anchor would make the 30 m check meaningless, so activation waits for a good fix too.
- **Rules UNCHANGED:** 30 m radius, accuracy worse than 100 m rejected, server checks unchanged. No migration, no server change, no new dependency. Docs: `docs/ATTENDANCE_RULES.md` and `docs/SECURITY_MODEL.md` now say GPS works without mobile data but a cold fix is slow, so the app waits up to 2 minutes; rough network fixes are never accepted; manual add is the fallback when GPS cannot lock.
- **Tests:** 358 passing (was 352), 35 files. New/rewritten in `tests/unit/geo.test.ts`: good fix arriving late is accepted (3 high-accuracy attempts), rough fix discarded then good fix accepted, rough fixes only → timeout after 4 attempts, errors only → timeout after 4 attempts, denial still fails fast (1 call), elapsed-seconds progress ticks with fake timers (and no ticks after the fix), `isUsableLocationFix` boundaries (100 m passes, 101 m fails, null passes). The old network-fallback tests were removed with the fallback.
- **Not verified live.** No real GPS in this environment — the wait is verified by mocked tests + bundle text only, not by a real phone. The functions are NOT redeployed (no server change in this version); the new code goes live with the web deploy only.

## v0.10.0 — 2026-11-17 — Face check: compulsory live selfie, same-face flag for lecturer review

- **Live selfie at submission (owner-agreed) — COMPULSORY.** After location and device are verified, the student must take a live selfie before the final submit — front camera, one still photo, small JPEG (max ~480 px wide, quality 0.7). There is no Skip: a submission without a selfie is refused server-side (`selfie_required`, after the idempotency check, before any photo upload or record insert — a refused submission stores no photo). The photo is only used to check the same face is not used twice in this class, and it is deleted after the session. A student whose phone has no front camera, or who cannot use the camera, goes to the lecturer, who adds them by hand (manual attendance) — the only fallback. New: `src/features/submission/SelfieStep.tsx` (consent text, camera, preview/retake, no skip), `src/lib/selfieCapture.ts` (camera + frame capture; a missing or denied camera stops the form with a plain message and never submits without a photo).
- **Same-face duplicate flag, server-side (never a rejection).** The client also sends the photo's 8x8 average hash (16 hex chars, computed on the phone from the frame's pixels — `src/lib/selfieHash.ts`, pure, tested). After the record is inserted, `attendance-submit` looks for another record in the SAME session with the same hash for a DIFFERENT number; a match sets `face_review` on both records. The lecturer sees the photo (short-lived 60 s signed URL, only for the assigned lecturer) with the plain words "Same face used for another number in this class — check it", and confirms (record becomes `suspicious`) or dismisses (flag cleared, status unchanged) with a reason — both audit-logged. The session monitor also shows a count of flagged records. New pure modules: `supabase/functions/attendance-submit/faceCheck.ts` (photo/hash validation + duplicate lookup + flagging), `supabase/functions/manual-attendance/faceReview.ts` (confirm/dismiss decision); `reviewFace` in `src/lib/edgeFunctions.ts`.
- **Photos are deleted after the session.** New private Storage bucket `session-selfies` (photos at `sessions/<session_id>/<record_id>.jpg`). Only the Edge Functions (service role) write or delete photos; lecturers read only their own sessions' photos, enforced by the `session_selfies_lecturer_read` Storage policy — no public access, no direct client upload. When a session is Finalized, `session-transition` deletes its photos and clears `selfie_path` on its records (new pure module `supabase/functions/session-transition/selfieCleanup.ts`); a deletion failure is reported as a warning on the transition response, never hidden. Migration `20261117060000_face_check.sql`; copy for the owner at `~/workspace/your_files/uniattend-migration-face-check.sql`.
- **Honest limit, stated plainly (not hidden): this is NOT face recognition and NOT identity proof.** There are no student photos on file, so the check can never prove the face belongs to the registration number. It only catches the same face used twice in one session. A similar-looking photo (twins, family, a hash collision, a bad photo) can flag an honest student — which is exactly why a flag is review-only. A uniform frame (covered camera, blank wall) has no usable hash and runs no duplicate check. Documented in `docs/ATTENDANCE_RULES.md`, `docs/SECURITY_MODEL.md`, `docs/API_CONTRACTS.md`, `docs/DATABASE_SCHEMA.md`, `supabase/functions/README.md`, and in plain words on the Privacy and Terms pages.
- **Tests:** 352 passing (was 324), 35 files. New: `tests/unit/selfie-hash.test.ts` (7 tests: uniform-image empty hash, split-image hashes, size-invariance, hash format), `tests/unit/face-check.test.ts` (13 tests: selfie validation incl. non-JPEG / oversized / half-sent, duplicate lookup incl. same-number exclusion and cross-session isolation, flagging incl. empty list and DB error), `tests/unit/selfie-cleanup.test.ts` (5 tests: delete + clear, empty session, list/remove/clear failures), `tests/unit/face-review.test.ts` (3 tests: confirm/dismiss outcomes, decision parsing); updated: `tests/unit/submission.test.ts` (fake records carry the new columns). One fix along the way: a uniform image (covered camera) hashed the same for everyone, so `averageHash` now returns empty for uniform frames — no false flags from covered cameras.
- **Not verified live.** The `face_check` migration HAS been applied by the owner (columns verified live 200 [] on 2026-11-17), but the three Edge Functions (`attendance-submit`, `session-transition`, `manual-attendance`) have NOT been redeployed yet — the face check, the photo deletion at Finalize, and the review actions only go live after a redeploy with the owner's Supabase token. The desktop look was checked by CSS review only, no screenshot; the camera flow is verified by build + preview bundle text only, not by a real camera.

## v0.9.0 — 2026-11-17 — Students module: class lists + server-side roster check (master prompt Rule 4)

- **New table `course_students` (Phase 1).** One row per registered student in a course: registration number + optional name. Numbers are stored normalized (trimmed + uppercased) by a database trigger, so `u19/cs/001` and `U19/CS/001` are the same student; one student appears once per course (unique constraint). RLS follows the same ownership rule as courses — a lecturer reads/writes only rows for courses they are assigned to. Deleting a course deletes its class list (ON DELETE CASCADE). Migration `20261117050000_course_students.sql`; copy for the owner at `~/workspace/your_files/uniattend-migration-course-students.sql`.
- **Students inside each course (Phase 2).** Every course card has a **Students** button that opens the course's class list — no new top-level nav item. The list is paginated (25 per page), with add-one-manually (registration number + optional name) and two-tap remove. **CSV import with preview:** upload a `.csv` file (`reg_number` column required, `name` optional; header spellings like `registration_number` / `reg_no` / `REG NO` accepted, case-insensitive; quoted fields and CRLF handled). Before anything is saved the preview shows what will be added, what is already on the list, what is repeated inside the file, and which rows have problems with their line numbers. Only Confirm saves — and only the new rows. A sample CSV download shows the format. Excel (.xlsx) is OUT of scope for this version: the lecturer saves the sheet as CSV first. New: `src/features/students/CourseStudents.tsx`, `src/features/students/StudentImport.tsx`, `src/lib/students.ts` (pure CSV parser + classification + validation), `StudentListSkeleton`.
- **Server-side roster check in `attendance-submit` (Phase 3).** After the session is resolved and the idempotency check, before location/device: if the course's class list is not empty, the submitted registration number MUST be on it — otherwise `403 reg_number_not_registered` ("This registration number is not on this course's list. Ask your lecturer to add you."). If the list is empty, any number is accepted exactly as before, so a lecturer who has not added students yet is never locked out of their own hall. The check is server-side (re-reads the list from the database, at most two cheap indexed queries); the passcode-only path and the validate action work unchanged, and location/device/headcount/rate-limit checks run unchanged. The student form shows the server's plain message directly. New: `supabase/functions/attendance-submit/rosterCheck.ts` (pure, testable module, same pattern as `resolveSession.ts`); `course_id` added to the session select and to `ActiveSessionRow`. Docs: `docs/API_CONTRACTS.md` (roster rule + error row), `docs/ATTENDANCE_RULES.md` (new Student roster section), `docs/DATABASE_SCHEMA.md` (new `course_students` section), `supabase/functions/README.md` (attendance-submit row).
- **Tests:** 324 passing (was 306), 31 files. New: `tests/unit/students.test.ts` (13 tests: CSV parsing incl. header variants + quoted fields + CRLF + missing/too-long rows, classification incl. already-on-the-list + repeated-in-file + case-insensitive, manual validation), `tests/unit/roster-check.test.ts` (5 tests: on the list, not on a non-empty list, empty-list fallback, cross-course isolation, DB error); updated: `tests/unit/passcode-resolution.test.ts` and `tests/unit/passcode-validation.test.ts` (session rows now carry `course_id`). One fix along the way: `tsc` caught the new required `course_id` missing from the passcode-validation test fake — fixed, re-ran green.
- **Not verified live.** The `course_students` migration has NOT been applied — the owner must run `~/workspace/your_files/uniattend-migration-course-students.sql` in the Supabase SQL Editor first; until then the Students view shows a load error (the table does not exist). The `attendance-submit` Edge Function has NOT been redeployed yet — the roster check only goes live after a redeploy with the owner's Supabase token. The desktop look was checked by CSS review only, no screenshot.

## v0.8.3 — 2026-11-17 — Premium email for contact reports (owner: reports should arrive in his email)

- **New Edge Function `contact-notify` (Job 1).** `POST { reportId }` re-reads the report row server-side by id (the client is never trusted for name / email / message) and sends one premium email via Resend: from `Qovu <onboarding@resend.dev>` (Resend free-tier sender, no custom domain yet), to `mustaphaabdulsalam1666@gmail.com` (or the `CONTACT_REPORT_EMAIL` secret when set), subject `New Qovu report: <Report a problem | Question | Feedback>`. The email is premium HTML + a plain-text part: 600px centred container, white background, ink text, one accent blue, header with the PNG Qovu logo and wordmark, an accent-blue topic badge, the reporter's name and email, the message in a canvas `#f5f5f7` box, the received time, and a small footer ("Sent from Qovu — Attendance, verified."). The header image is the PNG logo (`https://uniattend-x.vercel.app/apple-touch-icon.png`) — Gmail and most email clients do NOT render SVG images, so `logo.svg` is never used. ALL user content is escaped before it goes into the HTML, so a report containing markup arrives as harmless text. Guards: bad input → `invalid_request`, missing `RESEND_API_KEY` → `not_configured` (no stack trace), unknown report → `not_found`, reports older than 10 minutes → `report_too_old` (410, nothing sent), plus a best-effort per-instance one-email-per-report-id dedup (a replay returns the original Resend id with `duplicate: true`). Success returns `{ ok: true, sent: true, id }`. New: `supabase/functions/contact-notify/index.ts`, `supabase/functions/contact-notify/email.ts` (pure, testable module — no imports, no Deno, no network).
- **Contact form wired (Job 2).** After a report saves, `/contact` calls `contact-notify` with ONLY the new report's id (`notifyContactReport` in `src/lib/edgeFunctions.ts`, same pattern as the other function calls). The report id is generated client-side (a random UUID) and included in the insert, because there is deliberately no public SELECT policy on `contact_reports` and the client cannot read the id back. The email is fire-and-forget and must NEVER fail the report: if the function is unreachable, errors, or the email fails, the report stays saved and the user still sees the normal success message; the outcome is only logged to the console.
- **Tests + docs (Job 3).** 306 passing (was 289), 29 files. New: `tests/unit/contact-notify.test.ts` (17 tests: subject lines per topic, from/to addresses, PNG logo present and no `.svg` anywhere in the HTML, escaping — a `<script>` / `<img onerror>` message arrives escaped, topic labels, the 10-minute freshness rule including the exact boundary and clock skew, report-id validation). Docs: `docs/API_CONTRACTS.md` (new `contact-notify` section) and `supabase/functions/README.md` updated. No schema change, no migration. The 7 s splash, landing page, My Lecture Plan, signup, student `/submit` flow and all attendance/security logic are untouched.
- **Not verified live.** The function is NOT deployed yet — deployment needs the owner's Supabase access token, which the builder does not have. The live email send is unverified until deployment + a real test report to the owner's inbox. The form wiring (fire-and-forget call) is verified by build + preview only — there is no DOM event-testing library in this workspace, so no submit-flow test exists for it.

## v0.8.2 — 2026-11-17 — Landing page rebuilt properly, Contact / Privacy / Terms (owner feedback on v0.8.1)

- **Landing page rebuilt for real (Job 1, owner feedback: the v0.8.1 page was not beautiful and not how an Apple landing page is).** A true scroll story: slim sticky top bar (Qovu mark left, Sign in / Create account right); one big hero — very large "Attendance, verified." headline, one plain sentence, the two buttons, and the lecturer-and-QR cartoon enlarged; then three sections, one idea each, alternating white and canvas with generous air — "Show the code." (project the QR or read out the 6-digit code), "Only the hall counts." (30 m location check, one device per student), "Your week, planned." (My Lecture Plan, one tap to a live session) — each with a huge headline, one short sentence, and one small hand-built flat SVG cartoon. **Cartoons animate on scroll:** each section fades in with a slight rise via a small `useInView` hook (IntersectionObserver); content is visible by default and simply appears under reduced motion or if the observer fails, so nothing can ever be hidden. Four visuals total (hero + one per section), ink line art with exactly one accent-blue element each, no gradients, no extra colours. A short closing call to action, then a real footer with Contact, Privacy Policy and Terms & Conditions links. The old "How it works" grid and features strip are gone. The 7 s splash is untouched.
- **Contact us / Report a problem — a real page and a real form (Job 2).** New public route `/contact`: name, email, what it is about (Report a problem / Question / Feedback), message. On submit the report is saved to a new `contact_reports` table in Supabase (migration `20261117040000_contact_reports.sql`; copy for the owner at `~/workspace/your_files/uniattend-contact-reports.sql`). RLS allows anonymous INSERT only — there is deliberately no public SELECT, so nobody can read other people's reports from the client; the owner reads them in the Supabase dashboard. There is no support email address anywhere: this form and that table ARE the contact channel. Until the migration is applied the form shows a plain error, never a fake success.
- **Privacy Policy and Terms & Conditions — real pages, real content (Job 3).** New public routes `/privacy` and `/terms`, written in plain honest words from what Qovu actually does (docs/SECURITY_MODEL.md): what is collected (lecturer name/email; student registration numbers only, no student accounts; lecturer + student location for the 30 m check; a hashed device fingerprint, never raw device details; headcounts; contact reports), why (attendance verification only), who sees it (only the owning lecturer — data is isolated per lecturer), retention, no selling, no analytics or advertising trackers, honest limits (GPS can be faked, indoor drift, a mismatch flags review — never automatic fraud). Terms cover lecturer responsibilities (activate inside the hall, honest headcount, keep your account safe), student rules (one device per registration number, location must be on), finalised records staying read-only with audit logs, and acceptable use. Both pages share one simple layout (back link, title, last-updated date 17 November 2026, sections). The sign-in and sign-up screens now link to them in small text under the form ("By continuing, you agree to the Terms and Privacy Policy").
- **Tests:** 289 passing (was 264), 28 files. New: `tests/unit/useInView.test.ts` (reveal safety: visible by default, no observer / reduced motion), `tests/unit/contact.test.ts` (form validation, three topics), `tests/unit/legal.test.ts` (privacy, terms and contact render with real content, no lorem/placeholders); updated: `tests/unit/landing.test.ts` (scroll story, footer links, four cartoons, no filler), `tests/unit/auth-routes.test.ts` (/contact, /privacy, /terms).
- **Not verified live.** The `contact_reports` migration has NOT been applied — the owner must run `~/workspace/your_files/uniattend-contact-reports.sql` in the Supabase SQL Editor first; until then the contact form shows a plain error. The desktop look was checked by CSS review only — no visual screenshot is possible in this environment. The scroll animations are verified by unit test + code review, not by real scrolling.

## v0.8.1 — 2026-11-17 — Longer splash, rebuilt landing page (owner feedback on v0.7.0)

- **Splash now ~7 seconds (Job 1, owner feedback: 1.3 s was too short to
  read the name).** The Q mark draws in (ring, then tail, then the
  accent dot), the "Qovu" wordmark fades in and stays on screen for
  the rest of the animation, and the screen fades away at 7 s —
  inside the owner's 6-to-10-second rule. A tap or click anywhere
  skips it at once, the Escape key skips it too, and a small "Tap
  anywhere to continue" hint appears under the name. `prefers-reduced-motion`
  still skips it entirely, and the CSS end-state stays
  `visibility: hidden`, so the splash can never trap the page even
  if its timer fails. Changed: `src/lib/splash.ts` (duration
  1300 → 7000 ms, new pure `isSplashSkipKey`), `src/components/brand/LogoSplash.tsx`
  (click + Escape skip with a once-guard), `src/styles/globals.css`
  (retimed keyframes), `src/App.tsx` (comment).
- **Landing page rebuilt, Apple level (Job 2, owner feedback: the
  v0.7.0 page looked ugly and scattered).** One centred hero — big
  Qovu mark, "Attendance, verified.", one plain sentence, Create
  account / Sign in — then one small hand-built flat SVG cartoon
  (a lecturer holding up the QR, two students scanning it; ink
  line art with a single accent-blue square, no gradients, no extra
  colours), a short centred "How it works" in 3 steps, and a single
  quiet features strip ("30 m location check · One device per
  student · Headcount cross-check"). The old three-column features
  section and its filler copy are gone. New:
  `src/features/landing/LandingIllustration.tsx`; rebuilt:
  `src/features/landing/LandingPage.tsx`. Logged-in lecturers still
  skip the landing page straight to the dashboard; `/submit` and
  `/?submit=...` routing is untouched.
- **Tests:** 264 passing (was 257), 25 files. New/updated:
  `tests/unit/splash.test.ts` (7 s inside the 6–10 s rule, Escape
  is the only skip key, splash renders mark + name + skip hint),
  `tests/unit/landing.test.ts` (one hero heading, both buttons,
  three steps, one features strip, one illustration SVG with a
  single accent-blue square, no gradients).
- **Not verified live.** The desktop look of the rebuilt landing
  page was checked by CSS review only — no visual screenshot is
  possible in this environment. The click/Escape skip behaviour is
  covered by the pure key helper test plus code review (no DOM
  event-testing library is installed). My Lecture Plan, the student
  /submit flow, QR links, sign-up and all attendance/security
  logic are untouched.

## v0.8.0 — 2026-11-17 — My Lecture Plan (weekly timetable, one-tap sessions)

- **Why (Phase 1–2).** In Nigerian universities a lecturer teaches
  across departments and levels, each with their own plan. My Lecture
  Plan gives every lecturer their own weekly timetable (Monday to
  Saturday) and one tap turns a planned lecture into a live session —
  no re-entering course, date and time every week. Each lecturer sees
  only their own plan.
- **Data model (Phase 1).** New migration
  `supabase/migrations/20261117030000_lecture_plans.sql` (user-facing
  copy: `~/workspace/your_files/uniattend-migration-lecture-plans.sql`
  — run it in the Supabase SQL Editor; the migration has NOT been
  applied live yet). Table `lecture_plans`: lecturer, course, weekday
  1–6, start time, optional end time (CHECK: after start time),
  optional free-text room (≤ 80 chars), unique
  `(lecturer, course, day, start_time)` so the same lecture cannot be
  planned twice. RLS: own rows only for select/update/delete; NO
  direct insert policy.
- **Server-side ownership (Phase 2).** New SECURITY DEFINER RPC
  `create_lecture_plan` (same pattern as `create_lecturer_course`):
  resolves the lecturer from the auth session, validates day/time/
  room server-side, refuses any course the caller is not assigned to
  (`course_not_assigned`), maps duplicates to
  `lecture_plan_duplicate`. The update policy's WITH CHECK also
  re-verifies course ownership, so an entry can never be repointed
  at someone else's course. Cascade decision: deleting a course
  deletes its plan entries (a plan entry is meaningless without its
  course).
- **My Plan screen (Phase 3).** New nav entry "My Lecture Plan"
  (desktop sidebar after My Courses; mobile More sheet — 8 sections
  now, tab bar unchanged). Weekly view Mon–Sat with plain cards
  (time, course code + title, department, level, room), add/edit
  form (one of my courses, day, start/end time, room), two-tap
  delete, empty state in plain words, `LecturePlanSkeleton` while
  loading. New: `src/features/plan/LecturePlanScreen.tsx`,
  `src/features/plan/LecturePlanForm.tsx`, `src/lib/lecturePlan.ts`
  (weekday math, validation, grouping, plan→session mapping).
- **One tap to a live session (Phase 4).** "Start session" on a plan
  entry creates a Draft via the shared `createDraftSession`
  (`src/lib/sessionCreation.ts`, extracted from `SessionForm` — the
  form now uses it too, and `SessionList` uses the same select
  constant, so a created session opens without a second query):
  date = next occurrence of the entry's weekday (today when it is
  today, never a past date), start time from the plan, week suggested
  from the course semester (else 1), title = course title. AppShell
  hands the created draft to `SessionWorkspace`, which opens it
  straight into the monitor to review the headcount and activate.
- **Tests:** 257 passing (was 229), 24 files. New:
  `tests/unit/lecture-plan.test.ts` (23 tests: weekday math incl.
  Sunday→Monday, validation incl. end-after-start, grouping,
  plan→session mapping incl. next-week dates and week fallback),
  `tests/unit/session-creation.test.ts` (4 tests: insert payload,
  title trim, error paths). Navigation + skeleton tests updated for
  the 8th section.
- **Docs:** `docs/DATABASE_SCHEMA.md` (lecture_plans table + RLS
  note), README nav count 7 → 8.
- **Still not verified:** the migration has NOT been applied to a
  live Supabase project — run
  `~/workspace/your_files/uniattend-migration-lecture-plans.sql` in
  the SQL Editor first, then confirm `create_lecture_plan` exists;
  until then the My Plan screen will show a load error, and "Start
  session" cannot work. No live browser test of the screen yet.

## v0.7.0 — 2026-11-17 — Landing page, logo splash, lecturer sign-up, dashboard skeletons, desktop polish

- **Logo splash on load (Phase A).** Opening any Qovu link first plays
  a short premium intro: full-screen canvas white, the Q mark draws
  itself in (ring, then tail, then the accent-blue dot), the "Qovu"
  wordmark fades in, and the screen fades into the page — 1.3 s
  total. The idea only is borrowed from sites like Stake (logo
  animation first, then the page); the look stays light and
  Apple-minimal, never their dark casino style. `prefers-reduced-motion`
  skips it entirely, and the CSS end-state is `visibility: hidden`,
  so the splash can never trap the page even if its timer fails.
  New: `src/components/brand/LogoSplash.tsx`, `src/lib/splash.ts`,
  keyframes in `src/styles/globals.css`, wired in `src/App.tsx`.
- **Public landing page (Phase B).** Logged-out visitors at `/` now see
  a landing page instead of the bare sign-in box: hero with the Qovu
  mark and "Attendance, verified." tagline, plain words on what Qovu
  does, "How it works" in three short steps (lecturer starts a
  session, students mark themselves present, Qovu checks they are
  really there), a minimal three-item features section (30 m location
  check, one device per student, headcount cross-check), "Create
  account" and "Sign in" buttons, and a minimal footer. Logged-in
  lecturers skip it and go straight to the dashboard. Routing is a
  tiny path router (`src/lib/authRoutes.ts`: `/` landing,
  `/signin`, `/signup`, back button works); `/submit` and
  `?submit=...` are decided first by the existing `getSubmitRoute`
  and work exactly as before. New: `src/features/landing/LandingPage.tsx`.
- **Lecturer sign-up (Phase C).** New sign-up page at `/signup`: full
  name, email, password, confirm password, with plain inline client
  validation (valid email, password at least 8 characters with a
  letter and a number, passwords match — `src/lib/signupValidation.ts`).
  On submit: Supabase Auth `signUp` with the name as user metadata,
  then the lecturer profile row is created for the new user
  (`src/features/authentication/lecturerProfile.ts`). No migration was
  needed: the existing `lecturer_profiles_own` RLS policy (migration
  20261115000000) is `FOR ALL` with `user_id = auth.uid()`, so an
  authenticated user may already insert exactly their own row — never
  anyone else's, no service-role key. Email confirmation is currently
  OFF, so sign-up normally returns a session at once and the lecturer
  lands on the dashboard; if confirmation is ever switched back on,
  the form says to check email, and the profile row is created on the
  first sign-in instead (SignInForm now calls the same helper, best
  effort, never blocking sign-in). Sign-in and sign-up link to each
  other. Open registration for now — invite-only is possible later.
- **Skeleton loading on the dashboard (Phase D).** Overview, Courses
  and Sessions list views now show skeleton placeholders (grey blocks
  in the shape of the real content, calm opacity pulse) instead of
  spinners or blank space. New: `src/components/ui/skeleton.tsx`
  (`OverviewSkeleton`, `CourseListSkeleton`, `SessionListSkeleton`,
  `SessionWorkspaceSkeleton`); the four loading branches in
  `Overview.tsx`, `CourseList.tsx`, `SessionWorkspace.tsx` and
  `SessionList.tsx` render them. No gradients — the pulse is opacity
  only, per the design system. The auth-loading spinner in AppShell
  is untouched.
- **Desktop polish (Phase E).** Desktop layout only, mobile tab bar
  unchanged: the dashboard header is now sticky with a little more
  breathing room, main content has more top/bottom air on desktop
  (`md:py-8`), sidebar brand spacing and nav rhythm loosened
  slightly. No layout rebuild, no new colours, no gradients.
- **Tests.** 229/229 green (was 211/211): splash timing (2),
  auth routing (3), sign-up validation + profile-row builder (8),
  skeleton presence via server render (5). Build green.
- **Not verified live.** The sign-up flow (including the
  email-confirmation-off behaviour) was verified only by unit tests
  and the build — no live Supabase sign-up was performed in this
  slice. The 1280px/1440px desktop polish was checked by CSS review
  only, not by a visual screenshot.

## v0.6.0 — 2026-11-17 — The product is now Qovu: hand-built logo, favicon, in-app brand

- **New name: Qovu (product-owner decision 2026-11-17).** The attendance
  product's global name is Qovu — 4 letters, invented, checked free of
  any company using it (the only hit is a Fijian surname). The repo
  (`sabeerhub/UniAttend`), the Vercel project (`uniattend-x`) and the
  Supabase project are NOT renamed — those are owner actions. The live
  URL is unchanged.
- **Logo, hand-built, not AI slop.** The mark is a plain Q drawn by hand
  in SVG: one circle, one short tail, and a single accent-blue dot at
  its centre — present, here, checked in. Ink `#111111`, one accent
  `#0071e3` used exactly once (the dot), no gradients, no shadows, no
  clip-art, no generic checkmark-in-a-circle. The ring and tail stay
  readable at 16 px favicon size. The wordmark is just "Qovu" in the
  system font, ink, next to the mark.
- **Files.** `public/favicon.svg` (mark only; the ink strokes switch to
  white under `prefers-color-scheme: dark`), `public/logo.svg` (mark +
  "Qovu" horizontal lockup), `public/apple-touch-icon.png` (180×180,
  rendered from the same mark geometry — no converter was available on
  the build machine, so it was rasterised with a small stdlib-only
  Python script and its pixels verified: white corners, accent-blue
  centre dot, ink ring and tail). `index.html` links the favicon and
  the touch icon and titles the page "Qovu — Attendance, verified".
- **In-app brand.** New shared `src/components/brand/QovuBrand.tsx`
  (mark from `/favicon.svg` — one source of truth for the geometry —
  plus the "Qovu" wordmark) replaces the "UniAttend" text brand in the
  lecturer sign-in / not-configured screens (`AppShell.tsx`), the
  desktop sidebar (`Sidebar.tsx`), and the student submission pages
  (`SubmitAttendance.tsx`, `SubmitEntry.tsx`); the location-permission
  copy now says Qovu. Layout, spacing and colours are unchanged.
- **Deliberately untouched.** Docs and the spec still say UniAttend
  (no doc rewrites in this slice); the canvas text in
  `src/lib/deviceFingerprint.ts` still reads "UniAttend device check"
  — it feeds the device hash, so changing it would change every
  device's fingerprint; the package/repo names are unchanged.
- Client: `public/favicon.svg`, `public/logo.svg`,
  `public/apple-touch-icon.png`, `src/components/brand/QovuBrand.tsx`
  (new), `index.html`, `src/app/AppShell.tsx`,
  `src/components/layout/Sidebar.tsx`,
  `src/features/submission/SubmitAttendance.tsx`,
  `src/features/submission/SubmitEntry.tsx`,
  `src/components/ui/location-permission.tsx`. No migration, no Edge
  Function change.

## v0.5.5 — 2026-11-16 — The /submit page now checks the code straight away

- **Code checked the moment the student taps Continue (v0.5.5, product-owner
  correction of a real v0.5.4 mistake).** In v0.5.4 the entry page only
  checked the code's *format* (six digits) and did not verify whether it
  was the right code until the final submission — a wrong code sailed
  through to the registration-number form and only failed at the end.
  Now the page asks the server first and shows a "Checking code…"
  state: a right code continues to the attendance form; a wrong code
  stays on the code screen with "That code is not right. Check the code
  your lecturer is showing and try again." The QR-link flow
  (`?submit=<sessionId>&token=<token>`) is untouched.
- **Validate-only action (server, `attendance-submit`).** `POST
  { action: 'validate', passcode }` resolves the passcode exactly as a
  submission does — exactly one ACTIVE session, same token-expiry window,
  and a lecturer anchor present (a session with no anchor refuses
  submissions, so its code must not validate as "correct") — and answers
  valid/invalid only: never a session id, a course name, or any detail,
  and never how many sessions matched. The full submission still
  re-verifies everything (session, expiry, location, device, duplicate)
  at submit time; validation is not authorization.
- **Brute-force guard.** A validate call is an oracle for a 6-digit
  code, so it is rate-limited strictly and separately from submissions:
  60 attempts per client IP per minute, plus a 2000-per-minute global
  cap. The per-IP number is set above a single student's honest use
  on purpose: a whole lecture hall on shared campus WiFi shares one
  public IP, so 30/min could block honest students who mistype. It
  stays safe because a code lives only 5 minutes — at most ~300
  guesses per code lifetime per IP out of 900,000 possible codes —
  and the global cap stays as flood protection. Over the limit
  answers 429 `rate_limited`. Like the submission limiter it is
  in-memory per function instance (best-effort, resets when the
  instance is recycled); a managed limiter in front of the function
  remains the production-grade answer.
- Client: `src/features/submission/SubmitEntry.tsx` (checks the code on
  Continue), `src/lib/edgeFunctions.ts` (`validatePasscode`),
  `src/lib/submission.ts` (`mapPasscodeValidation` — the pure
  advance/stay decision, tested); server:
  `supabase/functions/attendance-submit/index.ts` (`validate` branch),
  `supabase/functions/attendance-submit/resolveSession.ts`
  (`validatePasscodeEntry`, `isTokenWindowLive`),
  `supabase/functions/attendance-submit/validateRateLimit.ts` (new).
  No migration; the 30 m radius, the token-expiry rules and all
  location/device rules are unchanged.

## v0.5.4 — 2026-11-16 — Students without a camera can submit at /submit with the 6-digit code

- **Passcode entry page (v0.5.4, product-owner request: a student who cannot
  scan the QR code should be able to go to `/submit`, type the code, and
  submit attendance).** Opening `/submit` with no session in the URL now
  shows a simple page — "Enter the code your lecturer is showing" — with a
  6-digit passcode field and a Continue button. After the code, the existing
  attendance form appears (registration number, then the same location +
  device checks as the QR path). The QR-link flow
  (`?submit=<sessionId>&token=<token>`) is untouched.
- **Passcode-only session resolution (server, `attendance-submit`).** The
  function already verified a passcode, but only after the session was
  identified by `sessionId` from the URL — a student with only the code
  could not reach a session. Now `sessionId` may be omitted when a passcode
  is supplied: the server finds the session by SHA-256(passcode) among
  ACTIVE sessions. Exactly one match proceeds with every existing check
  unchanged (expiry, location anchor/radius/accuracy, device binding,
  duplicate, headcount flag, rate limit). Zero matches or more than one
  match is rejected as `invalid_token` — the caller is never told how many
  matched — and a passcode is never accepted for a Draft, Closed,
  Finalized or Archived session. The client sends no `sessionId` in this
  flow and uses an attempt-scoped idempotency key (the stable
  per-(session, student) key needs a session id); a retry is still
  deduplicated server-side by the unique constraint on
  (session_id, registration_number).
- **Honest notes.** The code is checked for format on the entry page and
  verified server-side at submission — there is no separate "does this
  code exist" check before the form, because no such endpoint exists and
  none was added. *(Superseded in v0.5.5: the validate action now exists
  and the entry page checks the code on Continue.)* The entry page
  therefore reports a wrong code the same way the existing passcode path
  does. There is no index on
  `passcode_hash`, so the lookup scans `attendance_sessions` (one row per
  lecture session — small); no migration was added for this slice.
- Client: `src/features/submission/SubmitEntry.tsx` (new),
  `src/features/submission/SubmitAttendance.tsx` (optional `passcode` prop,
  session-optional submit), `src/app/AppShell.tsx` (routes via
  `getSubmitRoute`), `src/lib/edgeFunctions.ts` (`getSubmitRoute`,
  optional `sessionId` in `SubmitAttendanceInput`), `src/lib/qr.ts`
  (`isValidPasscode`); server: `supabase/functions/attendance-submit/index.ts`
  (passcode-only resolution) + `resolveSession.ts` (new, dependency-free
  resolver); tests: `tests/unit/submit-route.test.ts` (new),
  `tests/unit/passcode-resolution.test.ts` (new), `tests/unit/qr.test.ts`,
  `tests/integration/edge-functions.test.ts`.

## v0.5.3 — 2026-11-16 — Old submission links no longer show "This page doesn't exist"

- **SPA rewrite added (v0.5.3, product-owner report: an old submission link
  `https://uniattend-x.vercel.app/submit?submit=<sessionId>&token=<token>`
  returned Vercel 404 NOT_FOUND).** v0.5.2 fixed new links to use the app root,
  but QR codes and links already out in the world still point at `/submit` —
  and with no SPA rewrite, the host had no file at that path, so it answered
  404. The new `vercel.json` at the project root rewrites every path to
  `index.html`, so old `/submit?...` links now open the app and AppShell reads
  the session and token from the query string, exactly as it does on the root
  path. The app has no Vercel server-side routes of its own (the backend is
  Supabase Edge Functions), and real static files such as JS/CSS assets are
  still served directly, so the main page and assets are unaffected. Note: a
  token on an old link may still be expired, and a session created before
  v0.5.0 may still lack a location anchor — a fresh session is still the
  recommended test path.
- Config: `vercel.json` (new, SPA fallback rewrite).

## v0.5.2 — 2026-11-16 — QR codes now open the attendance page when scanned

- **QR code content fixed (v0.5.2, product-owner report: scanning the QR showed
  raw text instead of opening attendance).** The QR used to encode a JSON
  payload (`{"v":1,"sessionId":...,"token":...}`), and a phone camera only
  opens a QR code when it contains a URL — so phones displayed the raw data
  text instead of the attendance page. The QR now encodes the public
  submission URL itself (`https://uniattend-x.vercel.app/?submit=<sessionId>&token=<token>`).
  The URL is at the app root on purpose: this repo has no SPA rewrite, so a
  `/submit` path would 404 on the host, while `/` always serves the app and
  AppShell already reads the query string there. The QR image and the
  displayed "Submission link" text are now built from the same single URL, so
  the two can never disagree again. The old JSON payload parser
  (`parseQrPayload`) is removed as dead code — nothing used it except its own
  tests. Token, passcode, expiry, location and device rules are untouched.
- Client: `src/lib/qr.ts` (`buildQrPayload` now takes the origin and returns
  the submission URL; `buildSubmitUrl` builds the root-path URL),
  `src/features/attendance/QrDisplay.tsx` (one URL built once, used for the
  QR and the link text); tests: `tests/unit/qr.test.ts` (QR content is a URL
  on the given origin, token round-trips, URL-unsafe token characters
  survive); docs: `docs/API_CONTRACTS.md` (QR payload is a submission URL,
  not JSON).

## v0.5.1 — 2026-11-16 — Location capture that works indoors: longer fix + explicit permission step

- **Location capture fixed (v0.5.1, product-owner report: activation failed with the
  location-required error even with location services on).** The old capture was one
  high-accuracy attempt with a 10 s timeout — a GPS fix indoors routinely takes longer
  than 10 s or fails, so activation was refused even when location was on. Capture is
  now two-stage: high accuracy for 30 s, then, only on a timeout or an unavailable
  position, a network-based fix for 15 s (cached fixes up to 30 s old accepted). A
  denied permission still fails fast with no retry. The 30 m radius and the 100 m
  accuracy cap are unchanged, and the mandatory-location rules are unchanged: no
  location, no activation and no submission.
- **Explicit permission step.** Before capturing, the app checks the permission state
  with `navigator.permissions` where the browser has it. If location is denied for
  this site, the app does not call `getCurrentPosition` again — a denied permission
  never re-prompts — and instead shows a blocked panel with plain re-allow steps for
  Chrome (address-bar tune/lock icon → Site settings → Location → Allow) and Safari
  (aA icon → Website Settings → Location → Allow), plus a "Try again" button that
  re-checks the permission. If the state is 'prompt' or 'granted', an "Allow location
  to continue" button triggers the capture from an explicit tap so the browser shows
  its prompt reliably. Without a Permissions API the app goes straight to the capture.
  A website cannot force the browser to re-show the prompt after a denial and cannot
  switch on OS location services — the in-app panel + instructions is the correct
  mechanism.
- **Visible locating state.** Activation (monitor and session list) and student
  submission now show "Finding your location…" while the capture runs, instead of
  silence followed by an error.
- Client: `src/lib/geo.ts` (two-stage `requestDeviceLocation`, `queryLocationPermission`,
  `nextLocationStep`); new `src/components/ui/location-permission.tsx`
  (`LocationBlockedPanel`, `LocationAllowPanel`); `SessionMonitor` / `SessionList` /
  `SubmitAttendance` route location through the permission gate. No Edge Function
  changes, no migration, no schema change.
- Tests: `tests/unit/geo.test.ts` — stage-1 success, timeout/unavailable falling back
  to the network fix, denial failing fast with no retry, both stages failing, and
  permission-state branching (denied → blocked, prompt/granted → ask, no Permissions
  API → straight to capture).

## v0.5.0 — 2026-11-16 — Smart verification: lecturer-anchored location, device binding, headcount confirm

- **Lecturer-anchored location (Phase 4 slice 1, product-owner decisions 2026-11-16).**
  When a session is activated, the lecturer's device location is captured in the browser and
  stored on the session as the anchor. Every student submission must carry the student's
  device coordinates — a submission without a location is refused, with no fallback — and
  the `attendance-submit` Edge Function checks server-side (Haversine) that the student is
  within the session's radius of the anchor. **Radius is 30 metres** (owner's rule: if the
  student and the lecturer are in the same location and the distance is not above 30 m the
  student is eligible; above 30 m the submission is rejected). A reported accuracy worse
  than 100 m is refused as too imprecise. The check applies identically to the QR-token
  path and the passcode path; client-side distance math is display-only. Sessions activated
  before v0.5.0 have no anchor and refuse submissions until closed and reopened. An
  activation without a usable lecturer location is refused (`anchor_required`) — no silent
  fallback. The monitor shows the anchor state after activation (captured time, accuracy,
  radius).
- **Device binding (Phase 4 slice 1).** The submission page computes a device fingerprint
  (screen, user agent, timezone, hardware, canvas — hashed with SHA-256; only the hash
  ever leaves the phone) and sends it with every submission. Server-side, the first
  submission binds a device to one registration number (`device_registrations`, unique on
  the hash); a later submission from the same device for a different number is refused
  (`device_bound_to_another_student`), and one device may submit once per session (partial
  unique index on `(session_id, device_fingerprint_hash)`). A per-browser localStorage flag
  is a UX hint only — the server enforces. Manual attendance stays lecturer-attested, with
  no location/device checks, audit-logged as before.
- **Headcount confirmed at activation.** The headcount was only an expected number entered
  at session creation; the lecturer counts real bodies in the hall just before projecting
  the QR. The monitor now shows a "Physical headcount — confirm now" field when starting
  (or reopening) a session, prefilled with the stored count, saved to the session with the
  activation call. When verified + manual submissions exceed the confirmed headcount the
  monitor shows a review flag ("Submissions exceed the physical headcount — review") —
  display only, never automatic fraud, per the spec rule.
- **Projector QR.** `QrDisplay` gains a fullscreen projector view (large high-contrast QR
  + big passcode, minimal chrome, Esc to close) so the code reads from the back of the hall.
  The QR is now rendered at 560 px for a crisp projection.
- **Submission rate limit raised (Phase 4 addition).** `attendance-submit` went from 60 to
  **300 submissions per session per minute**: a full Nigerian lecture hall scanning at once
  must not hit the limiter. Still the same in-memory best-effort guard, not a distributed
  limiter.
- **Honest limits, stated in `docs/SECURITY_MODEL.md`:** GPS can be spoofed with
  mock-location apps, indoor GPS drifts 10–20 m, and a fingerprint is a hashed deterrent,
  not a proof of identity. Location + device checks verify the phone, not the person;
  they are mitigations, not guarantees. No facial liveness in this slice (spec: only after
  a privacy/feasibility review). No student registration or accounts were added.
- New migration `supabase/migrations/20261116020000_smart_verification.sql` (existing
  migrations untouched): anchor columns + `location_radius_meters` (default 30) on
  `attendance_sessions`; `device_fingerprint_hash` on `attendance_records` + partial unique
  index; new `device_registrations` table (RLS on, no policies — service role only).
- Client: new pure `src/lib/geo.ts` (Haversine, radius/accuracy rules, Geolocation wrapper)
  and `src/lib/deviceFingerprint.ts` (stable fingerprint + SHA-256, injectable for tests,
  localStorage flag helpers); `src/lib/edgeFunctions.ts` payloads carry the anchor,
  headcount, coordinates and fingerprint; `SessionMonitor` / `SessionList` capture the
  lecturer location before activation; `SubmitAttendance` blocks without location or
  fingerprint and maps the new server error codes to plain language.
- Tests: `tests/unit/geo.test.ts` (Haversine known distances, radius/accuracy rules),
  `tests/unit/deviceFingerprint.test.ts` (hash stability, known SHA-256 vector,
  no-window-at-import), `tests/unit/submission.test.ts` (headcount-confirm parsing),
  `tests/integration/edge-functions.test.ts` (anchor + headcount sent on activation,
  location + fingerprint sent on submission).

## v0.4.1 — 2026-11-16 — Lecturer sets lecture date, start time and week freely

- **Session creation unblocked (spec change, product-owner decision 2026-11-16).**
  The lecturer now assigns the lecture date AND start time himself,
  and the semester date range no longer blocks or rejects a session.
  This overrides spec §6 (week validated against the academic
  calendar): a lecture date outside the semester dates is allowed,
  and the chosen week (1–15) need not match the week the date falls
  in. The live semester dates were stale example data (First
  Semester 2025-09-01 → 2026-01-31), so every date was being
  rejected; the fix is the rule change, not new semester dates.
- New migration `supabase/migrations/20261116010000_session_start_time.sql`
  (existing migrations untouched): `attendance_sessions.start_time`
  (`time`, nullable so existing sessions are unaffected).
- Client: the session form gains a required "Lecture start time"
  (`type="time"`, 24-hour HH:MM, validated in `src/lib/sessionForm.ts`)
  next to the lecture date, and sends `start_time` in the insert
  payload. When the picked date falls inside the semester, the
  derived week is suggested in the week select (still
  lecturer-editable); when it falls outside, there is no suggestion
  and the chosen week stands. The semester date-range line under the
  selected course is removed (only academic session + semester name
  remain). `validateLectureDate` stays in `src/lib/calendar.ts` as a
  tested pure utility for the academic calendar; it no longer gates
  session creation.
- `src/types/database.ts`: `AttendanceSession` gains
  `start_time: string | null`.
- Tests: `tests/unit/session-form-validation.test.ts` rewritten for
  the new behaviour (out-of-semester date valid, week/date mismatch
  valid, missing/invalid start time rejected) plus tests for
  `isValidStartTime` and `suggestedWeekForLectureDate`.

## v0.4.0 — 2026-11-16 — Lecturer-created courses + Apple-style mobile navigation

- **Lecturer-created courses (spec change, product-owner decision 2026-11-16).**
  Lecturers can now create a course from My Courses: department,
  semester, code, title, level, credit units. This overrides the
  Lecturer Dashboard spec v1.0 rule that courses are
  admin-controlled. Creating a course also creates the lecturer's
  own assignment to it, so the new course appears immediately.
- New migration `supabase/migrations/20261116000000_lecturer_course_create.sql`
  (existing migrations untouched): a `SECURITY DEFINER` RPC,
  `create_lecturer_course(...)`, that resolves the caller's profile
  from `auth.uid()`, validates everything server-side (department
  and semester exist; code/title/level/credit-unit rules; the
  unique `(department_id, code, semester_id)` rule with a clean
  duplicate error), and inserts the course and the assignment
  atomically. Executable by `authenticated` only. No direct client
  insert policy on `courses` or `lecturer_assignments`.
- The same migration loosens READ policies so any signed-in lecturer
  can read reference data for the form's pickers: `departments`,
  `semesters`, `academic_sessions`, `faculties`, `universities`.
  Attendance data keeps the assignment-based policies.
- Client: new pure `src/lib/courseForm.ts` (validation, RPC call,
  server-error mapping), new `CourseForm` component with
  loading/empty/error/success states (honest empty state when no
  departments or semesters exist yet — no invented options), new
  `useCourseReferenceData` hook, and a "New course" button on My
  Courses with list refresh on success. `useAssignments` takes an
  optional `refreshKey` (default 0; existing callers unchanged).
- **Mobile navigation (Apple-style).** The horizontal scrolling pill
  row is replaced by an iOS-style bottom tab bar (mobile only):
  Overview, Courses, Sessions, History, plus a "More" tab opening a
  bottom sheet with My Departments, Reports & Exports, Profile &
  Settings. Lucide icons + labels (never icons-only), accent-blue
  active state, white background, 1px top border, safe-area bottom
  padding; Escape/backdrop/Cancel close the sheet. Desktop sidebar
  unchanged. AppShell adds bottom padding so the bar never covers
  content. Navigation grouping is pure and tested
  (`src/lib/navigation.ts`).
- Tests: 25 new tests (course-form validation, error mapping,
  mocked-RPC create, navigation grouping); 124 tests total, all
  passing. `tsc -b` + vite build green. Note: the bundle passed
  500 kB minified (502.83 kB) with the first lucide-react imports,
  so vite now prints its chunk-size warning; the extra weight is
  the six tab/sheet icons plus the new code.
- **Not verified live:** the new migration has not been applied to
  the Supabase project (SQL Editor run needed), and the
  `create_lecturer_course` RPC has not been executed against a live
  database. The form's pickers only have options once departments
  and semesters exist (seed or admin setup).

## v0.3.1 — 2026-11-15 — Environment variables hidden from the repo

- Removed `.env.example` from the project entirely (no env file of any kind in the repo).
- Removed environment-variable names and `.env` instructions from all user-facing messages, README and docs. Connection values now live only in the deployment dashboard, never in this repo.
- The only remaining references are the unavoidable code reads: `src/lib/supabase.ts` and `src/types` (`vite-env.d.ts`) name the two connection keys so the app can read them at runtime (names only, never values), and the server-only Edge Function helper reads Supabase's own server-side names. No values exist anywhere in the repo.

## v0.3.0 — 2026-11-15 — Phase 2 attendance operations complete

- QR tokens + classroom passcodes: new pure `src/lib/qr.ts`
  (`generateQrToken` via `crypto.getRandomValues`, never
  `Math.random`; 6-digit passcodes; `isTokenExpired` /
  `tokenRemainingSeconds` display-only helpers; QR payload +
  submission URL builders), tested. `qrcode` (+ `@types/qrcode`)
  installed for rendering.
- New migration `supabase/migrations/20261115010000_session_qr_tokens.sql`
  (Phase 1 migration untouched): `qr_token_hash`,
  `qr_token_issued_at`, `passcode_hash` on `attendance_sessions`
  (SHA-256 hashes only), `idempotency_key` on `attendance_records`
  with a unique index on `(session_id, idempotency_key)`.
- Three Deno Edge Functions (`supabase/functions/`, each with a README
  noting they are untested against a live project):
  `attendance-submit` (public, no student account; active-session +
  hash + server-side expiry checks; normalisation; duplicate via the
  DB unique constraint; idempotency returns the original record on
  retry; status derived server-side; best-effort in-memory rate limit
  60/session/minute, documented as not production-grade),
  `session-transition` (lecturer auth + ownership; same transition
  table as the client; audit row per transition; fresh token +
  passcode on any transition to `active`, returned once),
  `manual-attendance` (manual add + correction, reason-required,
  audit-logged; refuses finalized/archived sessions).
- Activation + QR display: Draft sessions have an Activate action (in
  the list and in the monitor); on success the monitor shows the QR
  code, classroom passcode, display-only expiry countdown and
  submission link. Without a configured backend the honest
  unavailable state is shown — never a fake QR.
- Public student submission at `?submit=<sessionId>&token=<token>`
  (no sign-in): registration number only, passcode entry when no
  token is in the URL; success / already-submitted / expired / error
  states; no other session's data exposed; unavailable state when no
  backend is configured.
- Session monitoring (`src/features/attendance/SessionMonitor.tsx`):
  headcount, verified, manual, pending, rejected, suspicious and
  total counts from real record queries; headcount-vs-submissions
  difference labelled as a number to review, with the explicit text
  that a discrepancy is NOT automatic evidence of fraud; submitted
  registration numbers with statuses; loading / empty / error states.
- Manual attendance + corrections in the monitor (both reason-required,
  both via the Edge Function path, both audit-logged). Finalized /
  archived sessions are read-only: no manual/correction controls are
  rendered. Lifecycle controls (Start, Close, Finalize, Archive,
  Reopen) guarded by `canTransitionSession`.
- SessionForm: the Phase 1 passcode planning checkbox is removed;
  the form now states plainly that the QR code + passcode are
  generated at activation.
- Tests: 47 new tests (QR, submission helpers, Phase 2 lifecycle
  guards, mocked-client Edge Function integration tests); 99 tests
  total, all passing. `tsc -b` + vite build green.
- Docs: README status, `DATABASE_SCHEMA.md` (new columns),
  `API_CONTRACTS.md` (full Edge Function contracts + submit URL),
  `SECURITY_MODEL.md` (token hashing, server-side expiry, no client
  record/audit writes), `ATTENDANCE_RULES.md` (passcode now real),
  `TESTING_STRATEGY.md` (Phase 2 coverage + live pre-pilot checks),
  `supabase/functions/README.md`.
- Still not verified: no live Supabase project — migrations not
  applied, RLS untested live, Edge Functions not deployed or
  exercised against a real project. Phase 2 is local only, unpushed.

## v0.2.0 — 2026-11-15 — Phase 1 foundation complete

- Profile & Settings screen: loads the signed-in lecturer's
  `lecturer_profiles` row (full name, email, staff ID) via RLS, with
  loading / empty / error states and a plain note that assignments
  are admin-controlled.
- Assignment-driven departments and courses (`src/hooks/useAssignments.ts`):
  departments and courses are loaded only through
  `lecturer_assignments`; department/course counts are DISTINCT
  counts (null `course_id` ignored). New DepartmentWorkspace
  (faculty, assigned courses, academic session, department-filtered
  session/record stats and session history). CourseList shows
  department and semester names and filters by department.
- Overview: department filter that re-queries stats, recent
  attendance sessions and records, and courses with no sessions in
  their semester ("courses requiring attention", plainly labelled).
  Upcoming lectures still render the honest "timetable integration
  is not enabled" empty state.
- Academic calendar: new pure `src/lib/calendar.ts`
  (`weekForDate`, `validateLectureDate`, `weekDateRange`, tested) and
  an AcademicCalendarView under `src/features/calendar/` listing
  academic sessions and semesters with dates and the current
  teaching week.
- Full session creation form: department/course from authorized
  assignments, academic session/semester derived from the course,
  week 1–15 cross-checked against the lecture date via `calendar.ts`
  (mismatch rejected before any network call), lecture room from the
  department's `lecture_rooms`, headcount, QR expiry select
  (60/300/600/900 s). Lecturer, timestamp and `draft` status are
  system-set. Passcode is a documented Phase 2 setting and is not
  stored (no passcode column exists in the Phase 1 schema).
  SessionList now shows the course code via a course join.
- Tests: 37 new unit tests (calendar week derivation, distinct
  assignment counts, session-form validation); 52 tests total, all
  passing. `tsc -b` + vite build green.
- Docs: README status updated; `API_CONTRACTS.md` and
  `ATTENDANCE_RULES.md` updated only where behaviour changed
  (calendar week derivation, lecture-room + QR-expiry insert fields,
  passcode Phase 2 note).
- Still not verified: no live Supabase project — migration and RLS
  policies remain untested against a real project; no GitHub repo
  push in this change (local only).

## v0.1.0 — 2026-11-15 — Phase 1 foundation scaffold

- Created the full project tree (docs, src, supabase, tests).
- Wrote all 9 docs: product requirements, system architecture,
  database schema, security model, attendance rules, design system
  (Apple-minimalist, no AI slop), API contracts, testing strategy,
  deployment guide.
- Initial Supabase migration creating all 12 tables with constraints
  (week 1–15 CHECK, unique reg-no per session, session lifecycle
  enum, audit log) and RLS enabled with a policy sketch (unverified
  against live Supabase).
- Example-only seed data (Faculty of Computing; CIT 301, CIT 305,
  CSC 301), clearly marked as test data.
- Vite + React + strict TypeScript + Tailwind + shadcn-style UI
  skeleton; app shell with all 7 navigation sections; real Supabase
  Auth sign-in; overview statistics queried from the database;
  Draft session creation with week validation.
- Unit tests: week validation, session lifecycle transitions, CSV
  escaping / formula-injection neutralization.
- No GitHub repo created (local scaffold only); no live Supabase
  verification yet.
