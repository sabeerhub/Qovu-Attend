# Database Schema — UniAttend

Source of truth for the schema is the migrations in
`supabase/migrations/`. This document describes them; the migrations
are authoritative. All 12 tables from spec §11, plus the Phase 2
columns added by `20261115010000_session_qr_tokens.sql`, the
lecturer-course RPC added by `20261116000000`, the `start_time`
column added by `20261116010000`, and the Phase 4 smart-verification
columns + `device_registrations` table added by
`20261116020000_smart_verification.sql`.

## Tables

### universities
| Column | Type | Notes |
|---|---|---|
| id | uuid PK, default gen_random_uuid() | |
| name | text, not null | |
| short_name | text | |
| logo_url | text | |
| created_at | timestamptz, default now() | |

### faculties
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| university_id | uuid FK → universities, not null, cascade delete | |
| name | text, not null | |
| created_at | timestamptz, default now() | |

### departments
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| faculty_id | uuid FK → faculties, not null, cascade delete | |
| name | text, not null | |
| code | text | e.g. `IT`, `CSC`, `SEN` |
| created_at | timestamptz, default now() | |

### lecturer_profiles
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| user_id | uuid FK → auth.users, not null, unique | Supabase Auth id |
| full_name | text, not null | |
| email | text, not null | |
| staff_id | text | |
| created_at | timestamptz, default now() | |

### lecturer_assignments
Teaching permissions. A lecturer sees only what is assigned here.
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| lecturer_id | uuid FK → lecturer_profiles, not null, cascade delete | |
| department_id | uuid FK → departments, not null, cascade delete | |
| course_id | uuid FK → courses, nullable | null = department-level assignment |
| role | text, default `lecturer`, check in (`lecturer`, `admin`) | |
| created_at | timestamptz, default now() | |
| unique (lecturer_id, department_id, course_id) | | No duplicate assignment |

### academic_sessions
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| university_id | uuid FK → universities, nullable | Null for lecturer-owned sessions (v0.17.0) — they have no university row |
| lecturer_id | uuid FK → lecturer_profiles, nullable, cascade delete | **v0.17.0:** the lecturer who owns this session; null on the seeded example session |
| name | text, not null | e.g. `2025/2026` |
| start_date | date, not null | |
| end_date | date, nullable | Never asked for (v0.17.0); null on lecturer-owned sessions |
| created_at | timestamptz, default now() | |

### semesters
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| academic_session_id | uuid FK → academic_sessions, not null, cascade delete | |
| lecturer_id | uuid FK → lecturer_profiles, nullable, cascade delete | **v0.17.0:** the lecturer who owns this semester; null on the seeded example semester |
| name | text, not null | e.g. `First Semester` |
| start_date | date, not null | Display-only information (v0.17.0) — nothing is computed from it |
| end_date | date, nullable | Never asked for (v0.17.0); null on lecturer-owned semesters |
| is_current | boolean, not null, default false | **v0.17.0:** the lecturer's current semester. Partial unique index `semesters_one_current_per_lecturer` on (lecturer_id) where is_current — one current semester per lecturer |
| created_at | timestamptz, default now() | |

### courses
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| department_id | uuid FK → departments, not null, cascade delete | |
| semester_id | uuid FK → semesters, not null | |
| code | text, not null | e.g. `CIT 301` |
| title | text, not null | |
| level | integer, not null | e.g. 300 |
| credit_unit | integer | nullable where not applicable |
| eligibility_threshold | integer, not null, default 75 | **Eligibility (v0.11.0):** the attendance bar for this course, in percent. Check 0–100. Changed only through the `set_eligibility_threshold` RPC (see below); there is no direct client update policy on courses. |
| created_at | timestamptz, default now() | |
| unique (department_id, code, semester_id) | | Same code, different semester is allowed |

### set_eligibility_threshold (RPC, v0.11.0)

`set_eligibility_threshold(p_course_id, p_threshold) returns
integer` — `SECURITY DEFINER`, executable by `authenticated`
only. Resolves the caller's lecturer profile from `auth.uid()`
(error if none); validates the threshold is a whole number 0–100;
refuses any course the caller is not assigned to (course-level
assignment, or department-level assignment with a null
`course_id`); updates the course's `eligibility_threshold` and
returns the saved value. The range is also enforced by the
`courses_eligibility_threshold_range` CHECK constraint. See
`docs/API_CONTRACTS.md`.

### create_lecturer_course (RPC, v0.4.0)

