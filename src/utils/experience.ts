import type {
  ExperienceLevel,
  ExperienceSummary,
  MonthInterval,
  Period,
  PeriodPrecision,
  Project,
  TechnologyCategory,
  TechnologyCategoryGroup,
  TechnologyDefinition,
  TechnologyExperience,
  TechnologyId,
  YearMonth,
} from '@/types';

import { boundsOf, calendarMonths, effortMonths, mergeIntervals } from './intervals';
import { currentYearMonth, fromMonthIndex, toMonthIndex } from './year-month';

/**
 * Thresholds for the derived level. They are explicit rules over measured data
 * rather than a subjective judgement, and they are published in the UI so that
 * anyone can check why a technology lands on a given level.
 */
export const LEVEL_THRESHOLDS = {
  core: { months: 36, projects: 3 },
  advanced: { months: 18, projects: 2 },
  intermediate: { months: 6, projects: 1 },
} as const;

export function deriveLevel(months: number, projectCount: number): ExperienceLevel {
  if (projectCount === 0) {
    return 'declared';
  }

  if (months >= LEVEL_THRESHOLDS.core.months && projectCount >= LEVEL_THRESHOLDS.core.projects) {
    return 'core';
  }

  if (
    months >= LEVEL_THRESHOLDS.advanced.months &&
    projectCount >= LEVEL_THRESHOLDS.advanced.projects
  ) {
    return 'advanced';
  }

  if (months >= LEVEL_THRESHOLDS.intermediate.months) {
    return 'intermediate';
  }

  return 'foundational';
}

/** Translates a period into month indexes, resolving open-ended periods. */
export function resolvePeriod(period: Period, referenceMonth: YearMonth): MonthInterval {
  const start = toMonthIndex(period.start);
  const end = toMonthIndex(period.end === 'present' ? referenceMonth : period.end);

  if (end < start) {
    throw new Error(
      `Invalid period: ${period.start} ends before it starts (${String(period.end)}).`,
    );
  }

  return { start, end };
}

export interface TechnologyExperienceInput {
  readonly projects: readonly Project[];
  readonly technologies: Readonly<Record<TechnologyId, TechnologyDefinition>>;
  /** Month that open-ended periods resolve against. Defaults to today. */
  readonly referenceMonth?: YearMonth;
}

interface TechnologyUsage {
  intervals: MonthInterval[];
  primaryIntervals: MonthInterval[];
  projectIds: string[];
  supportingProjectIds: string[];
  precision: PeriodPrecision;
}

/**
 * Computes per-technology experience from the project catalog.
 *
 * Rules applied:
 * 1. Calendar months come from merged intervals: a month where two projects
 *    overlap counts once.
 * 2. Effort accumulated per project is computed separately (`effortMonths`) and
 *    is never presented as years of experience.
 * 3. A technology with no dated projects stays as declared knowledge, with zero
 *    months, instead of receiving an estimate.
 * 4. If any attached period is approximate, the result is flagged approximate.
 * 5. Primary use (what a project was built with) is measured apart from
 *    supporting use (a specific fix or a maintained module), so a technology
 *    touched occasionally over many years does not outrank a daily one.
 */
