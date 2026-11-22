import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAssignments, type AssignedCourse, type AssignedDepartment } from './useAssignments';
import {
  countDistinctCourses,
  countDistinctDepartments,
  courseIdsForDepartment,
  coursesWithNoSessions,
  distinctCourseIds,
} from '@/lib/assignments';
import { lectureNumbers } from '@/lib/lectures';
import type { LecturePlanRow } from '@/lib/lecturePlan';
import type { SessionStatus } from '@/types/database';

export interface OverviewStats {
  departments: number;
  courses: number;
  sessions: number;
  records: number;
}

export interface RecentSession {
  id: string;
  title: string;
  lecture_date: string;
  /** Lecture number within the course (date order). */
  lecture_number: number;
  status: SessionStatus;
  courseCode: string | null;
}

export interface AttentionCourse {
  id: string;
  code: string;
  title: string;
  departmentName: string;
  semesterName: string;
}

export type OverviewState =
  | { status: 'not-configured' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'no-profile' }
  | {
      status: 'ready';
      stats: OverviewStats;
      departments: AssignedDepartment[];
      recentSessions: RecentSession[];
      attentionCourses: AttentionCourse[];
      /** The lecturer's own plan rows (My Lecture Plan), unfiltered:
          "Next lectures" is about what is coming up, not one
          department. Ordered by weekday, then start time. */
      nextPlans: LecturePlanRow[];
      /** All assigned courses (for "Start session" from a plan row). */
      courses: AssignedCourse[];
      /** The lecturer profile id (for "Start session"). */
      profileId: string;
    };

interface SessionRow {
  id: string;
  course_id: string;
  semester_id: string;
  title: string;
  lecture_date: string;
  status: SessionStatus;
  created_at: string;
  courses: { code: string } | null;
}

interface PlanCourseJoin {
  id: string;
  code: string;
  title: string;
  level: number;
  departments: { name: string } | null;
}

interface PlanRowRaw {
  id: string;
  lecturer_id: string;
  course_id: string;
  day_of_week: number;
  start_time: string;
  end_time: string | null;
  room: string | null;
  created_at: string;
  updated_at: string;
  courses: PlanCourseJoin | null;
}

/**
 * Overview data, calculated from actual database records — never
 * hardcoded. Department and course counts are DISTINCT counts over
 * the lecturer's assignments (a null course_id is a department-level
 * assignment, not a course). When `departmentId` is set, statistics,
 * recent sessions and attention courses are re-queried filtered to
 * that department's assigned courses. The plan rows ("Next lectures")
 * are NOT filtered — the top of the dashboard is about what is
 * coming up for the lecturer, not one department.
 */
export function useOverviewStats(departmentId: string | null): OverviewState {
  const assignmentsState = useAssignments();
  const [state, setState] = useState<OverviewState>({ status: 'loading' });

  useEffect(() => {
    if (assignmentsState.status === 'not-configured') {
      setState({ status: 'not-configured' });
      return;
    }
    if (assignmentsState.status === 'loading') {
      setState({ status: 'loading' });
      return;
    }
    if (assignmentsState.status === 'error') {
      setState({ status: 'error', message: assignmentsState.message });
      return;
    }
    if (assignmentsState.status === 'no-profile') {
      setState({ status: 'no-profile' });
      return;
    }
    if (!supabase) {
      setState({ status: 'not-configured' });
      return;
    }

    const { assignments, departments, courses } = assignmentsState.data;
    const filteredCourses: AssignedCourse[] = departmentId
      ? courses.filter((c) => c.department_id === departmentId)
      : courses;
    const courseIds = departmentId
      ? courseIdsForDepartment(assignments, departmentId)
      : distinctCourseIds(assignments);

    let cancelled = false;
    (async () => {
      try {
        const sessionQuery = courseIds.length > 0
          ? supabase
              .from('attendance_sessions')
              .select(
                'id, course_id, semester_id, title, lecture_date, status, created_at, courses(code)',
              )
              .in('course_id', courseIds)
              .order('created_at', { ascending: false })
          : null;
        const sessionRes = sessionQuery
          ? await sessionQuery
          : { data: [] as SessionRow[], error: null };
        if (sessionRes.error) throw new Error(sessionRes.error.message);
        const sessions = (sessionRes.data ?? []) as SessionRow[];
        const sessionIds = sessions.map((s) => s.id);

        const [recordCountRes, planRes] = await Promise.all([
          sessionIds.length > 0
            ? supabase
                .from('attendance_records')
                .select('id', { count: 'exact', head: true })
                .in('session_id', sessionIds)
            : Promise.resolve({ count: 0, error: null }),
          // The lecturer's own plan rows (RLS) — for "Next lectures".
          // The department filter does not apply here: the top of
          // the dashboard is about what is coming up, not one
          // department. Recent records are NOT loaded any more
          // (v0.18.0): records live inside the session monitor,
          // not on the dashboard.
          supabase
            .from('lecture_plans')
            .select(
              'id, lecturer_id, course_id, day_of_week, start_time, end_time, room, created_at, updated_at, ' +
                'courses(id, code, title, level, departments(name))',
            )
            .order('day_of_week')
            .order('start_time'),
        ]);
        if (recordCountRes.error) throw new Error(recordCountRes.error.message);
        if (planRes.error) throw new Error(planRes.error.message);

        if (cancelled) return;
        const nextPlans: LecturePlanRow[] = ((planRes.data ?? []) as unknown as PlanRowRaw[]).map(
          (row) => {
            const { courses: joined, ...rest } = row;
            return {
              ...rest,
              course: joined
                ? {
                    id: joined.id,
                    code: joined.code,
                    title: joined.title,
                    level: joined.level,
                    departmentName: joined.departments?.name ?? 'Unknown department',
                  }
                : null,
            };
          },
        );
        // Lecture numbers come from the full loaded set (this
        // hook loads every session for the visible courses), in
        // date order per course — see ./lectures.
        const numbers = lectureNumbers(sessions);
        const sessionKeys = new Set(sessions.map((s) => `${s.course_id}:${s.semester_id}`));
        const attention = coursesWithNoSessions(filteredCourses, sessionKeys).map((c) => ({
          id: c.id,
          code: c.code,
          title: c.title,
          departmentName: c.departmentName,
          semesterName: c.semesterName,
        }));
        setState({
          status: 'ready',
          stats: {
            departments: departmentId ? 1 : countDistinctDepartments(assignments),
            courses: departmentId
              ? filteredCourses.length
              : countDistinctCourses(assignments),
            sessions: sessions.length,
            records: recordCountRes.count ?? 0,
          },
          departments,
          recentSessions: sessions.slice(0, 5).map((s) => ({
            id: s.id,
            title: s.title,
            lecture_date: s.lecture_date,
            lecture_number: numbers.get(s.id) ?? 0,
            status: s.status,
            courseCode: s.courses?.code ?? null,
          })),
          attentionCourses: attention,
          nextPlans,
          courses,
          profileId: assignmentsState.data.profile.id,
        });
      } catch (err: unknown) {
        if (!cancelled) {
          setState({
            status: 'error',
            message: err instanceof Error ? err.message : 'Could not load overview.',
          });
        }
      }
    })();
    return () => {
      cancelled = true;
    };
    // Re-run when assignments resolve or the department filter changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [assignmentsState, departmentId]);

  return state;
}
