import type { ExperienceLevel, Period, PeriodPrecision, ProjectMetric, YearMonth } from '@/types';

import { LEVEL_THRESHOLDS } from './experience';
import { formatYearMonth } from './year-month';

const LEVEL_LABELS: Record<ExperienceLevel, string> = {
  core: 'Core',
  advanced: 'Advanced',
  intermediate: 'Intermediate',
  foundational: 'Early',
  declared: 'Declared',
};

function describeThreshold(threshold: { readonly months: number; readonly roles: number }) {
  return `${threshold.months} declared months or more as the main tool, across ${threshold.roles} roles or more.`;
}

/**
 * Derived from the thresholds the engine actually applies, so the published
 * criteria cannot drift from the rule that assigns the level.
 */
const LEVEL_DESCRIPTIONS: Record<ExperienceLevel, string> = {
  core: describeThreshold(LEVEL_THRESHOLDS.core),
  advanced: describeThreshold(LEVEL_THRESHOLDS.advanced),
  intermediate: `${LEVEL_THRESHOLDS.intermediate.months} declared months or more as the main tool.`,
  foundational: `Less than ${LEVEL_THRESHOLDS.intermediate.months} declared months as the main tool, or supporting use only.`,
  declared: 'Listed in my CV, with no commercial use recorded.',
};

/** Readable duration: "3 years 2 months", "11 months", "1 month". */
export function formatMonths(months: number): string {
  if (months <= 0) {
    return 'No recorded period';
  }

  const years = Math.floor(months / 12);
  const remainder = months % 12;
  const parts: string[] = [];

  if (years > 0) {
    parts.push(`${years} ${years === 1 ? 'year' : 'years'}`);
  }

  if (remainder > 0) {
    parts.push(`${remainder} ${remainder === 1 ? 'month' : 'months'}`);
  }

  return parts.join(' ');
}

/** Compact duration for tight spaces: "3y 2m". */
export function formatMonthsCompact(months: number): string {
  if (months <= 0) {
    return '—';
  }

  const years = Math.floor(months / 12);
  const remainder = months % 12;

  if (years === 0) {
    return `${remainder}m`;
  }

  return remainder === 0 ? `${years}y` : `${years}y ${remainder}m`;
}

export function formatPeriod(period: Period, referenceLabel = 'present'): string {
  const start = formatYearMonth(period.start);
  const end = period.end === 'present' ? referenceLabel : formatYearMonth(period.end);

  return `${start} — ${end}`;
}

export function formatRange(start: YearMonth | null, end: YearMonth | null): string {
  if (!start || !end) {
    return '—';
  }

  return start === end
    ? formatYearMonth(start)
    : `${formatYearMonth(start)} — ${formatYearMonth(end)}`;
}

export function formatLevel(level: ExperienceLevel): string {
  return LEVEL_LABELS[level];
}

export function describeLevel(level: ExperienceLevel): string {
  return LEVEL_DESCRIPTIONS[level];
}

export function formatPrecision(precision: PeriodPrecision): string | null {
  return precision === 'approximate' ? 'Approximate estimate' : null;
}

export function formatProjectCount(count: number): string {
  if (count === 0) {
    return 'No dated projects';
  }

  return `${count} ${count === 1 ? 'project' : 'projects'}`;
}

/**
 * Published figure with its floor marker: `5000` with `approximate` reads
 * `5K+`, which is how the store listings state it. Rounding never happens
 * here — a number that is not a whole thousand is printed as it is.
 */
export function formatApproximateCount(amount: number, approximate = false): string {
  const suffix = approximate ? '+' : '';

  if (amount >= 1000 && amount % 1000 === 0) {
    return `${amount / 1000}K${suffix}`;
  }

  return `${amount}${suffix}`;
}

/** Display string for a project metric, derived from its structured fields. */
export function formatMetric(metric: ProjectMetric): string {
  if (metric.kind === 'text') {
    return metric.text ?? '';
  }

  const amount = formatApproximateCount(metric.amount ?? 0, metric.approximate);

  return metric.kind === 'downloads' ? `${amount} downloads` : amount;
}
