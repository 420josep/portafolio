import type { YearMonth } from '@/types';

const YEAR_MONTH_PATTERN = /^(\d{4})-(0[1-9]|1[0-2])$/;

const MONTH_LABELS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export interface YearMonthParts {
  readonly year: number;
  /** One-based month (1 = January). */
  readonly month: number;
}

export function isYearMonth(value: string): value is YearMonth {
  return YEAR_MONTH_PATTERN.test(value);
}

export function parseYearMonth(value: string): YearMonthParts {
  const match = YEAR_MONTH_PATTERN.exec(value);
  const year = match?.[1];
  const month = match?.[2];

  if (!year || !month) {
    throw new Error(`Invalid date: "${value}". Expected the YYYY-MM format.`);
  }

  return { year: Number(year), month: Number(month) };
}

/**
 * Turns a calendar month into a continuous absolute index so that date
 * arithmetic never depends on Date objects or time zones.
 */
export function toMonthIndex(value: string): number {
  const { year, month } = parseYearMonth(value);

  return year * 12 + (month - 1);
}

export function fromMonthIndex(index: number): YearMonth {
  if (!Number.isInteger(index) || index < 0) {
    throw new Error(`Invalid month index: ${index}.`);
  }

  const year = Math.floor(index / 12);
  const month = (index % 12) + 1;

  return `${year}-${String(month).padStart(2, '0')}` as YearMonth;
}

export function currentYearMonth(now: Date = new Date()): YearMonth {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}` as YearMonth;
}

export function compareYearMonth(a: string, b: string): number {
  return toMonthIndex(a) - toMonthIndex(b);
}

/** Calendar months between two dates, both ends included. */
export function monthSpan(start: string, end: string): number {
  const span = toMonthIndex(end) - toMonthIndex(start) + 1;

  return span > 0 ? span : 0;
}

export function formatYearMonth(value: string): string {
  const { year, month } = parseYearMonth(value);
  const label = MONTH_LABELS[month - 1];

  if (!label) {
    throw new Error(`Invalid month in date "${value}".`);
  }

  return `${label} ${year}`;
}
