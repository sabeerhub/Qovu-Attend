/**
 * Lecture numbering tests (v0.17.0) — weeks are gone from Qovu.
 *
 * The unit is the LECTURE: for one course, its sessions in date
 * order are Lecture 1, Lecture 2, Lecture 3, and so on. The number
 * is derived, never stored. Draft sessions get their number from
 * date order too. Numbers shift if a session is deleted or
 * re-dated — that is fine, they are recomputed every time.
 */
import { describe, expect, it } from 'vitest';
import {
  compareLectureOrder,
  lectureNumberFor,
  lectureNumbers,
  sortSessionsByLectureOrder,
  type LectureOrderSession,
} from '@/lib/lectures';

function s(
  id: string,
  lectureDate: string,
  createdAt = `${lectureDate}T08:00:00Z`,
  courseId = 'c1',
): LectureOrderSession {
  return { id, course_id: courseId, lecture_date: lectureDate, created_at: createdAt };
}

describe('lectureNumbers — date order', () => {
  it('numbers sessions 1, 2, 3 in date order, whatever order they arrive in', () => {
    const numbers = lectureNumbers([
      s('s3', '2026-01-19'),
      s('s1', '2026-01-05'),
      s('s2', '2026-01-12'),
    ]);
    expect(numbers.get('s1')).toBe(1);
    expect(numbers.get('s2')).toBe(2);
    expect(numbers.get('s3')).toBe(3);
  });

  it('numbers each course separately — courses never share a count', () => {
    const numbers = lectureNumbers([
      s('a1', '2026-01-05', '2026-01-05T08:00:00Z', 'c1'),
      s('b1', '2026-01-05', '2026-01-05T08:00:00Z', 'c2'),
      s('a2', '2026-01-12', '2026-01-12T08:00:00Z', 'c1'),
      s('b2', '2026-01-12', '2026-01-12T08:00:00Z', 'c2'),
    ]);
    expect(numbers.get('a1')).toBe(1);
    expect(numbers.get('a2')).toBe(2);
    expect(numbers.get('b1')).toBe(1);
    expect(numbers.get('b2')).toBe(2);
  });

  it('an empty list numbers nothing', () => {
    expect(lectureNumbers([]).size).toBe(0);
  });

  it('a single session is Lecture 1', () => {
    expect(lectureNumbers([s('only', '2026-03-02')]).get('only')).toBe(1);
  });
});

describe('lectureNumbers — ties', () => {
  it('two sessions on the same date break the tie by creation order', () => {
    const numbers = lectureNumbers([
      s('late', '2026-01-05', '2026-01-05T09:00:00Z'),
      s('early', '2026-01-05', '2026-01-05T08:00:00Z'),
    ]);
    expect(numbers.get('early')).toBe(1);
    expect(numbers.get('late')).toBe(2);
  });

  it('an exact created_at tie breaks by id, deterministically', () => {
    const first = lectureNumbers([
      s('b', '2026-01-05', '2026-01-05T08:00:00Z'),
      s('a', '2026-01-05', '2026-01-05T08:00:00Z'),
    ]);
    const second = lectureNumbers([
      s('a', '2026-01-05', '2026-01-05T08:00:00Z'),
      s('b', '2026-01-05', '2026-01-05T08:00:00Z'),
    ]);
    expect(first.get('a')).toBe(1);
    expect(first.get('b')).toBe(2);
    expect(second.get('a')).toBe(1);
    expect(second.get('b')).toBe(2);
  });
});

describe('lectureNumbers — drafts and shifting numbers', () => {
  it('a Draft session gets its number from date order, like any other', () => {
    const numbers = lectureNumbers([
      s('held', '2026-01-12'),
      s('draft', '2026-01-05'),
    ]);
    expect(numbers.get('draft')).toBe(1);
    expect(numbers.get('held')).toBe(2);
  });

  it('numbers shift when a session is deleted or re-dated — derived, never stored', () => {
    const before = lectureNumbers([
      s('s1', '2026-01-05'),
      s('s2', '2026-01-12'),
      s('s3', '2026-01-19'),
    ]);
    expect(before.get('s3')).toBe(3);
    // s2 deleted: s3 becomes Lecture 2.
    const afterDelete = lectureNumbers([s('s1', '2026-01-05'), s('s3', '2026-01-19')]);
    expect(afterDelete.get('s3')).toBe(2);
    // s3 re-dated before s1: s3 becomes Lecture 1.
    const afterRedate = lectureNumbers([
      s('s1', '2026-01-05'),
      s('s2', '2026-01-12'),
      s('s3', '2026-01-02'),
    ]);
    expect(afterRedate.get('s3')).toBe(1);
    expect(afterRedate.get('s1')).toBe(2);
  });

  it('a held-only view keeps the derived numbers (the caller passes the full list)', () => {
    // Eligibility/analytics number from the full list, then show
    // only held lectures — the numbers never restart at 1.
    const all = [
      s('draft', '2026-01-05'),
      s('held', '2026-01-12'),
    ];
    expect(lectureNumberFor(s('held', '2026-01-12'), all)).toBe(2);
  });
});

describe('lectureNumberFor', () => {
  it('returns the session’s number', () => {
    const sessions = [s('s1', '2026-01-05'), s('s2', '2026-01-12')];
    expect(lectureNumberFor(s('s2', '2026-01-12'), sessions)).toBe(2);
  });

  it('returns null when the session is not in the list', () => {
    expect(lectureNumberFor(s('ghost', '2026-01-05'), [s('s1', '2026-01-05')])).toBeNull();
  });
});

describe('sortSessionsByLectureOrder', () => {
  it('sorts by date, then creation order, and never mutates the input', () => {
    const input = [s('s3', '2026-01-19'), s('s1', '2026-01-05'), s('s2', '2026-01-12')];
    const sorted = sortSessionsByLectureOrder(input);
    expect(sorted.map((x) => x.id)).toEqual(['s1', 's2', 's3']);
    expect(input.map((x) => x.id)).toEqual(['s3', 's1', 's2']);
  });

  it('compareLectureOrder is a total order: date, then created_at, then id', () => {
    expect(compareLectureOrder(s('a', '2026-01-05'), s('b', '2026-01-06'))).toBeLessThan(0);
    expect(compareLectureOrder(s('a', '2026-01-05'), s('a', '2026-01-05'))).toBe(0);
    expect(
      compareLectureOrder(
        s('b', '2026-01-05', '2026-01-05T08:00:00Z'),
        s('a', '2026-01-05', '2026-01-05T08:00:00Z'),
      ),
    ).toBeGreaterThan(0);
  });
});
