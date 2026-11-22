import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import {
  currentSemester,
  setCurrentSemester,
  type LecturerSemester,
} from '@/lib/semesters';
import { SemesterForm } from './SemesterForm';
import { Button } from '@/components/ui/button';
import { EmptyState, LoadingState } from '@/components/ui/empty-state';

/**
 * My Semesters — the lecturer's own semesters, and only theirs.
 *
 * A semester is a name + academic session + start date, nothing
 * else: no week count, no end date, no shared calendar, no admin.
 * A lecturer at one university and a lecturer at another each set
 * their own dates and never see each other's. The newest semester
 * is current by default; "Make current" switches it. New courses
 * and sessions default to the current semester.
 *
 * The list is loaded by lecturer id (own rows only — the RLS
 * policy returns the caller's own semesters). The seeded example
 * semester belongs to no lecturer, so it does not appear here;
 * it stays readable in the course form so existing courses keep
 * working. Writes go through the server-side RPCs only.
 */
interface SemesterRow {
  id: string;
  academic_session_id: string;
  name: string;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  created_at: string;
  academic_sessions: { name: string } | null;
}

export function SemesterScreen() {
  const [state, setState] = useState<
    | { status: 'loading' }
    | { status: 'error'; message: string }
    | { status: 'no-profile' }
    | { status: 'ready'; semesters: LecturerSemester[] }
  >({ status: 'loading' });
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<LecturerSemester | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [makingCurrentId, setMakingCurrentId] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!supabase) {
      setState({ status: 'error', message: 'Supabase is not configured yet.' });
      return;
    }
    setState({ status: 'loading' });
    try {
      const { data: userData, error: userError } = await supabase.auth.getUser();
      if (userError) throw new Error(userError.message);
      const uid = userData.user?.id;
      if (!uid) {
        setState({ status: 'no-profile' });
        return;
      }
      const { data: profileData, error: profileError } = await supabase
        .from('lecturer_profiles')
        .select('id')
        .eq('user_id', uid)
        .maybeSingle();
      if (profileError) throw new Error(profileError.message);
      const profileId = (profileData as { id: string } | null)?.id;
      if (!profileId) {
        setState({ status: 'no-profile' });
        return;
      }
      const { data, error } = await supabase
        .from('semesters')
        .select(
          'id, academic_session_id, name, start_date, end_date, is_current, created_at, academic_sessions(name)',
        )
        .eq('lecturer_id', profileId)
        .order('start_date', { ascending: false });
      if (error) throw new Error(error.message);
      const semesters = ((data ?? []) as unknown as SemesterRow[]).map((row) => ({
        id: row.id,
        academic_session_id: row.academic_session_id,
        sessionName: row.academic_sessions?.name ?? '',
        name: row.name,
        start_date: row.start_date,
        end_date: row.end_date,
        is_current: row.is_current,
        created_at: row.created_at,
      }));
      setState({ status: 'ready', semesters });
    } catch (err: unknown) {
      setState({
        status: 'error',
        message: err instanceof Error ? err.message : 'The semesters could not be loaded.',
      });
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function makeCurrent(semester: LecturerSemester) {
    if (!supabase) return;
    setActionError(null);
    setMakingCurrentId(semester.id);
    const result = await setCurrentSemester(supabase, semester.id);
    setMakingCurrentId(null);
    if ('error' in result) {
      setActionError(result.error);
      return;
    }
    await load();
  }

  if (state.status === 'loading') {
    return <LoadingState label="Loading your semesters…" />;
  }
  if (state.status === 'error') {
    return (
      <EmptyState
        title="Semesters could not be loaded"
        description={state.message}
        actionLabel="Try again"
        onAction={() => void load()}
      />
    );
  }
  if (state.status === 'no-profile') {
    return (
      <EmptyState
        title="No lecturer profile yet"
        description="Your account has no lecturer profile yet. Ask your university administrator to create one for your account."
      />
    );
  }

  const current = currentSemester(state.semesters);

  if (showForm || editing) {
    return (
      <SemesterForm
        initial={editing}
        onSaved={() => {
          setShowForm(false);
          setEditing(null);
          void load();
        }}
        onCancel={() => {
          setShowForm(false);
          setEditing(null);
        }}
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-xl text-[15px] text-muted">
          Your semesters. New courses and sessions use the current semester
          {current ? ` — ${current.name} (${current.sessionName})` : ''}. Each
          university sets its own dates; a semester here is only a name, an
          academic session and a start date.
        </p>
        <Button
          onClick={() => {
            setActionError(null);
            setShowForm(true);
          }}
        >
          Add semester
        </Button>
      </div>

      {actionError ? (
        <p className="text-[13px] text-danger" role="alert">
          {actionError}
        </p>
      ) : null}

      {state.semesters.length === 0 ? (
        <EmptyState
          title="No semesters yet"
          description="Add your first semester — for example First Semester, 2025/2026 — and it becomes the current one. New courses and sessions will use it."
          actionLabel="Add semester"
          onAction={() => setShowForm(true)}
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {state.semesters.map((semester) => (
            <li
              key={semester.id}
              className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-4 md:flex-row md:items-center md:justify-between"
            >
              <div>
                <p className="text-[15px] font-medium text-ink">
                  {semester.name}
                  {semester.is_current ? (
                    <span className="ml-2 rounded-full bg-accent/10 px-2 py-0.5 text-[12px] font-medium text-accent">
                      Current
                    </span>
                  ) : null}
                </p>
                <p className="mt-0.5 text-[13px] text-muted">
                  {semester.sessionName} · Starts {semester.start_date}
                </p>
              </div>
              <div className="flex gap-2">
                {!semester.is_current ? (
                  <Button
                    variant="secondary"
                    disabled={makingCurrentId !== null}
                    onClick={() => void makeCurrent(semester)}
                  >
                    {makingCurrentId === semester.id ? 'Making current…' : 'Make current'}
                  </Button>
                ) : null}
                <Button
                  variant="secondary"
                  onClick={() => {
                    setActionError(null);
                    setEditing(semester);
                  }}
                >
                  Edit
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
