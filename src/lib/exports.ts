/**
 * Exports — PDF (printable report) + CSV (v0.14.0).
 *
 * Everything here is pure: shape the data, build the CSV text,
 * build the report data the print view renders. Nothing here
 * touches the network or the database. The caller loads the data
 * through the same assignment-scoped queries (and RLS) as the rest
 * of the portal, so an export can only ever contain the signed-in
 * lecturer's own authorized records — there is no server-side
 * export function and none is needed.
 *
 * CSV columns follow the contract in docs/API_CONTRACTS.md, in
 * order: registration number, student name, department, course
 * code, academic session, semester, lecture, attendance title,
 * lecture date, attendance status, verification method, submission
 * timestamp, manual attendance reason. Values are escaped per
 * RFC 4180 and formula injection is neutralized (see ./csv), and
 * the file starts with a UTF-8 BOM so Excel opens it as UTF-8.
 * The lecture number is derived from the course's sessions in
 * date order (see ./lectures) — never stored, never typed in.
 *
 * The PDF is not a file: it is a print view (see
 * features/reports/PrintReport) rendered with A4 `@page` CSS and
 * printed/saved as PDF from the browser. No PDF library.
 *
 * The header is honest: there is no university name or logo
 * configured anywhere in Qovu, so the report header uses the Qovu
 * brand plus the real department, course, session, date and
 * lecturer name. A university name/logo setting is still an open
 * question for the owner — nothing is invented here.
 */
import { toCsvWithBom } from './csv';
import { computeEligibility, isPresentStatus, type EligibilityRow } from './eligibility';
import { atRiskRows } from './analytics';
import { isFinalized } from './attendance';
import { lectureNumbers } from './lectures';
import { summarizeRecords, type RecordSummary } from './submission';
import type {
  AttendanceRecordStatus,
  AttendanceSession,
  SessionStatus,
} from '@/types/database';

/** Context every export row and report header is stamped with. */
export interface ExportContext {
  departmentName: string;
  courseCode: string;
  courseTitle: string;
  academicSessionName: string;
  semesterName: string;
}

/** Session context adds the lecturer and the room (for the PDF). */
export interface SessionExportContext extends ExportContext {
  lecturerName: string;
  roomName: string | null;
}

/** One attendance record, as the exports need it. */
export interface ExportRecord {
  registration_number: string;
  student_name: string | null;
  status: AttendanceRecordStatus;
  verification_method: string | null;
  submitted_at: string;
  manual_reason: string | null;
}

/** One session, as the course export needs it. */
export interface ExportSession {
  id: string;
  title: string;
  lecture_date: string;
  created_at: string;
  status: SessionStatus;
  headcount: number | null;
}

/** A session with its derived lecture number, for CSV rows. */
export interface NumberedExportSession
  extends Pick<ExportSession, 'title' | 'lecture_date'> {
  lecture_number: number;
}

/** CSV column headers, in the contract order. */
export const EXPORT_CSV_HEADERS = [
  'Registration number',
  'Student name',
  'Department',
  'Course code',
  'Academic session',
  'Semester',
  'Lecture',
  'Attendance title',
  'Lecture date',
  'Attendance status',
  'Verification method',
  'Submission timestamp',
  'Manual attendance reason',
] as const;

/** Plain words for a status word (record or session status). */
export function statusLabel(status: string): string {
  return status.charAt(0).toUpperCase() + status.slice(1);
}

/** Plain words for how a student was verified. */
export function methodLabel(method: string | null): string {
  if (method === 'qr') return 'QR code';
  if (method === 'passcode') return 'Passcode';
  if (method === 'manual') return 'Manual';
  return '—';
}

/** Plain words for an eligibility band. */
export function bandLabel(band: EligibilityRow['band']): string {
  if (band === 'below') return 'Below the bar';
  if (band === 'approaching') return 'Close to the bar';
  if (band === 'safe') return 'Safe';
  return '—';
}

/**
 * The percentage as shown: one decimal, or a dash when no session
 * is held yet. The exact, unrounded value decides the band — this
 * is display only.
 */
export function formatPercentage(percentage: number | null): string {
  if (percentage === null) return '—';
  return `${percentage.toFixed(1)}%`;
}

/** One CSV row for a record in a session, in the contract order. */
export function recordToCsvRow(
  context: ExportContext,
  session: NumberedExportSession,
  record: ExportRecord,
): Array<string | number | null | undefined> {
  return [
    record.registration_number,
    record.student_name,
    context.departmentName,
    context.courseCode,
    context.academicSessionName,
    context.semesterName,
    session.lecture_number,
    session.title,
    session.lecture_date,
    statusLabel(record.status),
    methodLabel(record.verification_method),
    record.submitted_at,
    record.manual_reason,
  ];
}

