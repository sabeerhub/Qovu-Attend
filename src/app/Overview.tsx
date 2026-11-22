import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useOverviewStats } from '@/hooks/useOverviewStats';
import {
  nextLectureDayLabel,
  nextLectureTimeRange,
  orderNextLectures,
} from '@/lib/nextLectures';
import {
  sessionInputForPlanEntry,
  type LecturePlanRow,
} from '@/lib/lecturePlan';
import {
  createDraftSession,
  type CreatedDraftSession,
} from '@/lib/sessionCreation';
import {
  hasSessionFormErrors,
  validateSessionForm,
} from '@/lib/sessionForm';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/badge';
import { EmptyState, ErrorState } from '@/components/ui/empty-state';
import { OverviewSkeleton } from '@/components/ui/skeleton';

/**
 * Overview dashboard (v0.18.0 rebuild). One hierarchy, not five
 * same-weight boxes: what is next comes first, the numbers support
 * it quietly, and everything else is a plain list.
 *
 * 1. Next lectures — the lecturer's own weekly timetable (My
 *    Lecture Plan): today first, then the next few days, each with
 *    a "Start session" action that reuses the plan flow (a Draft
 *    is created and opened in the session workspace). No plan
 *    rows: one quiet line pointing to My Lecture Plan — never an
 *    apology card.
 * 2. The department filter, directly above the content it filters
 *    (stats + recent sessions + courses with no sessions) — not
 *    first on the page. The plan rows above it are not filtered.
 * 3. Stats, quieter: 24px numbers in a plain row, not the old
 *    34px numbers in a heavy card. They support the top section;
 *    they are not the star.
 * 4. Recent sessions only. Recent records do not belong here —
 *    they live inside the session monitor.
 * 5. Courses with no sessions: a simple list, not a heavy card.
 *
 * Every number comes from a database query (useOverviewStats) —
 * nothing is hardcoded.
 */
