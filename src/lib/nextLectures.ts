/**
 * "Next lectures" for the Overview dashboard (v0.18.0).
 *
 * The top of the dashboard is the lecturer's own weekly timetable
 * (My Lecture Plan): today first, then the next few days. No fake
 * data — every row is one of the lecturer's own plan entries, and
 * the date is the next occurrence of that entry's weekday (today
 * when it is today, never a past date — see nextOccurrence in
 * ./lecturePlan).
 *
 * Pure and tested: ordering and labels live here, the component
 * only renders what this returns.
 */
import {
  dayName,
  nextOccurrence,
  toHHMM,
  type LecturePlanRow,
} from './lecturePlan';

/** How many planned lectures the dashboard shows at most. */
export const NEXT_LECTURES_LIMIT = 5;

/** One planned lecture, ordered for the dashboard. */
export interface NextLecture {
  plan: LecturePlanRow;
  /** Days until it happens: 0 = today, 1 = tomorrow, up to 6. */
  daysUntil: number;
  /** The calendar date it happens on (YYYY-MM-DD, local). */
  date: string;
}

/**
 * The planned lectures in dashboard order: fewest days away first,
 * then earliest start time within a day. Today (daysUntil 0) comes
 * before tomorrow, tomorrow before the day after, and so on — the
 * week wraps, so from a Sunday, Monday's lectures are tomorrow.
 * Capped at `limit` (default 5); the input is untouched.
 */
export function orderNextLectures(
  plans: readonly LecturePlanRow[],
  today: Date,
  limit: number = NEXT_LECTURES_LIMIT,
): NextLecture[] {
  const todayDay = today.getDay(); // 0 = Sunday .. 6 = Saturday
  const dated: NextLecture[] = plans.map((plan) => ({
    plan,
    daysUntil: (plan.day_of_week - todayDay + 7) % 7,
    date: nextOccurrence(plan.day_of_week, today),
  }));
  dated.sort((a, b) => {
    if (a.daysUntil !== b.daysUntil) return a.daysUntil - b.daysUntil;
    return a.plan.start_time.localeCompare(b.plan.start_time);
  });
  return dated.slice(0, limit);
}

/**
 * Short date for a YYYY-MM-DD date: "Thu 26 Nov". Parses the date
 * as a local date (no timezone shift), so the weekday shown is the
 * lecturer's own. Returns the input unchanged for anything that is
 * not a valid date.
 */
export function formatShortDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate;
  const date = new Date(
    Number(match[1]),
    Number(match[2]) - 1,
    Number(match[3]),
  );
  if (Number.isNaN(date.getTime())) return isoDate;
  const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()];
  const month = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ][date.getMonth()];
  return `${weekday} ${date.getDate()} ${month}`;
}

/**
 * The day label for one planned lecture: "Today" when it is today,
 * "Tomorrow" when it is tomorrow, otherwise the short date
 * ("Thu 26 Nov"). The date is always within the next week, so the
 * weekday + date is unambiguous.
 */
export function nextLectureDayLabel(next: NextLecture): string {
  if (next.daysUntil === 0) return 'Today';
  if (next.daysUntil === 1) return 'Tomorrow';
  return formatShortDate(next.date);
}

/** "08:00 – 10:00", or just "08:00" when there is no end time. */
export function nextLectureTimeRange(plan: LecturePlanRow): string {
  const start = toHHMM(plan.start_time);
  const end = plan.end_time ? toHHMM(plan.end_time) : '';
  return end ? `${start} – ${end}` : start;
}

/** Day label for one planned lecture, from its weekday (1–6). */
export function nextLectureWeekday(plan: LecturePlanRow): string {
  return dayName(plan.day_of_week);
}