/**
 * One session's attendance as CSV. Rows are in submission order
 * (the order the monitor shows). A session with no records still
 * downloads — headers only, never an error. The caller passes the
 * session's lecture number (derived from the course's sessions in
 * date order).
 */
export function sessionRecordsToCsv(
  context: ExportContext,
  session: Pick<ExportSession, 'title' | 'lecture_date'> & { lecture_number: number },
  records: ExportRecord[],
): string {
  const rows = [...records]
    .sort((a, b) => a.submitted_at.localeCompare(b.submitted_at))
    .map((record) => recordToCsvRow(context, session, record));
  return toCsvWithBom([...EXPORT_CSV_HEADERS], rows);
}

/**
 * A whole course as CSV — session-level detail, one row per record
 * per session, sessions in lecture order. The PDF is the printable
 * summary; this file keeps the detail. Lecture numbers come from
 * the sessions in date order (see ./lectures).
 */
export function courseRecordsToCsv(
  context: ExportContext,
  sessions: ExportSession[],
  records: Array<ExportRecord & { session_id: string }>,
): string {
  const numbers = lectureNumbers(sessions);
  const orderedSessions = [...sessions].sort(
    (a, b) => (numbers.get(a.id) ?? 0) - (numbers.get(b.id) ?? 0),
  );
  const sessionById = new Map(orderedSessions.map((s) => [s.id, s]));
  const recordsBySession = new Map<string, ExportRecord[]>();
  for (const record of records) {
    // A record for a session that is not in this course's list
    // (it cannot happen through the UI queries, but the export
    // never invents a session for it) is left out.
    if (!sessionById.has(record.session_id)) continue;
    const list = recordsBySession.get(record.session_id) ?? [];
    list.push(record);
    recordsBySession.set(record.session_id, list);
  }
  const rows: Array<Array<string | number | null | undefined>> = [];
  for (const session of orderedSessions) {
    const numbered: NumberedExportSession = {
      title: session.title,
      lecture_date: session.lecture_date,
      lecture_number: numbers.get(session.id) ?? 0,
    };
    const sessionRecords = [...(recordsBySession.get(session.id) ?? [])].sort((a, b) =>
      a.submitted_at.localeCompare(b.submitted_at),
    );
    for (const record of sessionRecords) {
      rows.push(recordToCsvRow(context, numbered, record));
    }
  }
  return toCsvWithBom([...EXPORT_CSV_HEADERS], rows);
}

