import type { ExperienceLevel, Period, PeriodPrecision, YearMonth } from '@/types';

import { formatYearMonth } from './year-month';

const LEVEL_LABELS: Record<ExperienceLevel, string> = {
  core: 'Core',
  advanced: 'Advanced',
  intermediate: 'Intermediate',
  foundational: 'Early',
  declared: 'Declared',
};

const LEVEL_DESCRIPTIONS: Record<ExperienceLevel, string> = {
  core: '36 months or more across 3 projects or more.',
  advanced: '18 months or more across 2 projects or more.',
  intermediate: '6 months or more of recorded experience.',
  foundational: 'Less than 6 months of recorded experience.',
  declared: 'Listed in my CV, with no dated projects attached.',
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

export function formatYears(months: number): string {
  return `${(months / 12).toFixed(1)} years`;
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
