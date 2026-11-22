/**
 * Semester tests (v0.17.0) — lecturer-owned semesters, lectures
 * not weeks.
 *
 * A semester is a name + academic session + start date, nothing
 * else: no week count, no end date. One semester is current per
 * lecturer (the newest by default); "Make current" switches it.
 * The start date is display-only information, so there is no lock
 * rule — it can be edited any time.
 */
import { describe, expect, it, vi } from 'vitest';
import {
  createLecturerSemester,
  currentSemester,
  hasSemesterFormErrors,
  mapSemesterError,
  setCurrentSemester,
  updateLecturerSemester,
  validateSemesterForm,
  type LecturerSemester,
} from '@/lib/semesters';

function semester(overrides: Partial<LecturerSemester> = {}): LecturerSemester {
  return {
    id: 'sem-1',
    academic_session_id: 'sess-1',
    sessionName: '2025/2026',
    name: 'First Semester',
    start_date: '2025-09-01',
    end_date: null,
    is_current: false,
    created_at: '2025-09-01T08:00:00Z',
    ...overrides,
  };
}

describe('validateSemesterForm — three fields only', () => {
  it('accepts a name, an academic session and a start date', () => {
    const errors = validateSemesterForm({
      sessionName: '2025/2026',
      name: 'First Semester',
      startDate: '2025-09-01',
    });
    expect(errors).toEqual({});
    expect(hasSemesterFormErrors(errors)).toBe(false);
  });

  it('rejects a missing semester name or academic session name', () => {
    expect(
      validateSemesterForm({ sessionName: '2025/2026', name: '   ', startDate: '2025-09-01' })
        .name,
    ).toMatch(/Give the semester a name/);
    expect(
      validateSemesterForm({ sessionName: '', name: 'First Semester', startDate: '2025-09-01' })
        .sessionName,
    ).toMatch(/academic session/);
  });

  it('rejects names longer than 80 characters', () => {
    const long = 'x'.repeat(81);
    expect(
      validateSemesterForm({ sessionName: long, name: 'First Semester', startDate: '2025-09-01' })
        .sessionName,
    ).toMatch(/80 characters/);
    expect(
      validateSemesterForm({ sessionName: '2025/2026', name: long, startDate: '2025-09-01' })
        .name,
    ).toMatch(/80 characters/);
  });

  it('rejects a missing or impossible start date', () => {
    expect(
      validateSemesterForm({ sessionName: '2025/2026', name: 'First Semester', startDate: '' })
        .startDate,
    ).toMatch(/Choose a start date/);
    expect(
      validateSemesterForm({
        sessionName: '2025/2026',
        name: 'First Semester',
        startDate: '2025-02-30',
      }).startDate,
    ).toMatch(/valid date/);
    expect(
      validateSemesterForm({
        sessionName: '2025/2026',
        name: 'First Semester',
        startDate: 'not-a-date',
      }).startDate,
    ).toMatch(/valid date/);
  });

  it('never asks for a week count or an end date — the form has three fields', () => {
    const errors = validateSemesterForm({
      sessionName: '2025/2026',
      name: 'First Semester',
      startDate: '2025-09-01',
    });
    expect(Object.keys(errors)).toEqual([]);
  });
});

describe('currentSemester — one current semester', () => {
  it('returns null when there are no semesters', () => {
    expect(currentSemester([])).toBeNull();
  });

  it('returns the semester marked current', () => {
    const semesters = [
      semester({ id: 'old', is_current: false, created_at: '2025-01-01T08:00:00Z' }),
      semester({ id: 'current', is_current: true, created_at: '2025-09-01T08:00:00Z' }),
    ];
    expect(currentSemester(semesters)?.id).toBe('current');
  });

  it('falls back to the newest semester when none is marked current', () => {
    const semesters = [
      semester({ id: 'old', is_current: false, created_at: '2025-01-01T08:00:00Z' }),
      semester({ id: 'new', is_current: false, created_at: '2025-09-01T08:00:00Z' }),
    ];
    expect(currentSemester(semesters)?.id).toBe('new');
  });

  it('the marked current semester wins over a newer unmarked one', () => {
    const semesters = [
      semester({ id: 'marked', is_current: true, created_at: '2025-01-01T08:00:00Z' }),
      semester({ id: 'newer', is_current: false, created_at: '2025-09-01T08:00:00Z' }),
    ];
    expect(currentSemester(semesters)?.id).toBe('marked');
  });
});

