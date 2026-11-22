/**
 * Lecturer-owned semesters (v0.17.0) — pure validation plus the
 * server-side RPC calls.
 *
 * A semester belongs to ONE lecturer: name + academic session +
 * start date, nothing else. No week count, no end date — weeks are
 * gone from Qovu, and the start date is display-only information
 * (nothing is computed from it any more). The newest semester is
 * current by default; the lecturer switches it with "Make current".
 *
 * All writes go through server-side RPCs (create_lecturer_semester,
 * set_current_semester, update_lecturer_semester). There is no
 * direct client insert/update policy on semesters or
 * academic_sessions — the RPCs validate everything server-side and
 * the client only validates the same rules for field-level UX.
 * The client never sends a lecturer id: it always comes from the
 * auth session, server-side.
 */
import type { SupabaseClient } from '@supabase/supabase-js';

/** One of the lecturer's own semesters, with its session name. */
export interface LecturerSemester {
  id: string;
  academic_session_id: string;
  /** e.g. "2025/2026" — the name of the lecturer's own session. */
  sessionName: string;
  /** e.g. "First Semester". */
  name: string;
  start_date: string;
  /** Always null for lecturer-owned semesters (never asked for). */
  end_date: string | null;
  is_current: boolean;
  created_at: string;
}

/** A semester row as the RPC returns it (no joined session name). */
interface SemesterRow {
  id: string;
  academic_session_id: string;
  name: string;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  created_at: string;
}

export interface SemesterFormInput {
  /** Academic session name, e.g. "2025/2026". */
  sessionName: string;
  /** Semester name, e.g. "First Semester". */
  name: string;
  /** Start date, YYYY-MM-DD. */
  startDate: string;
}

export interface SemesterFormErrors {
  sessionName?: string;
  name?: string;
  startDate?: string;
}

/** Names are short plain text, at most 80 characters. */
export const MAX_SEMESTER_NAME_LENGTH = 80;

/** True when the value is a real calendar day in YYYY-MM-DD form. */
function isValidCalendarDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  // Reject impossible dates such as 2026-02-30 (Date.UTC rolls over).
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

/** Field-level validation, same rules as the server RPCs. */
export function validateSemesterForm(input: SemesterFormInput): SemesterFormErrors {
  const errors: SemesterFormErrors = {};
  if (input.sessionName.trim().length === 0) {
    errors.sessionName = 'Give the academic session a name, for example 2025/2026.';
  } else if (input.sessionName.trim().length > MAX_SEMESTER_NAME_LENGTH) {
    errors.sessionName = 'The academic session name must be 80 characters or fewer.';
  }
  if (input.name.trim().length === 0) {
    errors.name = 'Give the semester a name, for example First Semester.';
  } else if (input.name.trim().length > MAX_SEMESTER_NAME_LENGTH) {
    errors.name = 'The semester name must be 80 characters or fewer.';
  }
  if (!input.startDate) {
    errors.startDate = 'Choose a start date.';
  } else if (!isValidCalendarDate(input.startDate)) {
    errors.startDate = 'Start date must be a valid date (YYYY-MM-DD).';
  }
  return errors;
}

