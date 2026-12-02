import type { Company, Period } from '@/types';

import { parseYearMonth } from './year-month';

function yearOf(value: string): string {
  return String(parseYearMonth(value).year);
}

function rangeOf(start: string, end: Period['end']): string {
  if (end === 'present') {
    return `${yearOf(start)} — present`;
  }

  const first = yearOf(start);
  const last = yearOf(end);

  return first === last ? first : `${first} — ${last}`;
}

/**
 * The years a company covers, one range per role.
 *
 * Collapsing the roles into a single range would invent continuity: the two
 * freelance stretches are six years apart, and "2020 — present" would claim
 * work that never happened.
 */
export function formatCompanyYears(company: Company): string {
  return company.roles
    .map((role) => rangeOf(role.job.period.start, role.job.period.end))
    .join(', ');
}