export function Overview({
  onOpenSession,
  onOpenPlan,
}: {
  onOpenSession?: (session: CreatedDraftSession) => void;
  onOpenPlan?: () => void;
}) {
  const [departmentFilter, setDepartmentFilter] = useState<string>('');
  const [startingId, setStartingId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const state = useOverviewStats(departmentFilter || null);

  if (state.status === 'not-configured') {
    return (
      <EmptyState
        title="Supabase is not configured yet"
        description="Supabase is not connected yet. No statistics are shown until real data is connected."
      />
    );
  }
  if (state.status === 'loading') return <OverviewSkeleton />;
  if (state.status === 'error') return <ErrorState message={state.message} />;
  if (state.status === 'no-profile') {
    return (
      <EmptyState
        title="No lecturer profile found"
        description="Your account has no lecturer profile yet. Ask your university administrator to create one for your account."
      />
    );
  }

  const { stats, departments, recentSessions, attentionCourses, nextPlans, courses, profileId } =
    state;
  const items = [
    { label: 'Assigned departments', value: stats.departments },
    { label: 'Assigned courses', value: stats.courses },
    { label: 'Attendance sessions', value: stats.sessions },
    { label: 'Attendance records', value: stats.records },
  ];
  const next = orderNextLectures(nextPlans, new Date());

  /**
   * Turn one planned lecture into a Draft session and open it in
   * the session workspace — the same flow as My Lecture Plan's
   * "Start session" (see LecturePlanScreen): the date is the next
   * occurrence of the entry's weekday, the start time comes from
   * the plan, the title is the course title. The lecturer reviews
   * the headcount and activates from the monitor — nothing here
   * is final.
   */
  async function onStartSession(plan: LecturePlanRow) {
    if (!supabase) return;
    setActionError(null);
    const course = courses.find((c) => c.id === plan.course_id) ?? null;
    if (!course) {
      setActionError('This course is no longer in your assignments.');
      return;
    }
    const input = sessionInputForPlanEntry(plan, course, new Date());
    const errors = validateSessionForm({
      departmentId: course.department_id,
      courseId: course.id,
      title: input.title,
      lectureDate: input.lectureDate,
      startTime: input.startTime,
      headcount: null,
      qrExpiresInSeconds: input.qrExpiresInSeconds,
      lectureRoomId: null,
    });
    if (hasSessionFormErrors(errors)) {
      setActionError(
        'This lecture could not be turned into a session. Check the plan entry and try again.',
      );
      return;
    }
    setStartingId(plan.id);
    const result = await createDraftSession(supabase, {
      ...input,
      lecturerId: profileId,
    });
    setStartingId(null);
    if ('error' in result) {
      setActionError(result.error);
      return;
    }
    onOpenSession?.(result.session);
  }

  return (
    <div className="flex flex-col gap-8">
      {/* 1. Next lectures — the star: what is coming up, with the
          action to start it. */}
      <section>
        <h2 className="mb-3 text-[17px] font-semibold text-ink">Next lectures</h2>
        {next.length === 0 ? (
          <div className="flex flex-col gap-3">
            <p className="text-[13px] text-muted">
              No lectures planned yet. Add your weekly lectures in My Lecture Plan, and
              start a session from here when the lecture begins.
            </p>
            {onOpenPlan ? (
              <Button
                type="button"
                variant="secondary"
                onClick={onOpenPlan}
                className="w-full self-start sm:w-auto"
              >
                Open My Lecture Plan
              </Button>
            ) : null}
          </div>
        ) : (
          <ul className="flex flex-col divide-y divide-line">
            {next.map((item) => {
              const { plan } = item;
              return (
                <li
                  key={plan.id}
                  className="flex flex-col gap-3 py-4 first:pt-1 last:pb-0 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="text-[15px] font-medium text-ink">
                      {nextLectureDayLabel(item)}
                      {' · '}
                      {nextLectureTimeRange(plan)}
                      {plan.course
                        ? ` · ${plan.course.code} — ${plan.course.title}`
                        : ' · Unknown course'}
                    </p>
                    <p className="mt-1 text-[13px] text-muted">
                      {plan.course
                        ? `${plan.course.departmentName} · Level ${plan.course.level}`
                        : 'Course no longer available'}
                      {plan.room ? ` · ${plan.room}` : ''}
                    </p>
                  </div>
                  <Button
                    type="button"
                    disabled={startingId === plan.id}
                    onClick={() => void onStartSession(plan)}
                    className="w-full shrink-0 sm:w-auto"
                  >
                    {startingId === plan.id ? 'Starting…' : 'Start session'}
                  </Button>
                </li>
              );
            })}
          </ul>
        )}
        {actionError ? (
          <p className="mt-3 text-[13px] text-danger" role="alert">
            {actionError}
          </p>
        ) : null}
      </section>

      {/* 2. The filtered content: the filter sits directly above
          what it filters — stats, recent sessions, courses with no
          sessions. */}
      <div className="flex flex-col gap-6">
        <label className="flex w-full flex-col gap-2 text-[13px] font-medium text-ink sm:max-w-xs">
          Department
          <select
            className="h-11 rounded-lg border border-line bg-surface px-3 text-base text-ink md:h-9 md:text-sm"
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
          >
            <option value="">All departments</option>
            {departments.map((dept) => (
              <option key={dept.id} value={dept.id}>
                {dept.name}
              </option>
            ))}
          </select>
        </label>

        {/* Stats, quieter (v0.18.0): 24px numbers in a plain row
            under a hairline — they support the top section, they
            are not the star. */}
        <div className="border-t border-line pt-5">
          <div className="grid grid-cols-2 gap-x-6 gap-y-4 lg:grid-cols-4">
            {items.map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <p className="text-[24px] font-semibold leading-none tracking-tight text-ink">
                  {item.value}
                </p>
                <p className="text-[13px] text-muted">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <section>
          <h3 className="mb-1 text-[15px] font-semibold text-ink">Recent sessions</h3>
          {recentSessions.length === 0 ? (
            <p className="text-[13px] text-muted">No attendance sessions yet.</p>
          ) : (
            <ul className="flex flex-col divide-y divide-line">
              {recentSessions.map((session) => (
                <li key={session.id} className="flex items-center justify-between gap-4 py-3 first:pt-1 last:pb-0">
                  <div className="min-w-0">
                    <p className="truncate text-[17px] text-ink">
                      {session.courseCode ? `${session.courseCode} — ` : ''}
                      {session.title}
                    </p>
                    <p className="text-[13px] text-muted">
                      Lecture {session.lecture_number} · {session.lecture_date}
                    </p>
                  </div>
                  <StatusBadge status={session.status} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* 3. Courses with no sessions — a quiet list, not a card. */}
      <section>
        <h2 className="mb-3 text-[17px] font-semibold text-ink">
          Courses with no sessions this semester
        </h2>
        {stats.courses === 0 ? (
          <p className="text-[13px] text-muted">No courses assigned yet.</p>
        ) : attentionCourses.length === 0 ? (
          <p className="text-[13px] text-muted">
            Every assigned course has at least one session this semester.
          </p>
        ) : (
          <ul className="flex flex-col divide-y divide-line">
            {attentionCourses.map((course) => (
              <li key={course.id} className="flex flex-col gap-0.5 py-3 first:pt-1 last:pb-0">
                <p className="text-[17px] text-ink">
                  {course.code} — {course.title}
                </p>
                <p className="text-[13px] text-muted">
                  {course.departmentName} · {course.semesterName}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
