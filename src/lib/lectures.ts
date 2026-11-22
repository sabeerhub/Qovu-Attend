/**
 * Lecture numbering (v0.17.0) — weeks are gone from Qovu entirely.
 *
 * The unit is the LECTURE: for one course, its sessions in date
 * order are Lecture 1, Lecture 2, Lecture 3, and so on. The number
 * is DERIVED, never stored — there is no week_number column any
 * more, and nothing in the database holds a lecture number. A Draft
 * session gets its number from its date order among the course's
 * sessions, the same as any other session. Numbers shift if a
 * session is deleted or re-dated; that is fine, because they are
 * recomputed from the sessions every time.
 *
 * Ties (two sessions on the same date) break by creation order
 * (created_at, then id as a final deterministic tiebreak), so the
 * order is stable and the same on every screen.
 *
 * Every screen reuses this one helper — session list, monitor,
 * eligibility, analytics, exports — so a session is the same
 * lecture number everywhere. The caller must pass the course's
 * FULL session list (not a filtered subset): a lecture's number
 * comes from its position among ALL of the course's sessions.
 * A list may span several courses — numbering is per course.
 * Screens that load a filtered subset (history filters, recent
 * sessions) load the full list for numbering first — see the
 * callers.
 */

export interface LectureOrderSession {
  id: string;
  /**
   * The course the session belongs to. Lecture numbers are PER
   * COURSE: sessions from different courses never share a count.
   * Callers that already pass a single course's sessions may omit
   * it — they are one course by construction.
   */
  course_id?: string;
  lecture_date: string;
  created_at: string;
}

/** Date order, then creation order, then id. Pure, total order. */
export function compareLectureOrder(
  a: LectureOrderSession,
  b: LectureOrderSession,
): number {
  const byDate = a.lecture_date.localeCompare(b.lecture_date);
  if (byDate !== 0) return byDate;
  const byCreated = a.created_at.localeCompare(b.created_at);
  if (byCreated !== 0) return byCreated;
  return a.id.localeCompare(b.id);
}

/** A copy of the sessions in lecture order. The input is untouched. */
export function sortSessionsByLectureOrder<T extends LectureOrderSession>(
  sessions: readonly T[],
): T[] {
  return [...sessions].sort(compareLectureOrder);
}

/**
 * Lecture numbers for a course's sessions: session id -> 1-based
 * lecture number. Pass the course's FULL session list — or a
 * multi-course list, which is numbered per course (sessions from
 * different courses never share a count).
 */
export function lectureNumbers(
  sessions: readonly LectureOrderSession[],
): Map<string, number> {
  const numbers = new Map<string, number>();
  const byCourse = new Map<string, LectureOrderSession[]>();
  for (const session of sessions) {
    const key = session.course_id ?? '';
    const list = byCourse.get(key) ?? [];
    list.push(session);
    byCourse.set(key, list);
  }
  for (const list of byCourse.values()) {
    sortSessionsByLectureOrder(list).forEach((session, index) => {
      numbers.set(session.id, index + 1);
    });
  }
  return numbers;
}

/**
 * One session's lecture number, or null when the session is not in
 * the list passed in (it cannot happen when the caller passes the
 * course's full session list — the session is one of its own).
 */
export function lectureNumberFor(
  session: LectureOrderSession,
  sessions: readonly LectureOrderSession[],
): number | null {
  return lectureNumbers(sessions).get(session.id) ?? null;
}
