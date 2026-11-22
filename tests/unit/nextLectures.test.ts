import { describe, expect, it } from 'vitest';
import {
  formatShortDate,
  nextLectureDayLabel,
  nextLectureTimeRange,
  nextLectureWeekday,
  orderNextLectures,
  type NextLecture,
} from '@/lib/nextLectures';
import type { LecturePlanRow } from '@/lib/lecturePlan';

// 2026-11-17 is a Tuesday; 2026-11-15 is the Sunday before it.
const TUESDAY = new Date(2026, 10, 17, 9, 0, 0);
const SUNDAY = new Date(2026, 10, 15, 9, 0, 0);

function makePlan(overrides: Partial<LecturePlanRow> & { id: string }): LecturePlanRow {
  return {
    id: overrides.id,
    lecturer_id: 'lecturer-1',
    course_id: overrides.course_id ?? 'course-1',
    day_of_week: overrides.day_of_week ?? 2,
    start_time: overrides.start_time ?? '08:00:00',
    end_time: overrides.end_time ?? null,
    room: overrides.room ?? null,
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

describe('orderNextLectures (v0.18.0)', () => {
  it('puts today first, then the next days in order', () => {
    const plans = [
      makePlan({ id: 'mon', day_of_week: 1, start_time: '08:00:00' }),
      makePlan({ id: 'wed', day_of_week: 3, start_time: '08:00:00' }),
      makePlan({ id: 'tue', day_of_week: 2, start_time: '08:00:00' }),
    ];
    const ordered = orderNextLectures(plans, TUESDAY);
    expect(ordered.map((n) => n.plan.id)).toEqual(['tue', 'wed', 'mon']);
    expect(ordered.map((n) => n.daysUntil)).toEqual([0, 1, 6]);
  });

  it('sorts by start time within a day', () => {
    const plans = [
      makePlan({ id: 'late', day_of_week: 2, start_time: '14:00:00' }),
      makePlan({ id: 'early', day_of_week: 2, start_time: '08:00:00' }),
      makePlan({ id: 'mid', day_of_week: 2, start_time: '10:00:00' }),
    ];
    expect(orderNextLectures(plans, TUESDAY).map((n) => n.plan.id)).toEqual([
      'early',
      'mid',
      'late',
    ]);
  });

  it('wraps the week: from a Sunday, Monday is tomorrow', () => {
    const plans = [
      makePlan({ id: 'sat', day_of_week: 6, start_time: '08:00:00' }),
      makePlan({ id: 'mon', day_of_week: 1, start_time: '08:00:00' }),
    ];
    const ordered = orderNextLectures(plans, SUNDAY);
    expect(ordered.map((n) => n.plan.id)).toEqual(['mon', 'sat']);
    expect(ordered.map((n) => n.daysUntil)).toEqual([1, 6]);
  });

  it('dates are the next occurrence, never a past date', () => {
    const plans = [makePlan({ id: 'mon', day_of_week: 1, start_time: '08:00:00' })];
    const [next] = orderNextLectures(plans, TUESDAY);
    expect(next.date).toBe('2026-11-23');
  });

  it('caps at five by default and honours a custom limit', () => {
    const plans = Array.from({ length: 7 }, (_, i) =>
      makePlan({ id: `p${i}`, day_of_week: 2, start_time: `0${i + 1}:00:00` }),
    );
    expect(orderNextLectures(plans, TUESDAY)).toHaveLength(5);
    expect(orderNextLectures(plans, TUESDAY, 2)).toHaveLength(2);
  });

  it('returns an empty list when there is no plan', () => {
    expect(orderNextLectures([], TUESDAY)).toEqual([]);
  });

  it('never mutates the input', () => {
    const plans = [
      makePlan({ id: 'wed', day_of_week: 3, start_time: '08:00:00' }),
      makePlan({ id: 'tue', day_of_week: 2, start_time: '08:00:00' }),
    ];
    const before = plans.map((p) => p.id);
    orderNextLectures(plans, TUESDAY);
    expect(plans.map((p) => p.id)).toEqual(before);
  });
});

describe('nextLectureDayLabel (v0.18.0)', () => {
  function nextFor(daysUntil: number, date: string): NextLecture {
    return { plan: makePlan({ id: 'x' }), daysUntil, date };
  }

  it('says Today for today and Tomorrow for tomorrow', () => {
    expect(nextLectureDayLabel(nextFor(0, '2026-11-17'))).toBe('Today');
    expect(nextLectureDayLabel(nextFor(1, '2026-11-18'))).toBe('Tomorrow');
  });

  it('shows the short date for later days', () => {
    expect(nextLectureDayLabel(nextFor(2, '2026-11-19'))).toBe('Thu 19 Nov');
    expect(nextLectureDayLabel(nextFor(6, '2026-11-23'))).toBe('Mon 23 Nov');
  });
});

describe('formatShortDate (v0.18.0)', () => {
  it('formats a date as weekday, day, short month', () => {
    expect(formatShortDate('2026-11-19')).toBe('Thu 19 Nov');
    expect(formatShortDate('2026-01-05')).toBe('Mon 5 Jan');
  });

  it('returns anything invalid unchanged', () => {
    expect(formatShortDate('not a date')).toBe('not a date');
    expect(formatShortDate('')).toBe('');
  });
});

describe('nextLectureTimeRange and weekday (v0.18.0)', () => {
  it('shows a range when there is an end time, start only otherwise', () => {
    expect(
      nextLectureTimeRange(makePlan({ id: 'a', end_time: '10:00:00' })),
    ).toBe('08:00 – 10:00');
    expect(nextLectureTimeRange(makePlan({ id: 'b', end_time: null }))).toBe('08:00');
  });

  it('names the weekday', () => {
    expect(nextLectureWeekday(makePlan({ id: 'a', day_of_week: 5 }))).toBe('Friday');
  });
});
