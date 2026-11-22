export type SessionStatus = 'draft' | 'active' | 'closed' | 'finalized' | 'archived';

export type AttendanceRecordStatus =
  | 'verified'
  | 'manual'
  | 'pending'
  | 'rejected'
  | 'suspicious';

export interface University {
  id: string;
  name: string;
  short_name: string | null;
  logo_url: string | null;
  created_at: string;
}

export interface Faculty {
  id: string;
  university_id: string;
  name: string;
  created_at: string;
}

export interface Department {
  id: string;
  faculty_id: string;
  name: string;
  code: string | null;
  created_at: string;
}

export interface LecturerProfile {
  id: string;
  user_id: string;
  full_name: string;
  email: string;
  staff_id: string | null;
  created_at: string;
}

export interface LecturerAssignment {
  id: string;
  lecturer_id: string;
  department_id: string;
  course_id: string | null;
  role: 'lecturer' | 'admin';
  created_at: string;
}

export interface AcademicSession {
  id: string;
  /** Null on lecturer-owned sessions (no university row). */
  university_id: string | null;
  name: string;
  start_date: string;
  /** Null on lecturer-owned sessions (never asked for). */
  end_date: string | null;
  /** Null on the seeded example session; the owner otherwise. */
  lecturer_id: string | null;
  created_at: string;
}

export interface Semester {
  id: string;
  academic_session_id: string;
  name: string;
  start_date: string;
  /** Null on lecturer-owned semesters (never asked for). */
  end_date: string | null;
  /** Null on the seeded example semester; the owner otherwise. */
  lecturer_id: string | null;
  /** One current semester per lecturer (v0.17.0). */
  is_current: boolean;
  created_at: string;
}

export interface Course {
  id: string;
  department_id: string;
  semester_id: string;
  code: string;
  title: string;
  level: number;
  credit_unit: number | null;
  /**
   * Eligibility (v0.11.0): the attendance bar for this course, in
   * percent. Default 75; the lecturer changes it per course through
   * the `set_eligibility_threshold` RPC. Range 0–100, enforced by
   * a database CHECK constraint.
   */
  eligibility_threshold: number;
  created_at: string;
}

export interface LectureRoom {
  id: string;
  department_id: string | null;
  name: string;
  building: string | null;
  capacity: number | null;
  latitude: number | null;
  longitude: number | null;
  created_at: string;
}

/**
 * My Lecture Plan (v0.8.0): one row of a lecturer's own weekly
 * timetable. day_of_week is 1 = Monday .. 6 = Saturday. start_time
 * and end_time are HH:MM:SS strings from Postgres `time` columns.
 * A plan entry is deleted with its course (ON DELETE CASCADE).
 */
export interface LecturePlan {
  id: string;
  lecturer_id: string;
  course_id: string;
  day_of_week: number;
  start_time: string;
  end_time: string | null;
  room: string | null;
  created_at: string;
  updated_at: string;
}

/**
 * Course roster (v0.9.0): one registered student in a course.
 * reg_number is stored normalized (trimmed + uppercased) by a
 * database trigger, so "u19/cs/001" and "U19/CS/001" are the same
 * student. student_name is optional. A row is deleted with its
 * course (ON DELETE CASCADE).
 */
export interface CourseStudent {
  id: string;
  course_id: string;
  reg_number: string;
  student_name: string | null;
  created_at: string;
}

export interface AttendanceSession {
  id: string;
  course_id: string;
  lecturer_id: string;
  semester_id: string;
  lecture_room_id: string | null;
  title: string;
  lecture_date: string;
  /** Lecture start time (HH:MM), set by the lecturer. Null on sessions created before v0.4.1. */
  start_time: string | null;
  headcount: number | null;
  qr_expires_in_seconds: number;
  status: SessionStatus;
  created_at: string;
  updated_at: string;
  /** SHA-256 hash of the live QR token, or null before first activation. Never the token itself. */
  qr_token_hash: string | null;
  /** When the live QR token was issued (server-side expiry = this + qr_expires_in_seconds). */
  qr_token_issued_at: string | null;
  /** SHA-256 hash of the classroom passcode, or null before first activation. */
  passcode_hash: string | null;
  /**
   * Phase 4 — lecturer anchor: the lecturer's device location at
   * activation. Student submissions are checked server-side against
   * this point. Null on sessions activated before v0.5.0 (those
   * refuse submissions until closed and reopened).
   */
  anchor_latitude: number | null;
  anchor_longitude: number | null;
  /** Reported GPS accuracy in metres at capture, or null when the device gave none. */
  anchor_accuracy_meters: number | null;
  anchor_captured_at: string | null;
  /** Allowed distance in metres from the anchor (default 50). */
  location_radius_meters: number;
}

export interface AttendanceRecord {
  id: string;
  session_id: string;
  registration_number: string;
  student_name: string | null;
  status: AttendanceRecordStatus;
  verification_method: string | null;
  manual_reason: string | null;
  /** Stable per-(session, student) key; a retried submission returns the original record. */
  idempotency_key: string | null;
  /**
   * Phase 4 — SHA-256 hash of the submitting device's fingerprint.
   * Hash only; raw device attributes never leave the phone. Null on
   * manual records (lecturer-attested, no device check).
   */
  device_fingerprint_hash: string | null;
  /**
   * Face check (v0.10.0) — live selfie, optional. The Storage path
   * of the photo (sessions/<session_id>/<record_id>.jpg, never a
   * public URL) and the 16-hex-char average hash of the frame.
   * Both are null on records submitted without a photo and on
   * manual records. The photo is deleted when the session is
   * Finalized and `selfie_path` is cleared; the hash and the
   * review flag stay.
   */
  selfie_path: string | null;
  selfie_hash: string | null;
  /**
   * Face check (v0.10.0) — true when the same selfie hash was used
   * for a different registration number in this session. Review
   * only: it never rejects a submission and never changes a status
   * on its own. The lecturer confirms or dismisses it in the
   * session workspace. Null means "not flagged".
   */
  face_review: boolean | null;
  submitted_at: string;
}

/**
 * Phase 4 — device binding. First submission from a device locks it
 * to one registration number, across all sessions. Only the hash is
 * stored; there is no row here a lecturer can read from the client
 * (service-role only, via the Edge Functions).
 */
export interface DeviceRegistration {
  device_fingerprint_hash: string;
  registration_number: string;
  first_seen_at: string;
}

export interface AttendanceAuditLog {
  id: string;
  session_id: string | null;
  record_id: string | null;
  lecturer_id: string | null;
  action: string;
  previous_status: string | null;
  new_status: string | null;
  reason: string | null;
  created_at: string;
}

/**
 * Refused-tries log (v0.16.0) — why a submission was refused.
 * One row per logged refusal, written by the `attendance-submit`
 * Edge Function only (service role); the lecturer reads only
 * attempts for their own sessions. A refused try is NEVER
 * attendance: it is never counted in any summary and never
 * affects eligibility. No device data is stored here at all.
 */
export type AttendanceAttemptReason =
  | 'already_submitted'
  | 'device_already_used'
  | 'device_registered_to_other'
  | 'outside_hall'
  | 'location_imprecise'
  | 'not_on_class_list'
  | 'selfie_missing';

export interface AttendanceAttempt {
  id: string;
  session_id: string;
  registration_number: string;
  reason: AttendanceAttemptReason;
  attempted_at: string;
}