/** File-safe slug: lowercase, anything else becomes a dash. */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Today's date as YYYY-MM-DD, for filenames. */
export function todayIso(date: Date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

export function sessionCsvFilename(
  courseCode: string,
  session: Pick<ExportSession, 'lecture_date'> & { lecture_number: number },
  date: Date = new Date(),
): string {
  return `qovu-${slugify(courseCode)}-lecture-${session.lecture_number}-${session.lecture_date}-attendance-${todayIso(date)}.csv`;
}

export function courseCsvFilename(courseCode: string, date: Date = new Date()): string {
  return `qovu-${slugify(courseCode)}-attendance-${todayIso(date)}.csv`;
}

export function atRiskCsvFilename(courseCode: string, date: Date = new Date()): string {
  return `qovu-${slugify(courseCode)}-at-risk-${todayIso(date)}.csv`;
}

/** Download a text file in the browser (the StudentImport pattern). */
export function downloadTextFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

/** One session's report, as the print view renders it. */
export interface SessionReportData {
  kind: 'session';
  generatedAt: string;
  context: SessionExportContext;
  session: {
    title: string;
    lecture_date: string;
    start_time: string | null;
    lecture_number: number;
    status: SessionStatus;
    headcount: number | null;
  };
  summary: RecordSummary;
  /** Headcount minus submissions, or null when no headcount. */
  difference: number | null;
  rows: ExportRecord[];
}

/**
 * Build one session's report data (pure). The caller passes the
 * session's lecture number (derived from the course's sessions in
 * date order — see ./lectures).
 */
export function buildSessionReport(
  context: SessionExportContext,
  session: AttendanceSession,
  records: ExportRecord[],
  lectureNumber: number,
  generatedAt: Date = new Date(),
): SessionReportData {
  const ordered = [...records].sort((a, b) => a.submitted_at.localeCompare(b.submitted_at));
  return {
    kind: 'session',
    generatedAt: generatedAt.toISOString(),
    context,
    session: {
      title: session.title,
      lecture_date: session.lecture_date,
      start_time: session.start_time,
      lecture_number: lectureNumber,
      status: session.status,
      headcount: session.headcount,
    },
    summary: summarizeRecords(records),
    difference: session.headcount === null ? null : session.headcount - records.length,
    rows: ordered,
  };
}

/** One course's report, as the print view renders it. */
export interface CourseReportData {
  kind: 'course';
  generatedAt: string;
  course: {
    code: string;
    title: string;
    departmentName: string;
    semesterName: string;
    academicSessionName: string;
    lecturerName: string;
    threshold: number;
  };
  totalSessions: number;
  heldSessions: number;
  sessions: Array<{
    id: string;
    title: string;
    lecture_date: string;
    lecture_number: number;
    status: SessionStatus;
    headcount: number | null;
    present: number;
  }>;
  rows: EligibilityRow[];
}

/**
 * Build one course's report data (pure). The per-student rows are
 * the eligibility computation itself — same held-session rule, same
 * exact percentage, same bands — so the PDF can never disagree
 * with the Eligibility screen.
 */
export function buildCourseReport(
  course: {
    code: string;
    title: string;
    departmentName: string;
    semesterName: string;
    academicSessionName: string;
    lecturerName: string;
    threshold: number;
  },
  sessions: ExportSession[],
  records: Array<ExportRecord & { session_id: string }>,
  students: Array<{ reg_number: string; student_name: string | null }>,
  generatedAt: Date = new Date(),
): CourseReportData {
  const numbers = lectureNumbers(sessions);
  const orderedSessions = [...sessions].sort(
    (a, b) => (numbers.get(a.id) ?? 0) - (numbers.get(b.id) ?? 0),
  );
  const presentBySession = new Map<string, number>();
  for (const record of records) {
    if (!isPresentStatus(record.status)) continue;
    presentBySession.set(record.session_id, (presentBySession.get(record.session_id) ?? 0) + 1);
  }
  const rows = computeEligibility({
    sessions: sessions.map((s) => ({
      id: s.id,
      lecture_date: s.lecture_date,
      created_at: s.created_at,
      status: s.status,
    })),
    records: records.map((r) => ({
      session_id: r.session_id,
      registration_number: r.registration_number,
      status: r.status,
    })),
    students,
    threshold: course.threshold,
  });
  return {
    kind: 'course',
    generatedAt: generatedAt.toISOString(),
    course,
    totalSessions: sessions.length,
    heldSessions: sessions.filter((s) => isFinalized(s.status)).length,
    sessions: orderedSessions.map((s) => ({
      id: s.id,
      title: s.title,
      lecture_date: s.lecture_date,
      lecture_number: numbers.get(s.id) ?? 0,
      status: s.status,
      headcount: s.headcount,
      present: presentBySession.get(s.id) ?? 0,
    })),
    rows,
  };
}

export type ReportData = SessionReportData | CourseReportData | AtRiskReportData;

/** The at-risk list, as the print view renders it (v0.15.0). */
export interface AtRiskReportData {
  kind: 'at-risk';
  generatedAt: string;
  course: {
    code: string;
    title: string;
    departmentName: string;
    semesterName: string;
    academicSessionName: string;
    lecturerName: string;
    threshold: number;
  };
  heldSessions: number;
  totalSessions: number;
  /** Below the bar first, then close to it, worst first. */
  rows: EligibilityRow[];
}

/**
 * Build the at-risk list for one course (pure). The rows are the
 * eligibility rows themselves — same held-session rule, same exact
 * percentage, same bands — filtered to below + approaching, so
 * the printed list can never disagree with the Eligibility
 * screen. The list is a snapshot as of the generated date: the
 * lecturer and the head of department decide who writes the exam,
 * never this list on its own.
 */
export function buildAtRiskReport(
  course: {
    code: string;
    title: string;
    departmentName: string;
    semesterName: string;
    academicSessionName: string;
    lecturerName: string;
    threshold: number;
  },
  rows: EligibilityRow[],
  heldSessions: number,
  totalSessions: number,
  generatedAt: Date = new Date(),
): AtRiskReportData {
  return {
    kind: 'at-risk',
    generatedAt: generatedAt.toISOString(),
    course,
    heldSessions,
    totalSessions,
    rows: atRiskRows(rows),
  };
}

/** CSV column headers for the at-risk list, in order. */
export const AT_RISK_CSV_HEADERS = [
  'Registration number',
  'Student name',
  'Course code',
  'Course title',
  'Department',
  'Attended',
  'Held',
  'Percentage',
  'Status',
] as const;

/**
 * The at-risk list as CSV — below the bar first, then close to
 * it, worst first. Formula injection is neutralized by the shared
 * CSV writer, and the file starts with a UTF-8 BOM so Excel
 * opens it as UTF-8.
 */
export function atRiskRowsToCsv(
  course: {
    code: string;
    title: string;
    departmentName: string;
  },
  rows: EligibilityRow[],
): string {
  const csvRows = atRiskRows(rows).map((row) => [
    row.regNumber,
    row.studentName,
    course.code,
    course.title,
    course.departmentName,
    row.attended,
    row.held,
    formatPercentage(row.percentage),
    bandLabel(row.band),
  ]);
  return toCsvWithBom([...AT_RISK_CSV_HEADERS], csvRows);
}
