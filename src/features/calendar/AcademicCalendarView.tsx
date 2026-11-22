import type { AcademicSessionWithSemesters } from '@/hooks/useAssignments';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';

/**
 * Academic calendar (Phase 1): the academic sessions and semesters
 * referenced by the lecturer's assigned courses, shown with their
 * names and start dates only. There is no "current teaching week"
 * any more (v0.17.0: weeks are gone from Qovu entirely) — a
 * semester is a name, an academic session and a start date, and
 * lectures are counted per course, not per week. Semesters the
 * lecturer owns are managed under My Semesters.
 */
export function AcademicCalendarView({
  academicSessions,
}: {
  academicSessions: AcademicSessionWithSemesters[];
}) {
  if (academicSessions.length === 0) {
    return (
      <EmptyState
        title="No academic calendar yet"
        description="No academic sessions or semesters are configured for your assigned courses yet. Add a semester under My Semesters."
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {academicSessions.map((session) => (
        <Card key={session.id}>
          <CardHeader>
            <CardTitle>{session.name}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <p className="text-[13px] text-muted">Starts {session.start_date}</p>
            {session.semesters.length === 0 ? (
              <p className="text-[13px] text-muted">No semesters configured for this session.</p>
            ) : (
              <ul className="flex flex-col divide-y divide-line">
                {session.semesters.map((semester) => (
                  <li key={semester.id} className="flex flex-col gap-0.5 py-3 first:pt-0 last:pb-0">
                    <p className="text-[15px] text-ink">{semester.name}</p>
                    <p className="text-[13px] text-muted">Starts {semester.start_date}</p>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
