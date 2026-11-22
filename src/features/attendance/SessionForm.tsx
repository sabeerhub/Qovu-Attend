import { useState, type FormEvent } from 'react';
import { supabase } from '@/lib/supabase';
import { createDraftSession } from '@/lib/sessionCreation';
import {
  QR_EXPIRY_OPTIONS,
  hasSessionFormErrors,
  validateSessionForm,
  type SessionFormErrors,
} from '@/lib/sessionForm';
import type { AssignedCourse, AssignedDepartment } from '@/hooks/useAssignments';
import type { LectureRoom } from '@/types/database';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const QR_EXPIRY_LABELS: Record<number, string> = {
  60: '1 minute (60 seconds)',
  300: '5 minutes (300 seconds)',
  600: '10 minutes (600 seconds)',
  900: '15 minutes (900 seconds)',
};

/**
 * Phase 1 session creation — Draft only. Department and course come
 * from the lecturer's authorized assignments; academic session and
 * semester are derived from the chosen course; lecturer id, timestamp
 * and status='draft' are set by the system, never taken from the form.
 * The lecturer sets the lecture date and start time freely
 * (product-owner decision 2026-11-16, overriding spec §6): the
 * semester date range no longer gates the date. A session has a date
 * and a start time only — there is no week field (v0.17.0: weeks are
 * gone from Qovu entirely). Its lecture number (Lecture 1, Lecture
 * 2, ...) is derived afterwards from the course's sessions in date
 * order (see ./lectures). Multiple sessions per course on one date
 * are allowed.
 *
 * Classroom passcode (Phase 2): a secure 6-digit passcode is generated
 * server-side when the session is activated, together with the QR
 * token, and shown once with the QR code. Only the passcode's SHA-256
 * hash is stored. There is no passcode setting on this form — the
 * passcode is issued at activation, not at creation.
 */