`create_lecturer_course(p_department_id, p_semester_id, p_code,
p_title, p_level, p_credit_unit) returns courses` — `SECURITY
DEFINER`, executable by `authenticated` only. Resolves the caller's
lecturer profile from `auth.uid()` (error if none); validates
department and semester exist, code (trimmed, upper-cased, ≤ 20
chars, letters/numbers/spaces only), title (≤ 120 chars), level
(100–900), credit units (null or 1–6); inserts the course and the
caller's own `lecturer_assignments` row (role `lecturer`)
atomically; returns the created course. Duplicate code in the same
department + semester raises a clean `course_code_duplicate` error
via the unique constraint. See `docs/API_CONTRACTS.md`.

### create_lecturer_semester, set_current_semester, update_lecturer_semester (RPCs, v0.17.0)

Lecturer-owned semesters. All three are `SECURITY DEFINER`,
executable by `authenticated` only, and resolve the caller's
lecturer profile from `auth.uid()` (error if none) — the client
never sends a lecturer id. There are NO direct client
insert/update/delete policies on `semesters` or
`academic_sessions`; these RPCs are the only writes.

- `create_lecturer_semester(p_session_name, p_name, p_start_date)
  returns semesters` — finds the caller's own academic session by
  name, or creates it (no university, no end date); refuses a
  duplicate semester name in the same session
  (`semester_duplicate`); clears the caller's previous current
  semester and inserts the new one as current, in one transaction.
  Names are trimmed, at most 80 characters.
- `set_current_semester(p_semester_id) returns semesters` —
  makes one of the caller's own semesters current, clearing the
  previous one in the same transaction. The partial unique index
  is the backstop: two current semesters for one lecturer cannot
  exist even through a raw API call.
- `update_lecturer_semester(p_semester_id, p_name, p_start_date)
  returns semesters` — renames the caller's own semester and/or
  changes its start date (duplicate-name check included). The
  academic session name is fixed at creation. The start date is
  display-only information, so there is no lock rule — it can be
  edited any time, even after sessions exist.

See `docs/API_CONTRACTS.md`.

### course_students (v0.9.0 — Student roster)
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| course_id | uuid FK → courses, not null, cascade delete | deleting a course deletes its class list |
| reg_number | text, not null | check 1–100 chars; stored normalized (trim + upper) by trigger |
| student_name | text, nullable | check ≤ 100 chars when set; empty becomes null |
| created_at | timestamptz, default now() | |

Unique `(course_id, reg_number)` — one student appears once per course. Index on `course_id`. RLS: a lecturer reads/writes only rows for courses they are assigned to (course-level assignment, or department-level assignment with a null `course_id`) — the same ownership rule as courses. A `BEFORE INSERT OR UPDATE` trigger normalizes `reg_number` (trim + uppercase) and trims the name.

### lecture_rooms
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| department_id | uuid FK → departments, nullable | |
| name | text, not null | e.g. `LT 1` |
| building | text | |
| capacity | integer | check capacity > 0 when set |
| latitude | double precision | Phase 4 GPS; nullable |
| longitude | double precision | Phase 4 GPS; nullable |
| created_at | timestamptz, default now() | |

### lecture_plans (v0.8.0 — My Lecture Plan)
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| lecturer_id | uuid FK → lecturer_profiles, not null, cascade delete | the plan's owner |
| course_id | uuid FK → courses, not null, cascade delete | deleting a course deletes its plan entries |
| day_of_week | smallint, not null | 1 = Monday .. 6 = Saturday; check 1–6 |
| start_time | time, not null | |
| end_time | time, nullable | check end_time > start_time when set |
| room | text, nullable | free-text venue, ≤ 80 chars |
| created_at | timestamptz, default now() | |
| updated_at | timestamptz, default now() | |

Unique `(lecturer_id, course_id, day_of_week, start_time)` — the same lecture cannot be planned twice. Indexes on `lecturer_id` and `course_id`.

### contact_reports (v0.8.2 — Contact us / Report a problem)
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| name | text, not null | check 2–100 chars |
| email | text, not null | check 3–255 chars |
| topic | text, not null | check in ('problem', 'question', 'feedback') |
| message | text, not null | check 10–4000 chars |
| created_at | timestamptz, default now() | |

Index on `created_at` (desc). RLS: anonymous INSERT only (`with check (true)`) — no public SELECT, UPDATE or DELETE policy, so reports are read only by the owner in the Supabase dashboard, never from the client.

