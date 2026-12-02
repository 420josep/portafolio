import type { Project, YearMonth } from '@/types';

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