export function SessionForm({
  departments,
  courses,
  rooms,
  lecturerId,
  onCreated,
}: {
  departments: AssignedDepartment[];
  courses: AssignedCourse[];
  rooms: LectureRoom[];
  lecturerId: string;
  onCreated: () => void;
}) {
  const [departmentId, setDepartmentId] = useState('');
  const [courseId, setCourseId] = useState('');
  const [title, setTitle] = useState('');
  const [lectureDate, setLectureDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [headcount, setHeadcount] = useState('');
  const [qrExpiresInSeconds, setQrExpiresInSeconds] = useState(300);
  const [lectureRoomId, setLectureRoomId] = useState('');
  const [fieldErrors, setFieldErrors] = useState<SessionFormErrors>({});
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const departmentCourses = courses.filter((c) => c.department_id === departmentId);
  const selectedCourse = courses.find((c) => c.id === courseId) ?? null;
  const departmentRooms = rooms.filter((r) => r.department_id === departmentId);

  function onDepartmentChange(value: string) {
    setDepartmentId(value);
    setCourseId('');
    setLectureRoomId('');
    setFieldErrors({});
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setSuccess(false);
    const errors = validateSessionForm({
      departmentId,
      courseId,
      title,
      lectureDate,
      startTime,
      headcount: headcount === '' ? null : Number(headcount),
      qrExpiresInSeconds,
      lectureRoomId: lectureRoomId === '' ? null : lectureRoomId,
    });
    if (hasSessionFormErrors(errors)) {
      setFieldErrors(errors);
      return;
    }
    if (!supabase || !selectedCourse) {
      setError('Supabase is not configured yet.');
      return;
    }
    setLoading(true);
    const result = await createDraftSession(supabase, {
      courseId: selectedCourse.id,
      lecturerId,
      semesterId: selectedCourse.semester_id,
      lectureRoomId: lectureRoomId === '' ? null : lectureRoomId,
      title,
      lectureDate,
      startTime,
      headcount: headcount === '' ? null : Number(headcount),
      qrExpiresInSeconds,
    });
    setLoading(false);
    if ('error' in result) {
      setError(result.error);
      return;
    }
    setSuccess(true);
    setFieldErrors({});
    setTitle('');
    setLectureDate('');
    setStartTime('');
    setHeadcount('');
    onCreated();
  }

  return (
    <form onSubmit={onSubmit} className="flex max-w-md flex-col gap-4">
      <label className="flex flex-col gap-1.5 text-[13px] font-medium text-ink">
        Department
        <select
          className="h-9 rounded-lg border border-line bg-surface px-3 text-sm text-ink"
          value={departmentId}
          onChange={(e) => onDepartmentChange(e.target.value)}
        >
          <option value="">Choose a department</option>
          {departments.map((dept) => (
            <option key={dept.id} value={dept.id}>
              {dept.name}
            </option>
          ))}
        </select>
        {fieldErrors.departmentId ? (
          <span className="text-[13px] font-normal text-danger" role="alert">
            {fieldErrors.departmentId}
          </span>
        ) : null}
      </label>

      <label className="flex flex-col gap-1.5 text-[13px] font-medium text-ink">
        Course
        <select
          className="h-9 rounded-lg border border-line bg-surface px-3 text-sm text-ink"
          value={courseId}
          onChange={(e) => setCourseId(e.target.value)}
          disabled={departmentId === ''}
        >
          <option value="">Choose a course</option>
          {departmentCourses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.code} — {course.title}
            </option>
          ))}
        </select>
        {fieldErrors.courseId ? (
          <span className="text-[13px] font-normal text-danger" role="alert">
            {fieldErrors.courseId}
          </span>
        ) : null}
      </label>

      {selectedCourse ? (
        <p className="text-[13px] text-muted">
          {selectedCourse.academicSessionName} · {selectedCourse.semesterName}
        </p>
      ) : null}

      <label className="flex flex-col gap-1.5 text-[13px] font-medium text-ink">
        Attendance title / lecture topic
        <Input
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Introduction to React Hooks"
        />
        {fieldErrors.title ? (
          <span className="text-[13px] font-normal text-danger" role="alert">
            {fieldErrors.title}
          </span>
        ) : null}
      </label>

      <div className="grid grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5 text-[13px] font-medium text-ink">
          Lecture date
          <Input
            required
            type="date"
            value={lectureDate}
            onChange={(e) => setLectureDate(e.target.value)}
          />
          {fieldErrors.lectureDate ? (
            <span className="text-[13px] font-normal text-danger" role="alert">
              {fieldErrors.lectureDate}
            </span>
          ) : null}
        </label>

        <label className="flex flex-col gap-1.5 text-[13px] font-medium text-ink">
          Lecture start time
          <Input
            required
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
          />
          {fieldErrors.startTime ? (
            <span className="text-[13px] font-normal text-danger" role="alert">
              {fieldErrors.startTime}
            </span>
          ) : null}
        </label>
      </div>

      <label className="flex flex-col gap-1.5 text-[13px] font-medium text-ink">
        Lecture room (optional)
        <select
          className="h-9 rounded-lg border border-line bg-surface px-3 text-sm text-ink"
          value={lectureRoomId}
          onChange={(e) => setLectureRoomId(e.target.value)}
          disabled={departmentId === ''}
        >
          <option value="">No room</option>
          {departmentRooms.map((room) => (
            <option key={room.id} value={room.id}>
              {room.name}
              {room.building ? ` — ${room.building}` : ''}
            </option>
          ))}
        </select>
        {departmentId !== '' && departmentRooms.length === 0 ? (
          <span className="text-[13px] font-normal text-muted">
            No lecture rooms registered for this department.
          </span>
        ) : null}
      </label>

      <label className="flex flex-col gap-1.5 text-[13px] font-medium text-ink">
        Expected / physically counted student total
        <Input
          type="number"
          min={0}
          step={1}
          value={headcount}
          onChange={(e) => setHeadcount(e.target.value)}
          placeholder="60"
        />
        {fieldErrors.headcount ? (
          <span className="text-[13px] font-normal text-danger" role="alert">
            {fieldErrors.headcount}
          </span>
        ) : null}
      </label>

      <label className="flex flex-col gap-1.5 text-[13px] font-medium text-ink">
        QR code expiry
        <select
          className="h-9 rounded-lg border border-line bg-surface px-3 text-sm text-ink"
          value={qrExpiresInSeconds}
          onChange={(e) => setQrExpiresInSeconds(Number(e.target.value))}
        >
          {QR_EXPIRY_OPTIONS.map((seconds) => (
            <option key={seconds} value={seconds}>
              {QR_EXPIRY_LABELS[seconds]}
            </option>
          ))}
        </select>
        {fieldErrors.qrExpiresInSeconds ? (
          <span className="text-[13px] font-normal text-danger" role="alert">
            {fieldErrors.qrExpiresInSeconds}
          </span>
        ) : null}
      </label>

      <p className="text-[13px] text-muted">
        When this session is activated, a QR code and a 6-digit classroom passcode are
        generated and shown once. Students scan the code or enter the passcode to submit
        attendance — no student account is needed.
      </p>

      {error ? (
        <p className="text-[13px] text-danger" role="alert">
          {error}
        </p>
      ) : null}
      {success ? (
        <p className="text-[13px] text-success" role="status">
          Session created as a draft.
        </p>
      ) : null}
      <Button
        type="submit"
        disabled={loading}
        className="w-full sm:w-auto sm:self-start"
      >
        {loading ? 'Creating…' : 'Create draft session'}
      </Button>
    </form>
  );
}
