import type { SessionStatus } from '../types/database';

/**
 * Allowed session lifecycle transitions (spec §7, ATTENDANCE_RULES.md).
 * `closed -> active` (reopen) is allowed only before finalization.
 * `archived` is terminal. `finalized` can only go to `archived`.
 */
const ALLOWED_TRANSITIONS: Readonly<Record<SessionStatus, readonly SessionStatus[]>> = {
  draft: ['active', 'archived'],
  active: ['closed'],
  closed: ['finalized', 'active'],
  finalized: ['archived'],
  archived: [],
};

export function canTransitionSession(from: SessionStatus, to: SessionStatus): boolean {
  return ALLOWED_TRANSITIONS[from].includes(to);
}

export function isFinalized(status: SessionStatus): boolean {
  return status === 'finalized' || status === 'archived';
}
