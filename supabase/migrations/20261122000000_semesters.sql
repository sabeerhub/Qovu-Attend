-- UniAttend — v0.17.0 migration: lecturer-owned semesters + lectures, not weeks
--
-- WHAT CHANGED (product-owner decisions, 2026-11-22):
-- * Weeks are GONE from Qovu entirely. The unit is the LECTURE:
--   Lecture 1, Lecture 2, ... per course, in date order. The number
--   is derived, never stored — so `attendance_sessions.week_number`
--   (NOT NULL, CHECK 1–15) is dropped here. Every insert used to
--   need a week value; nothing supplies one any more, so the column
--   cannot stay. Its data is fully derivable from lecture_date +
--   created_at, so nothing is lost.
-- * Semesters are lecturer-owned. We do not know how many
--   universities will use Qovu, so there is no shared calendar, no
--   admin and no university table: every lecturer creates their own
--   semesters (name + academic session + start date only — no week
--   count, no end date) and sees only their own.
-- * The v0.4.0 `authenticated_read` policies let any signed-in
--   lecturer read EVERY semester and academic session. They are
--   dropped here for these two tables, so a lecturer sees only
--   their own rows plus the assignment-readable ones. The seeded
--   example semester/session (lecturer_id NULL) stays readable
--   through the Phase 1 assignment-based policies, so existing
--   courses keep working. Departments keep their authenticated
--   read — departments are shared reference data, not
--   lecturer-owned.
-- * One current semester per lecturer (partial unique index).
--   The newest semester is current by default.
-- * Writes go through the three RPCs below only. There are NO
--   direct client insert/update/delete policies on semesters or
--   academic_sessions.
-- * The start date is display-only information now (nothing is
--   computed from it), so there is NO lock rule: it can be edited
--   any time through update_lecturer_semester.
--
-- UNVERIFIED: this migration has NOT been applied to a live Supabase
-- project yet. Apply in the SQL Editor (it is DDL + RLS, so the
-- publishable key cannot run it), then confirm the RPCs exist
-- before relying on the "My Semesters" screen. The owner must run
-- it BEFORE the v0.17.0 push: the client queries the new columns
-- and no longer sends week_number, so the old schema would break
-- session creation.

-- --------------------------------------------- academic_sessions
alter table public.academic_sessions
  add column if not exists lecturer_id uuid references public.lecturer_profiles (id) on delete cascade,
  alter column university_id drop not null,
  alter column end_date drop not null;

create index if not exists academic_sessions_lecturer_id_idx
  on public.academic_sessions (lecturer_id);

-- --------------------------------------------- semesters
alter table public.semesters
  add column if not exists lecturer_id uuid references public.lecturer_profiles (id) on delete cascade,
  add column if not exists is_current boolean not null default false,
  alter column end_date drop not null;

create index if not exists semesters_lecturer_id_idx
  on public.semesters (lecturer_id);

-- One current semester per lecturer. NULL lecturer_id rows (the
-- seed) never conflict: NULLs are distinct in a unique index.
create unique index if not exists semesters_one_current_per_lecturer
  on public.semesters (lecturer_id) where is_current;

-- --------------------------------------------- attendance_sessions: weeks are gone
alter table public.attendance_sessions drop column if exists week_number;

-- --------------------------------------------- RLS: own rows only
-- Drop the broad v0.4.0 reads for these two tables (see header).
drop policy if exists "semesters_authenticated_read" on public.semesters;
drop policy if exists "academic_sessions_authenticated_read" on public.academic_sessions;

-- Drop the new policies first too: CREATE POLICY has no
-- IF NOT EXISTS, so without these lines the file cannot be run
-- twice — a re-run stops here with "already exists".
drop policy if exists "semesters_own_read" on public.semesters;
drop policy if exists "academic_sessions_own_read" on public.academic_sessions;

create policy "semesters_own_read"
  on public.semesters for select
  using (lecturer_id = public.current_lecturer_id());

create policy "academic_sessions_own_read"
  on public.academic_sessions for select
  using (lecturer_id = public.current_lecturer_id());

-- No insert/update/delete policies: writes go through the RPCs below.

-- --------------------------------------------- create_lecturer_semester
-- Creates one semester for the caller, atomically. The academic
-- session (e.g. "2025/2026") is found by name among the caller's
-- own sessions, or created when it does not exist yet. The new
-- semester is current by default: the caller's previous current
-- semester is cleared in the same transaction. Error messages are
-- prefixed with a stable code (e.g. "semester_name_invalid: ...")
-- so the client can map them to plain-language messages without
-- parsing free text.
create or replace function public.create_lecturer_semester(
  p_session_name text,
  p_name text,
  p_start_date date
)
returns public.semesters
language plpgsql
security definer
set search_path = public
as $$
declare
  v_lecturer_id uuid;
  v_session_name text;
  v_name text;
  v_session_id uuid;
  v_semester public.semesters;