### attendance_sessions
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| course_id | uuid FK → courses, not null, cascade delete | |
| lecturer_id | uuid FK → lecturer_profiles, not null | |
| semester_id | uuid FK → semesters, not null | |
| lecture_room_id | uuid FK → lecture_rooms, nullable | |
| title | text, not null | Lecture topic |
| lecture_date | date, not null | |
| start_time | time, nullable | Lecture start time (HH:MM), set by the lecturer. Null on sessions created before v0.4.1. Added by `20261116010000_session_start_time.sql` |
| headcount | integer | expected/physically counted total; check >= 0 when set |
| qr_expires_in_seconds | integer, default 300 | |
| status | session_status enum, default `draft` | draft / active / closed / finalized / archived |
| qr_token_hash | text, nullable | **Phase 2:** SHA-256 hash of the live QR token. Never the token itself. Added by `20261115010000_session_qr_tokens.sql` |
| qr_token_issued_at | timestamptz, nullable | **Phase 2:** when the live token was issued; expiry = this + `qr_expires_in_seconds`, checked server-side |
| passcode_hash | text, nullable | **Phase 2:** SHA-256 hash of the 6-digit classroom passcode. Never the passcode itself |
| anchor_latitude | double precision, nullable | **Phase 4 (v0.5.0):** lecturer's device latitude at activation. Added by `20261116020000_smart_verification.sql` |
| anchor_longitude | double precision, nullable | **Phase 4 (v0.5.0):** lecturer's device longitude at activation |
| anchor_accuracy_meters | double precision, nullable | **Phase 4 (v0.5.0):** reported GPS accuracy in metres at capture |
| anchor_captured_at | timestamptz, nullable | **Phase 4 (v0.5.0):** when the anchor was captured |
| location_radius_meters | integer, not null, default 30 | **Phase 4 (v0.5.0):** allowed distance in metres from the anchor; check > 0 |
| created_at / updated_at | timestamptz, default now() | |

Session status transitions are enforced in application/Edge Function
logic and tested in `tests/unit/session-lifecycle.test.ts`. The enum
itself only restricts the value set.

### attendance_records
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| session_id | uuid FK → attendance_sessions, not null, cascade delete | |
| registration_number | text, not null | Student reg. no. |
| student_name | text | only if available and authorized |
| status | text, default `verified` | check in (`verified`, `manual`, `pending`, `rejected`, `suspicious`) |
| verification_method | text | e.g. `qr`, `manual`, `passcode` |
| manual_reason | text | required in practice for manual entries (enforced server-side) |
| idempotency_key | text, nullable | **Phase 2:** stable per-(session, student) key; unique index on `(session_id, idempotency_key)` where not null, so a retried submission returns the original record |
| device_fingerprint_hash | text, nullable | **Phase 4 (v0.5.0):** SHA-256 hash of the submitting device's fingerprint. Hash only; raw attributes never leave the phone. Null on manual records. Added by `20261116020000_smart_verification.sql` |
| selfie_path | text, nullable | **Face check (v0.10.0):** Storage path of the compulsory live selfie (`sessions/<session_id>/<record_id>.jpg`, never a public URL). Null on manual records (added by hand by the lecturer, no photo). Deleted (set to null) when the session is Finalized. Added by `20261117060000_face_check.sql` |
| selfie_hash | text, nullable | **Face check (v0.10.0):** 16-hex-char average hash of the selfie frame. Only the hash is compared server-side; a match for a different number in the same session flags both records for review. Null on manual records. Added by `20261117060000_face_check.sql` |
| face_review | boolean, nullable | **Face check (v0.10.0):** true when the same selfie hash was used for a different registration number in this session. Review only — never a refusal, never a status change. Cleared by the lecturer (confirm → record becomes `suspicious`; dismiss → status unchanged), audit-logged. Added by `20261117060000_face_check.sql` |
| submitted_at | timestamptz, default now() | |
| **unique (session_id, registration_number)** | | **A reg. no. cannot be duplicated within a session** |
| **unique index (session_id, device_fingerprint_hash) where not null** | | **Phase 4 (v0.5.0): one device, one submission per session** |
| **index (session_id, selfie_hash) where not null** | | **Face check (v0.10.0): same-face lookup within one session** |

### device_registrations (Phase 4, v0.5.0)
First submission binds a device to one registration number, across all sessions.
| Column | Type | Notes |
|---|---|---|
| device_fingerprint_hash | text PK | SHA-256 hash only; never raw device attributes |
| registration_number | text, not null | The one student this device is bound to |
| first_seen_at | timestamptz, default now() | |
| index on registration_number | | Lookup by student |

RLS is on with no policies: only the Edge Functions (service role) read and write
this table. The frontend never touches it. Added by
`20261116020000_smart_verification.sql`.

### session-selfies Storage bucket (Face check, v0.10.0)

