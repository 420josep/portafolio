import type {
  ExperienceLevel,
  ExperienceSummary,
  Job,
  MonthInterval,
  MonthsSource,
  Period,
  PeriodPrecision,
  Project,
  ResolvedUsage,
  Technology,
  TechnologyCategory,
  TechnologyCategoryGroup,
  TechnologyExperience,
  UsageRole,
  UsageSpan,
  YearMonth,
} from '@/types';

import { boundsOf, calendarMonths, mergeIntervals } from './intervals';
import { currentYearMonth, fromMonthIndex, toMonthIndex } from './year-month';

/**
 * Thresholds for the derived level. They are explicit rules over the declared
 * data rather than a subjective judgement, and they are published in the UI so
 * that anyone can check why a technology lands on a given level.
 *
 * `roles` counts roles, not projects: three projects at one employer sharing a
 * single declared figure are one piece of evidence, not three.
 */
export const LEVEL_THRESHOLDS = {
  core: { months: 36, roles: 3 },
  advanced: { months: 18, roles: 2 },
  intermediate: { months: 6, roles: 1 },
} as const;

/**
 * The level describes depth as the main tool, so it is fed by primary months
 * and primary roles only. `declared` means no recorded use at all; supporting
 * use alone never reaches past the first level.
 */
export function deriveLevel(months: number, roleCount: number): ExperienceLevel {
  if (roleCount === 0) {
    return 'declared';
  }

  if (months >= LEVEL_THRESHOLDS.core.months && roleCount >= LEVEL_THRESHOLDS.core.roles) {
    return 'core';
  }

  if (months >= LEVEL_THRESHOLDS.advanced.months && roleCount >= LEVEL_THRESHOLDS.advanced.roles) {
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
  readonly technologies: readonly Technology[];
  readonly usage: readonly ResolvedUsage[];
}

function lengthOf(interval: MonthInterval): number {
  return interval.end - interval.start + 1;
}

function overlaps(a: MonthInterval, b: MonthInterval): boolean {
  return a.start <= b.end && b.start <= a.end;
}

function sumMonths(records: readonly ResolvedUsage[]): number {
  return records.reduce((total, record) => total + record.months, 0);
}

/**
 * Declared months, never allowed past the calendar.
 *
 * Months are self-reported, so overlapping roles could add up past the time
 * that actually existed; the window is the ceiling. Exceeding it is a data
 * error rather than something to paper over: the validator reports it, and
 * this only keeps the UI from printing an impossible figure.
 */
function boundedMonths(records: readonly ResolvedUsage[]): number {
  return Math.min(sumMonths(records), calendarMonths(records.map((record) => record.window)));
}

/**
 * One span per merged window, carrying the months declared inside it.
 *
 * Declared months say how much, not when, so a span is never narrowed into a
 * shorter bar: the window keeps its real dates and `intensity` records how
 * much of it was actual use. Narrowing it would invent dates.
 */
function buildSpans(records: readonly ResolvedUsage[]): readonly UsageSpan[] {
  return mergeIntervals(records.map((record) => record.window)).map((interval): UsageSpan => {
    const inside = records.filter((record) => overlaps(record.window, interval));
    const length = lengthOf(interval);
    const activeMonths = Math.min(sumMonths(inside), length);
    const role: UsageRole = inside.some((record) => record.role === 'primary')
      ? 'primary'
      : 'supporting';
    const monthsSource: MonthsSource = inside.some((record) => record.monthsSource === 'estimated')
      ? 'estimated'
      : 'declared';

    return {
      interval,
      activeMonths,
      role,
      intensity: length === 0 ? 0 : activeMonths / length,
      monthsSource,
    };
  });
}

/**
 * Computes per-technology experience from the declared usage records.
 *
 * Rules applied:
 * 1. The magnitude is the months declared, not the length of the roles. Two
 *    years at an employer never implies two years of every tool on its stack.
 * 2. The window comes from dates and is reported separately, so a technology
 *    touched occasionally over a decade shows a wide span and few months.
 * 3. Declared months can never exceed their window: overlapping roles cannot
 *    add up past the calendar.
 * 4. Primary use — what the work was built with — is measured apart from
 *    supporting use, so an occasional tool never outranks a daily one.
 * 5. A technology with no declared usage stays declared knowledge, with zero
 *    months, instead of receiving an estimate.
 */
export function buildTechnologyExperience(
  input: TechnologyExperienceInput,
): readonly TechnologyExperience[] {
  const byTechnology = new Map<string, ResolvedUsage[]>();

  for (const record of input.usage) {
    const records = byTechnology.get(record.technologyId) ?? [];

    records.push(record);
    byTechnology.set(record.technologyId, records);
  }

  return input.technologies
    .map((technology): TechnologyExperience => {
      const records = byTechnology.get(technology.id) ?? [];

      if (records.length === 0) {
        return {
          id: technology.id,
          name: technology.name,
          category: technology.categoryId,
          evidence: 'declared',
          activeMonths: 0,
          primaryMonths: 0,
          supportingMonths: 0,
          spanMonths: 0,
          firstUse: null,
          lastUse: null,
          spans: [],
          projectCount: 0,
          projectIds: [],
          supportingProjectIds: [],
          jobCount: 0,
          precision: 'exact',
          hasEstimatedMonths: false,
          level: 'declared',
          note: technology.note,
        };
      }

      const windows = records.map((record) => record.window);
      const bounds = boundsOf(windows);
      const spanMonths = calendarMonths(windows);

      const primaryRecords = records.filter((record) => record.role === 'primary');
      const supportingRecords = records.filter((record) => record.role === 'supporting');

      const primaryMonths = boundedMonths(primaryRecords);
      // Supporting use takes only the calendar primary use has left.
      const supportingMonths = Math.min(
        boundedMonths(supportingRecords),
        Math.max(0, spanMonths - primaryMonths),
      );

      const projectIds = [...new Set(records.flatMap((record) => record.projectIds))];
      const primaryProjectIds = new Set(primaryRecords.flatMap((record) => record.projectIds));

      return {
        id: technology.id,
        name: technology.name,
        category: technology.categoryId,
        evidence: 'usage',
        activeMonths: primaryMonths + supportingMonths,
        primaryMonths,
        supportingMonths,
        spanMonths,
        firstUse: bounds ? fromMonthIndex(bounds.start) : null,
        lastUse: bounds ? fromMonthIndex(bounds.end) : null,
        spans: buildSpans(records),
        projectCount: projectIds.length,
        projectIds,
        supportingProjectIds: projectIds.filter((id) => !primaryProjectIds.has(id)),
        jobCount: new Set(records.map((record) => record.jobId)).size,
        precision: records.some((record) => record.precision === 'approximate')
          ? 'approximate'
          : 'exact',
        hasEstimatedMonths: records.some((record) => record.monthsSource === 'estimated'),
        level:
          primaryRecords.length === 0
            ? 'foundational'
            : deriveLevel(primaryMonths, primaryRecords.length),
        note: technology.note,
      };
    })
    .sort(
      (a, b) =>
        b.activeMonths - a.activeMonths ||
        b.primaryMonths - a.primaryMonths ||
        b.spanMonths - a.spanMonths ||
        a.name.localeCompare(b.name, 'en'),
    );
}

export function groupTechnologiesByCategory(
  technologies: readonly TechnologyExperience[],
  categories: readonly TechnologyCategory[],
): readonly TechnologyCategoryGroup[] {
  return [...categories]
    .sort((a, b) => a.order - b.order)
    .map((category): TechnologyCategoryGroup => ({
      category,
      technologies: technologies.filter((technology) => technology.category === category.id),
    }))
    .filter((group) => group.technologies.length > 0);
}

export interface ExperienceSummaryInput {
  readonly technologies: readonly TechnologyExperience[];
  readonly jobs: readonly Job[];
  readonly projects: readonly Project[];
  readonly usage: readonly ResolvedUsage[];
  readonly asOf: YearMonth;
}

export function buildExperienceSummary(input: ExperienceSummaryInput): ExperienceSummary {
  const { technologies, jobs, projects, usage, asOf } = input;
  /*
   * Time employed comes from the roles, merged. It is the only figure that
   * means that, and per-technology months must never be added up to produce
   * it: several tools share the same months by definition.
   */
  const intervals = jobs.map((job) => resolvePeriod(job.period, asOf));
  const bounds = boundsOf(mergeIntervals(intervals));
  const precisions: readonly PeriodPrecision[] = [
    ...jobs.map((job) => job.period.precision),
    ...projects.map((project) => project.period.precision),
  ];

  return {
    totalCalendarMonths: calendarMonths(intervals),
    jobCount: jobs.length,
    technologiesWithUsage: technologies.filter((technology) => technology.evidence === 'usage')
      .length,
    declaredTechnologies: technologies.filter((technology) => technology.evidence === 'declared')
      .length,
    projectCount: projects.length,
    firstRecordedMonth: bounds ? fromMonthIndex(bounds.start) : null,
    lastRecordedMonth: bounds ? fromMonthIndex(bounds.end) : null,
    hasApproximateData: precisions.includes('approximate'),
    estimatedUsageCount: usage.filter((record) => record.monthsSource === 'estimated').length,
    asOf,
  };
}

/** Technologies backed by declared usage, highest first. */
export function getPrimaryTechnologies(
  technologies: readonly TechnologyExperience[],
  limit: number,
): readonly TechnologyExperience[] {
  return technologies.filter((technology) => technology.evidence === 'usage').slice(0, limit);
}

/** Reference month for open-ended periods when the payload states none. */
export function defaultReferenceMonth(): YearMonth {
  return currentYearMonth();
}

/**
 * Orders technologies by how recently they were used, then by how much.
 *
 * Recency is quantised to the year on purpose. Sorting by the exact month puts
 * two months of Vite above five years of React Native, which tells the reader
 * nothing; grouping by the year of last use keeps the main tools at the top
 * while a database untouched since 2021 sinks to where it belongs.
 */
export function sortTechnologiesByRecency(
  technologies: readonly TechnologyExperience[],
): readonly TechnologyExperience[] {
  const yearOf = (technology: TechnologyExperience): number =>
    technology.lastUse === null ? 0 : Number(technology.lastUse.slice(0, 4));

  return [...technologies].sort(
    (a, b) =>
      yearOf(b) - yearOf(a) ||
      b.activeMonths - a.activeMonths ||
      b.spanMonths - a.spanMonths ||
      a.name.localeCompare(b.name, 'en'),
  );
}