export function buildTechnologyExperience(
  input: TechnologyExperienceInput,
): readonly TechnologyExperience[] {
  const referenceMonth = input.referenceMonth ?? currentYearMonth();
  const usageByTechnology = new Map<TechnologyId, TechnologyUsage>();

  for (const project of input.projects) {
    const interval = resolvePeriod(project.period, referenceMonth);

    const entries: readonly (readonly [TechnologyId, boolean])[] = [
      ...project.technologies.map((id) => [id, true] as const),
      ...(project.supportingTechnologies ?? []).map((id) => [id, false] as const),
    ];

    for (const [technologyId, isPrimary] of entries) {
      if (!(technologyId in input.technologies)) {
        throw new Error(
          `Project "${project.id}" references an unknown technology: "${technologyId}".`,
        );
      }

      const usage = usageByTechnology.get(technologyId) ?? {
        intervals: [],
        primaryIntervals: [],
        projectIds: [],
        supportingProjectIds: [],
        precision: 'exact',
      };

      usage.intervals.push(interval);

      if (isPrimary) {
        usage.primaryIntervals.push(interval);
      }

      if (!usage.projectIds.includes(project.id)) {
        usage.projectIds.push(project.id);
      }

      if (!isPrimary && !project.technologies.includes(technologyId)) {
        usage.supportingProjectIds.push(project.id);
      }

      if (project.period.precision === 'approximate') {
        usage.precision = 'approximate';
      }

      usageByTechnology.set(technologyId, usage);
    }
  }

  const entries = Object.entries(input.technologies) as [TechnologyId, TechnologyDefinition][];

  return entries
    .map(([id, definition]): TechnologyExperience => {
      const usage = usageByTechnology.get(id);

      if (!usage) {
        return {
          id,
          name: definition.name,
          category: definition.category,
          evidence: 'declared',
          calendarMonths: 0,
          primaryMonths: 0,
          supportingMonths: 0,
          effortMonths: 0,
          firstUse: null,
          lastUse: null,
          intervals: [],
          projectCount: 0,
          projectIds: [],
          supportingProjectIds: [],
          precision: 'exact',
          level: 'declared',
          note: definition.note,
        };
      }

      const merged = mergeIntervals(usage.intervals);
      const bounds = boundsOf(merged);
      const months = calendarMonths(merged);
      const primaryMonths = calendarMonths(usage.primaryIntervals);
      const primaryProjectCount = usage.projectIds.length - usage.supportingProjectIds.length;

      return {
        id,
        name: definition.name,
        category: definition.category,
        evidence: 'project',
        calendarMonths: months,
        primaryMonths,
        supportingMonths: months - primaryMonths,
        effortMonths: effortMonths(usage.intervals),
        firstUse: bounds ? fromMonthIndex(bounds.start) : null,
        lastUse: bounds ? fromMonthIndex(bounds.end) : null,
        intervals: merged,
        projectCount: usage.projectIds.length,
        projectIds: usage.projectIds,
        supportingProjectIds: usage.supportingProjectIds,
        precision: usage.precision,
        level: deriveLevel(primaryMonths, primaryProjectCount),
        note: definition.note,
      };
    })
    .sort(
      (a, b) =>
        b.primaryMonths - a.primaryMonths ||
        b.calendarMonths - a.calendarMonths ||
        b.projectCount - a.projectCount ||
        a.name.localeCompare(b.name, 'en'),
    );
}

export function groupTechnologiesByCategory(
  technologies: readonly TechnologyExperience[],
  categories: readonly TechnologyCategory[],
): readonly TechnologyCategoryGroup[] {
  return [...categories]
    .sort((a, b) => a.order - b.order)
    .map((category): TechnologyCategoryGroup => {
      const items = technologies.filter((technology) => technology.category === category.id);

      return {
        category,
        technologies: items,
        maxCalendarMonths: items.reduce(
          (max, technology) => Math.max(max, technology.primaryMonths),
          0,
        ),
      };
    })
    .filter((group) => group.technologies.length > 0);
}

export function buildExperienceSummary(
  technologies: readonly TechnologyExperience[],
  projects: readonly Project[],
  referenceMonth: YearMonth = currentYearMonth(),
): ExperienceSummary {
  const intervals = projects.map((project) => resolvePeriod(project.period, referenceMonth));
  const bounds = boundsOf(mergeIntervals(intervals));

  return {
    totalCalendarMonths: calendarMonths(intervals),
    technologiesWithProjects: technologies.filter(
      (technology) => technology.evidence === 'project',
    ).length,
    declaredTechnologies: technologies.filter((technology) => technology.evidence === 'declared')
      .length,
    projectCount: projects.length,
    firstRecordedMonth: bounds ? fromMonthIndex(bounds.start) : null,
    lastRecordedMonth: bounds ? fromMonthIndex(bounds.end) : null,
    hasApproximateData: projects.some((project) => project.period.precision === 'approximate'),
  };
}

/** Technologies backed by project experience, highest first. */
export function getPrimaryTechnologies(
  technologies: readonly TechnologyExperience[],
  limit: number,
): readonly TechnologyExperience[] {
  return technologies.filter((technology) => technology.evidence === 'project').slice(0, limit);
}