Private bucket (`public = false`) for the compulsory live-selfie
photos. One photo per record, at
`sessions/<session_id>/<record_id>.jpg`. Only the Edge Functions
(service role) write or delete photos — there is no insert/update/
delete policy for authenticated users, so a direct client upload is
refused. Authenticated lecturers may READ a photo only for a session
of a course they are assigned to (same ownership rule as courses),
enforced by the `session_selfies_lecturer_read` policy on
`storage.objects`; the client fetches a short-lived (60 s) signed
URL. Photos are deleted when the session is Finalized (see
`session-transition`); `selfie_path` is cleared on the records, and
the hash and the review flag stay. Added by
`20261117060000_face_check.sql`.

### attendance_audit_logs
Immutable audit events. No update/delete path is provided in the app.
| Column | Type | Notes |
|---|---|---|
| id | uuid PK | |
| session_id | uuid FK → attendance_sessions, nullable | |
| record_id | uuid FK → attendance_records, nullable | |
| lecturer_id | uuid FK → lecturer_profiles, nullable | |
| action | text, not null | e.g. `manual_attendance`, `bulk_manual_attendance`, `correction`, `finalize` |
| previous_status | text | |
| new_status | text | |
| reason | text | |
| created_at | timestamptz, default now() | |

## Relationships

- One university → many faculties → many departments → many courses.
- A lecturer → many assignments → many departments/courses.
- One course → many attendance sessions.
- One session → one course, many attendance records. A session's
  lecture number (Lecture 1, Lecture 2, …) is derived from the
  course's sessions in date order — it is never stored (v0.17.0;
  the old `week_number` column was dropped by
  `20261122000000_semesters.sql`).
- One record → one session.

## Indexes

- `attendance_records(session_id)`, `attendance_sessions(course_id)`,
  `attendance_sessions(lecturer_id)`, `courses(department_id)`,
  `lecturer_assignments(lecturer_id)`, `attendance_audit_logs(session_id)`.

## Row Level Security

RLS is enabled on every table in the migration. Policies are sketched
in the migration file and described in `SECURITY_MODEL.md`. They have
**not** been verified against a live Supabase project — see the
unverified items in the migration and in the project README.

v0.4.0 addition (`20261116000000_lecturer_course_create.sql`): any
signed-in lecturer may read the reference tables `departments`,
`semesters`, `academic_sessions`, `faculties` and `universities`
(policies `*_authenticated_read`), so the course-creation pickers
have options. Course creation itself is server-side only, through
the `create_lecturer_course` RPC — there is no direct client insert
policy on `courses` or `lecturer_assignments`.

v0.17.0 change (`20261122000000_semesters.sql`): the broad
`semesters_authenticated_read` and
`academic_sessions_authenticated_read` policies are DROPPED. A
lecturer now reads only their own semesters and academic sessions
(`lecturer_id = current_lecturer_id()`), plus the ones their
assignments reference — the seeded example semester/session
(`lecturer_id` NULL) stays readable through the Phase 1
assignment-based policies, so existing courses keep working.
Departments keep their authenticated read. Writes to semesters
and academic sessions go only through the three v0.17.0 RPCs —
there is no direct client insert/update/delete policy on either
table.

v0.5.0 addition (`20261116020000_smart_verification.sql`): the
`device_registrations` table has RLS on with no policies (service
role only, via the Edge Functions). The anchor columns on
`attendance_sessions` and `device_fingerprint_hash` on
`attendance_records` are written only by the Edge Functions, never
by the client directly.

v0.8.0 addition (`20261117030000_lecture_plans.sql`): the
`lecture_plans` table (see below). A lecturer reads, updates and
deletes only their own rows (`lecturer_id =
current_lecturer_id()`); there is no direct client insert policy —
inserts go through the `create_lecture_plan` RPC, which refuses any
course the caller is not assigned to. The update policy's WITH
CHECK also re-verifies course ownership on the new row.

v0.9.0 addition (`20261117050000_course_students.sql`): the
`course_students` table (see below). A lecturer reads, inserts,
updates and deletes only rows for courses they are assigned to
(course-level assignment, or department-level assignment with a
null `course_id`) — the same ownership rule as `courses`. Writes go
through the normal authenticated client under these policies.

v0.10.0 addition (`20261117060000_face_check.sql`): the
`selfie_path`, `selfie_hash` and `face_review` columns on
`attendance_records` (see above) and the private
`session-selfies` Storage bucket (see above). Only the Edge
Functions (service role) write or delete photos; a lecturer reads
a photo only for a session of a course they are assigned to
(`session_selfies_lecturer_read` policy on `storage.objects`).