export function hasSemesterFormErrors(errors: SemesterFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

/**
 * The lecturer's current semester: the one marked current, or —
 * when none is marked (for example before the migration) — the
 * newest one by creation date. Null when there are no semesters.
 * Generic over the minimal shape so the course form's reference
 * rows (which carry `academicSessionName` instead of `sessionName`)
 * can use it too.
 */
export function currentSemester<T extends { id: string; is_current: boolean; created_at: string }>(
  semesters: readonly T[],
): T | null {
  if (semesters.length === 0) return null;
  const marked = semesters.find((s) => s.is_current);
  if (marked) return marked;
  return [...semesters].sort(
    (a, b) =>
      b.created_at.localeCompare(a.created_at) || b.id.localeCompare(a.id),
  )[0];
}

function semesterRowToLecturerSemester(
  row: SemesterRow,
  sessionName: string,
): LecturerSemester {
  return {
    id: row.id,
    academic_session_id: row.academic_session_id,
    sessionName,
    name: row.name,
    start_date: row.start_date,
    end_date: row.end_date,
    is_current: row.is_current,
    created_at: row.created_at,
  };
}

/**
 * Map a server error to a plain-language message. The RPCs prefix
 * their errors with a stable code ("semester_not_found: ..."); the
 * human part after the colon is used when the code is unknown.
 */
export function mapSemesterError(message: string): string {
  if (message.includes('lecturer_profile_not_found')) {
    return 'Your account has no lecturer profile yet. Ask your university administrator to create one for your account.';
  }
  if (message.includes('semester_not_found')) {
    return 'This semester does not exist any more.';
  }
  if (message.includes('semester_duplicate')) {
    return 'You already have a semester with this name in this academic session.';
  }
  if (message.includes('session_name_invalid')) {
    return 'Give the academic session a name, for example 2025/2026.';
  }
  if (message.includes('semester_name_invalid')) {
    return 'Give the semester a name, for example First Semester.';
  }
  if (message.includes('start_date_invalid')) {
    return 'Choose a start date.';
  }
  const colon = message.indexOf(':');
  if (colon > 0) {
    const detail = message.slice(colon + 1).trim();
    if (detail.length > 0) return detail;
  }
  return 'The semester could not be saved. Try again.';
}

/**
 * Create one semester for the caller through the server-side RPC.
 * The academic session is found by name among the caller's own
 * sessions, or created when it does not exist yet. The new
 * semester becomes the current one. Returns the saved semester
 * (with its session name from the input) or a plain-language
 * error string on failure.
 */
export async function createLecturerSemester(
  client: Pick<SupabaseClient, 'rpc'>,
  input: SemesterFormInput,
): Promise<{ semester: LecturerSemester } | { error: string }> {
  const { data, error } = await client.rpc('create_lecturer_semester', {
    p_session_name: input.sessionName.trim(),
    p_name: input.name.trim(),
    p_start_date: input.startDate,
  });
  if (error) {
    return { error: mapSemesterError(error.message) };
  }
  if (!data || typeof data !== 'object') {
    return { error: 'The semester could not be saved. Try again.' };
  }
  return {
    semester: semesterRowToLecturerSemester(
      data as SemesterRow,
      input.sessionName.trim(),
    ),
  };
}

/**
 * Make one of the caller's own semesters the current one, through
 * the server-side RPC. The previous current semester is cleared
 * in the same transaction. The caller refetches the list after
 * success — the returned row carries no joined session name, so
 * nothing is returned but the outcome.
 */
export async function setCurrentSemester(
  client: Pick<SupabaseClient, 'rpc'>,
  semesterId: string,
): Promise<{ ok: true } | { error: string }> {
  const { data, error } = await client.rpc('set_current_semester', {
    p_semester_id: semesterId,
  });
  if (error) {
    return { error: mapSemesterError(error.message) };
  }
  if (!data || typeof data !== 'object') {
    return { error: 'The semester could not be made current. Try again.' };
  }
  return { ok: true };
}

/**
 * Rename one of the caller's own semesters and/or change its start
 * date, through the server-side RPC. The start date is display-only
 * information — nothing is computed from it — so there is no lock:
 * it can be edited any time. The academic session name is fixed at
 * creation and is not changed here. The caller refetches the list
 * after success.
 */
export async function updateLecturerSemester(
  client: Pick<SupabaseClient, 'rpc'>,
  semesterId: string,
  input: { name: string; startDate: string },
): Promise<{ ok: true } | { error: string }> {
  const { data, error } = await client.rpc('update_lecturer_semester', {
    p_semester_id: semesterId,
    p_name: input.name.trim(),
    p_start_date: input.startDate,
  });
  if (error) {
    return { error: mapSemesterError(error.message) };
  }
  if (!data || typeof data !== 'object') {
    return { error: 'The semester could not be saved. Try again.' };
  }
  return { ok: true };
}
