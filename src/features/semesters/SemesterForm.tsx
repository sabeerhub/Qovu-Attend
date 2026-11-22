import { useState, type FormEvent } from 'react';
import { supabase } from '@/lib/supabase';
import {
  createLecturerSemester,
  hasSemesterFormErrors,
  updateLecturerSemester,
  validateSemesterForm,
  type LecturerSemester,
  type SemesterFormErrors,
} from '@/lib/semesters';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

/**
 * Add / edit one of the lecturer's own semesters.
 *
 * Three fields only: semester name, academic session, start date.
 * No week count, no end date — weeks are gone from Qovu (v0.17.0)
 * and the start date is display-only information.
 *
 * Creating and editing go through the server-side RPCs
 * (`create_lecturer_semester`, `update_lecturer_semester`), which
 * validate everything server-side and resolve the lecturer from
 * the auth session. The academic session name is fixed at
 * creation and is not changed by editing. The start date can be
 * edited any time — nothing is computed from it, so there is no
 * lock rule.
 */
export function SemesterForm({
  initial,
  onSaved,
  onCancel,
}: {
  initial?: LecturerSemester | null;
  onSaved: () => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState(initial?.name ?? '');
  const [sessionName, setSessionName] = useState(initial?.sessionName ?? '');
  const [startDate, setStartDate] = useState(initial?.start_date ?? '');
  const [fieldErrors, setFieldErrors] = useState<SemesterFormErrors>({});
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    const errors = validateSemesterForm({ sessionName, name, startDate });
    if (hasSemesterFormErrors(errors)) {
      setFieldErrors(errors);
      return;
    }
    if (!supabase) {
      setError('Supabase is not configured yet.');
      return;
    }
    setLoading(true);
    if (initial) {
      const result = await updateLecturerSemester(supabase, initial.id, {
        name,
        startDate,
      });
      setLoading(false);
      if ('error' in result) {
        setError(result.error);
        return;
      }
    } else {
      const result = await createLecturerSemester(supabase, {
        sessionName,
        name,
        startDate,
      });
      setLoading(false);
      if ('error' in result) {
        setError(result.error);
        return;
      }
    }
    setFieldErrors({});
    onSaved();
  }

  return (
    <form onSubmit={onSubmit} className="flex max-w-md flex-col gap-4">
      <label className="flex flex-col gap-1.5 text-[13px] font-medium text-ink">
        Semester name
        <Input
          type="text"
          placeholder="First Semester"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={80}
        />
        {fieldErrors.name ? (
          <span className="text-[13px] font-normal text-danger" role="alert">
            {fieldErrors.name}
          </span>
        ) : null}
      </label>

      {initial ? (
        <p className="text-[13px] text-muted">
          Academic session: {initial.sessionName} (set when the semester was created)
        </p>
      ) : (
        <label className="flex flex-col gap-1.5 text-[13px] font-medium text-ink">
          Academic session
          <Input
            type="text"
            placeholder="2025/2026"
            value={sessionName}
            onChange={(e) => setSessionName(e.target.value)}
            maxLength={80}
          />
          {fieldErrors.sessionName ? (
            <span className="text-[13px] font-normal text-danger" role="alert">
              {fieldErrors.sessionName}
            </span>
          ) : null}
        </label>
      )}

      <label className="flex flex-col gap-1.5 text-[13px] font-medium text-ink">
        Start date
        <Input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
        {fieldErrors.startDate ? (
          <span className="text-[13px] font-normal text-danger" role="alert">
            {fieldErrors.startDate}
          </span>
        ) : null}
      </label>

      {error ? (
        <p className="text-[13px] text-danger" role="alert">
          {error}
        </p>
      ) : null}

      <div className="flex gap-2">
        <Button type="submit" disabled={loading}>
          {loading ? 'Saving…' : initial ? 'Save changes' : 'Add semester'}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
