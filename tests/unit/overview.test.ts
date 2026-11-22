import { describe, expect, it, vi } from 'vitest';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { Overview } from '@/app/Overview';
import type { OverviewState } from '@/hooks/useOverviewStats';
import type { LecturePlanRow } from '@/lib/lecturePlan';
import type { AssignedCourse } from '@/hooks/useAssignments';

const mockState = vi.hoisted(() => ({ current: null as unknown as OverviewState }));

vi.mock('@/hooks/useOverviewStats', () => ({
  useOverviewStats: () => mockState.current,
}));

function makePlan(overrides: Partial<LecturePlanRow> & { id: string }): LecturePlanRow {
  return {
    id: overrides.id,
    lecturer_id: 'lecturer-1',
    course_id: overrides.course_id ?? 'course-1',
    day_of_week: overrides.day_of_week ?? 2,
    start_time: overrides.start_time ?? '08:00:00',
    end_time: overrides.end_time ?? '10:00:00',
    room: overrides.room ?? 'LT1',
    created_at: '2026-11-17T00:00:00Z',
    updated_at: '2026-11-17T00:00:00Z',
    course: overrides.course ?? {
      id: 'course-1',
      code: 'CIT 301',
      title: 'Web Technology',
      level: 200,
      departmentName: 'Information Technology',
    },
  };
}

function makeCourse(overrides: Partial<AssignedCourse> & { id: string }): AssignedCourse {
  return {
    department_id: 'dept-1',
    semester_id: 'semester-1',
    code: 'CIT 301',
    title: 'Web Technology',
    level: 200,
    credit_unit: 3,
    eligibility_threshold: 75,
    created_at: '2026-11-17T00:00:00Z',
    departmentName: 'Information Technology',
    semesterName: 'First Semester',
    academicSessionName: '2025/2026',
    semester: null,
    ...overrides,
  };
}

function readyState(): Extract<OverviewState, { status: 'ready' }> {
  return {
    status: 'ready',
    stats: { departments: 2, courses: 3, sessions: 4, records: 120 },
    departments: [
      {
        id: 'dept-1',
        faculty_id: 'fac-1',
        name: 'Information Technology',
        code: 'IT',
        created_at: '2026-11-17T00:00:00Z',
        facultyName: 'Computing',
      },
    ],
    recentSessions: [
      {
        id: 'session-1',
        title: 'Web Technology',
        lecture_date: '2026-11-17',
        lecture_number: 3,
        status: 'finalized',
        courseCode: 'CIT 301',
      },
    ],
    attentionCourses: [
      {
        id: 'course-2',
        code: 'CIT 305',
        title: 'Database Systems',
        departmentName: 'Information Technology',
        semesterName: 'First Semester',
      },
    ],
    nextPlans: [makePlan({ id: 'plan-1' })],
    courses: [makeCourse({ id: 'course-1' })],
    profileId: 'lecturer-1',
  };
}

function renderOverview(): string {
  return renderToString(
    createElement(Overview, { onOpenSession: () => {}, onOpenPlan: () => {} }),
  );
}

describe('Overview rebuild (v0.18.0) — one hierarchy', () => {
  it('puts Next lectures first, then stats, then recent sessions', () => {
    mockState.current = readyState();
    const html = renderOverview();
    const nextAt = html.indexOf('Next lectures');
    const sessionsAt = html.indexOf('Recent sessions');
    const attentionAt = html.indexOf('Courses with no sessions this semester');
    expect(nextAt).toBeGreaterThan(-1);
    expect(sessionsAt).toBeGreaterThan(nextAt);
    expect(attentionAt).toBeGreaterThan(sessionsAt);
  });

  it('shows a Start session action for each next lecture', () => {
    mockState.current = readyState();
    const html = renderOverview();
    expect(html).toContain('Start session');
    expect(html).toContain('CIT 301 — Web Technology');
    expect(html).toContain('08:00 – 10:00');
  });

  it('has no Recent records section and no Upcoming lectures apology card', () => {
    mockState.current = readyState();
    const html = renderOverview();
    expect(html).not.toContain('Recent records');
    expect(html).not.toContain('Recent activity');
    expect(html).not.toContain('Upcoming lectures');
    expect(html).not.toContain('not enabled yet');
  });

  it('keeps the department filter above the stats, not first on the page', () => {
    mockState.current = readyState();
    const html = renderOverview();
    expect(html).toContain('All departments');
    expect(html).toContain('Information Technology');
    expect(html.indexOf('All departments')).toBeGreaterThan(html.indexOf('Next lectures'));
  });

  it('renders quieter stats: 24px numbers, never the old 34px', () => {
    mockState.current = readyState();
    const html = renderOverview();
    expect(html).toContain('text-[24px]');
    expect(html).not.toContain('text-[34px]');
    expect(html).toContain('Assigned departments');
    expect(html).toContain('Attendance records');
  });

  it('shows recent sessions with their lecture number', () => {
    mockState.current = readyState();
    const html = renderOverview();
    // renderToString splits JSX text and expressions with <!-- -->,
    // so assert the pieces rather than one contiguous string.
    expect(html).toContain('Lecture');
    expect(html).toContain('2026-11-17');
    expect(html).toContain('Finalized');
  });

  it('points to My Lecture Plan with one quiet line when nothing is planned', () => {
    const state = readyState();
    state.nextPlans = [];
    mockState.current = state;
    const html = renderOverview();
    expect(html).toContain('No lectures planned yet.');
    expect(html).toContain('Open My Lecture Plan');
    expect(html).not.toContain('Start session');
  });

  it('says no courses are assigned yet when the lecturer has none', () => {
    const state = readyState();
    state.stats = { departments: 0, courses: 0, sessions: 0, records: 0 };
    state.attentionCourses = [];
    state.courses = [];
    mockState.current = state;
    const html = renderOverview();
    expect(html).toContain('No courses assigned yet.');
    expect(html).not.toContain('Every assigned course has at least one session');
  });

  it('renders the loading skeleton while data loads', () => {
    mockState.current = { status: 'loading' };
    const html = renderOverview();
    expect(html).toContain('Loading overview');
  });
});