describe('mapSemesterError', () => {
  it('maps the RPC error codes to plain words', () => {
    expect(mapSemesterError('lecturer_profile_not_found: x')).toContain('lecturer profile');
    expect(mapSemesterError('semester_not_found: x')).toBe(
      'This semester does not exist any more.',
    );
    expect(mapSemesterError('semester_duplicate: x')).toBe(
      'You already have a semester with this name in this academic session.',
    );
    expect(mapSemesterError('session_name_invalid: x')).toMatch(/academic session/);
    expect(mapSemesterError('semester_name_invalid: x')).toMatch(/semester a name/);
    expect(mapSemesterError('start_date_invalid: x')).toBe('Choose a start date.');
  });

  it('falls back to the detail after the colon, then a generic message', () => {
    expect(mapSemesterError('something_else: the database is down')).toBe(
      'the database is down',
    );
    expect(mapSemesterError('boom')).toBe('The semester could not be saved. Try again.');
  });
});

describe('createLecturerSemester', () => {
  it('calls the RPC with the three fields and returns the saved semester', async () => {
    const row = {
      id: 'sem-9',
      academic_session_id: 'sess-9',
      name: 'First Semester',
      start_date: '2025-09-01',
      end_date: null,
      is_current: true,
      created_at: '2025-09-01T08:00:00Z',
    };
    const rpc = vi.fn().mockResolvedValue({ data: row, error: null });
    const result = await createLecturerSemester({ rpc } as never, {
      sessionName: '2025/2026',
      name: 'First Semester',
      startDate: '2025-09-01',
    });
    expect(rpc).toHaveBeenCalledWith('create_lecturer_semester', {
      p_session_name: '2025/2026',
      p_name: 'First Semester',
      p_start_date: '2025-09-01',
    });
    expect(result).toEqual({
      semester: { ...row, sessionName: '2025/2026' },
    });
  });

  it('trims the names before sending them', async () => {
    const rpc = vi.fn().mockResolvedValue({
      data: {
        id: 'sem-9',
        academic_session_id: 'sess-9',
        name: 'First Semester',
        start_date: '2025-09-01',
        end_date: null,
        is_current: true,
        created_at: '2025-09-01T08:00:00Z',
      },
      error: null,
    });
    await createLecturerSemester({ rpc } as never, {
      sessionName: '  2025/2026  ',
      name: '  First Semester ',
      startDate: '2025-09-01',
    });
    expect(rpc).toHaveBeenCalledWith('create_lecturer_semester', {
      p_session_name: '2025/2026',
      p_name: 'First Semester',
      p_start_date: '2025-09-01',
    });
  });

  it('maps a duplicate name to plain words', async () => {
    const rpc = vi
      .fn()
      .mockResolvedValue({ data: null, error: { message: 'semester_duplicate: no' } });
    const result = await createLecturerSemester({ rpc } as never, {
      sessionName: '2025/2026',
      name: 'First Semester',
      startDate: '2025-09-01',
    });
    expect(result).toEqual({
      error: 'You already have a semester with this name in this academic session.',
    });
  });

  it('reports an error when the server returns no row', async () => {
    const rpc = vi.fn().mockResolvedValue({ data: null, error: null });
    const result = await createLecturerSemester({ rpc } as never, {
      sessionName: '2025/2026',
      name: 'First Semester',
      startDate: '2025-09-01',
    });
    expect(result).toEqual({ error: 'The semester could not be saved. Try again.' });
  });
});

describe('setCurrentSemester', () => {
  it('calls the RPC and reports success', async () => {
    const rpc = vi.fn().mockResolvedValue({
      data: { id: 'sem-1', is_current: true },
      error: null,
    });
    const result = await setCurrentSemester({ rpc } as never, 'sem-1');
    expect(rpc).toHaveBeenCalledWith('set_current_semester', { p_semester_id: 'sem-1' });
    expect(result).toEqual({ ok: true });
  });

  it('maps a missing semester to plain words', async () => {
    const rpc = vi
      .fn()
      .mockResolvedValue({ data: null, error: { message: 'semester_not_found: no' } });
    const result = await setCurrentSemester({ rpc } as never, 'gone');
    expect(result).toEqual({ error: 'This semester does not exist any more.' });
  });
});

describe('updateLecturerSemester — the start date can change any time', () => {
  it('calls the RPC with the new name and start date', async () => {
    const rpc = vi.fn().mockResolvedValue({
      data: { id: 'sem-1', is_current: false },
      error: null,
    });
    const result = await updateLecturerSemester({ rpc } as never, 'sem-1', {
      name: 'Second Semester',
      startDate: '2026-01-12',
    });
    expect(rpc).toHaveBeenCalledWith('update_lecturer_semester', {
      p_semester_id: 'sem-1',
      p_name: 'Second Semester',
      p_start_date: '2026-01-12',
    });
    expect(result).toEqual({ ok: true });
  });

  it('maps a duplicate rename to plain words', async () => {
    const rpc = vi
      .fn()
      .mockResolvedValue({ data: null, error: { message: 'semester_duplicate: no' } });
    const result = await updateLecturerSemester({ rpc } as never, 'sem-1', {
      name: 'First Semester',
      startDate: '2025-09-01',
    });
    expect(result).toEqual({
      error: 'You already have a semester with this name in this academic session.',
    });
  });
});