begin
  -- The caller must have a lecturer profile. The id comes from the
  -- auth session, never from an argument.
  select id into v_lecturer_id
  from public.lecturer_profiles
  where user_id = auth.uid()
  limit 1;
  if v_lecturer_id is null then
    raise exception 'lecturer_profile_not_found: your account has no lecturer profile yet.';
  end if;

  v_session_name := btrim(p_session_name);
  v_name := btrim(p_name);
  if v_session_name is null or v_session_name = '' then
    raise exception 'session_name_invalid: give the academic session a name, for example 2025/2026.';
  end if;
  if char_length(v_session_name) > 80 then
    raise exception 'session_name_invalid: the academic session name must be 80 characters or fewer.';
  end if;
  if v_name is null or v_name = '' then
    raise exception 'semester_name_invalid: give the semester a name, for example First Semester.';
  end if;
  if char_length(v_name) > 80 then
    raise exception 'semester_name_invalid: the semester name must be 80 characters or fewer.';
  end if;
  if p_start_date is null then
    raise exception 'start_date_invalid: choose a start date.';
  end if;

  -- Find the caller's own academic session by name, or create it.
  -- The session carries no university (lecturer-owned sessions
  -- have no university row) and no end date (never asked for).
  select id into v_session_id
  from public.academic_sessions
  where lecturer_id = v_lecturer_id
    and lower(btrim(name)) = lower(v_session_name)
  limit 1;
  if v_session_id is null then
    insert into public.academic_sessions (lecturer_id, university_id, name, start_date, end_date)
    values (v_lecturer_id, null, v_session_name, p_start_date, null)
    returning id into v_session_id;
  end if;

  -- The same semester name twice in one session would be confusing.
  if exists (
    select 1 from public.semesters
    where lecturer_id = v_lecturer_id
      and academic_session_id = v_session_id
      and lower(btrim(name)) = lower(v_name)
  ) then
    raise exception 'semester_duplicate: you already have a semester with this name in this academic session.';
  end if;

  -- The newest semester is current by default.
  update public.semesters set is_current = false
  where lecturer_id = v_lecturer_id and is_current;

  insert into public.semesters (lecturer_id, academic_session_id, name, start_date, end_date, is_current)
  values (v_lecturer_id, v_session_id, v_name, p_start_date, null, true)
  returning * into v_semester;
  return v_semester;
end;
$$;

-- --------------------------------------------- set_current_semester
-- Makes one of the caller's own semesters the current one, clearing
-- the previous current semester in the same transaction. The
-- partial unique index is the backstop: two current semesters for
-- one lecturer cannot exist even through a raw API call.
create or replace function public.set_current_semester(
  p_semester_id uuid
)
returns public.semesters
language plpgsql
security definer
set search_path = public
as $$
declare
  v_lecturer_id uuid;
  v_semester public.semesters;
begin
  select id into v_lecturer_id
  from public.lecturer_profiles
  where user_id = auth.uid()
  limit 1;
  if v_lecturer_id is null then
    raise exception 'lecturer_profile_not_found: your account has no lecturer profile yet.';
  end if;

  select * into v_semester
  from public.semesters
  where id = p_semester_id and lecturer_id = v_lecturer_id
  limit 1;
  if v_semester is null then
    raise exception 'semester_not_found: this semester does not exist any more.';
  end if;

  update public.semesters set is_current = false
  where lecturer_id = v_lecturer_id and is_current and id <> p_semester_id;

  update public.semesters set is_current = true
  where id = p_semester_id
  returning * into v_semester;
  return v_semester;
end;
$$;

-- --------------------------------------------- update_lecturer_semester
-- Renames one of the caller's own semesters and/or changes its
-- start date. The start date is display-only information — nothing
-- is computed from it any more — so there is no lock rule: it can
-- be edited any time, even after sessions exist. The academic
-- session name is fixed at creation and is not changed here.
create or replace function public.update_lecturer_semester(
  p_semester_id uuid,
  p_name text,
  p_start_date date
)
returns public.semesters
language plpgsql
security definer
set search_path = public
as $$
declare
  v_lecturer_id uuid;
  v_name text;
  v_semester public.semesters;
begin
  select id into v_lecturer_id
  from public.lecturer_profiles
  where user_id = auth.uid()
  limit 1;
  if v_lecturer_id is null then
    raise exception 'lecturer_profile_not_found: your account has no lecturer profile yet.';
  end if;

  select * into v_semester
  from public.semesters
  where id = p_semester_id and lecturer_id = v_lecturer_id
  limit 1;
  if v_semester is null then
    raise exception 'semester_not_found: this semester does not exist any more.';
  end if;

  v_name := btrim(p_name);
  if v_name is null or v_name = '' then
    raise exception 'semester_name_invalid: give the semester a name, for example First Semester.';
  end if;
  if char_length(v_name) > 80 then
    raise exception 'semester_name_invalid: the semester name must be 80 characters or fewer.';
  end if;
  if p_start_date is null then
    raise exception 'start_date_invalid: choose a start date.';
  end if;

  if exists (
    select 1 from public.semesters
    where lecturer_id = v_lecturer_id
      and academic_session_id = v_semester.academic_session_id
      and lower(btrim(name)) = lower(v_name)
      and id <> p_semester_id
  ) then
    raise exception 'semester_duplicate: you already have a semester with this name in this academic session.';
  end if;

  update public.semesters
  set name = v_name, start_date = p_start_date
  where id = p_semester_id
  returning * into v_semester;
  return v_semester;
end;
$$;
