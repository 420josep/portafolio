import type { Project, YearMonth } from '@/types';

import { resolvePeriod } from './experience';
import { toMonthIndex } from './year-month';

/**
 * Ordering context: where each role starts, so a company's projects stay
 * together.
 *
 * Sorting by date alone does not work here. End date puts a long project that
 * finished late above a short one started two years later; start date splits a
 * flagship that ran for years away from the role it belongs to. So the role
 * decides the block, and inside the block the catalog order decides, which is
 * where relative importance is expressed by hand.
 */
export interface ProjectOrderContext {
  /** Start month of each role, keyed by job id. */
  readonly roleStarts: ReadonlyMap<string, YearMonth>;
}

function roleIndex(project: Project, context: ProjectOrderContext): number {
  const roleStart = project.jobId === undefined ? undefined : context.roleStarts.get(project.jobId);

  return toMonthIndex(roleStart ?? project.period.start);
}

/**
 * Orders projects most recent role first, keeping the catalog order within each
 * role. Pass the projects in catalog order: that order is the tie-break.
 */
export function sortProjectsByRecency(
  projects: readonly Project[],
  context?: Partial<ProjectOrderContext>,
): readonly Project[] {
  const resolved: ProjectOrderContext = { roleStarts: context?.roleStarts ?? new Map() };

  return projects
    .map((project, index) => ({ project, index }))
    .sort(
      (a, b) =>
        roleIndex(b.project, resolved) - roleIndex(a.project, resolved) || a.index - b.index,
    )
    .map((entry) => entry.project);
}

/**
 * Orders one company's projects by their own dates, most recently worked on
 * first. This is the ordering a company page needs, and it is deliberately not
 * the one above: inside a single role every project shares the same role start,
 * so `sortProjectsByRecency` would fall straight through to catalog order.
 *
 * End month leads, because what I worked on last is what reads as current: a
 * flagship that ran until October outranks a short job started in August and
 * finished the same month. Start month breaks the tie, and catalog order has
 * the last word so two projects with identical dates keep their authored
 * importance.
 */
export function sortProjectsByDate(
  projects: readonly Project[],
  asOf: YearMonth,
): readonly Project[] {
  return projects
    .map((project, index) => ({ project, index, window: resolvePeriod(project.period, asOf) }))
    .sort(
      (a, b) => b.window.end - a.window.end || b.window.start - a.window.start || a.index - b.index,
    )
    .map((entry) => entry.project);
}
