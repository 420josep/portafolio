import type { Project, YearMonth } from '@/types';

import { currentYearMonth, toMonthIndex } from './year-month';

function endIndex(project: Project, reference: YearMonth): number {
  return toMonthIndex(project.period.end === 'present' ? reference : project.period.end);
}

/**
 * Orders projects most recent first, by end date and then by start date.
 * Projects that share an employer window keep the order of the catalog, which
 * is where their relative importance is expressed.
 */
export function compareProjectsByRecency(
  a: Project,
  b: Project,
  reference: YearMonth = currentYearMonth(),
): number {
  return (
    endIndex(b, reference) - endIndex(a, reference) ||
    toMonthIndex(b.period.start) - toMonthIndex(a.period.start)
  );
}

export function sortProjectsByRecency(
  projects: readonly Project[],
  reference?: YearMonth,
): readonly Project[] {
  return [...projects].sort((a, b) =>
    reference === undefined
      ? compareProjectsByRecency(a, b)
      : compareProjectsByRecency(a, b, reference),
  );
}
