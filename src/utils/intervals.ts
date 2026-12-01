import type { MonthInterval } from '@/types';

/**
 * Merges overlapping or adjacent month intervals.
 *
 * Two intervals merge when the next one starts before the previous one ends, or
 * exactly on the following month: Jan–Mar and Apr–Jun describe a single
 * continuous Jan–Jun span. This is the piece that stops the same calendar month
 * from being counted twice when a technology is used in several projects at
 * once.
 */
export function mergeIntervals(intervals: readonly MonthInterval[]): MonthInterval[] {
  if (intervals.length === 0) {
    return [];
  }

  const sorted = [...intervals].sort((a, b) => a.start - b.start || a.end - b.end);
  const merged: MonthInterval[] = [];

  for (const interval of sorted) {
    const previous = merged[merged.length - 1];

    if (previous && interval.start <= previous.end + 1) {
      if (interval.end > previous.end) {
        merged[merged.length - 1] = { start: previous.start, end: interval.end };
      }

      continue;
    }

    merged.push({ start: interval.start, end: interval.end });
  }

  return merged;
}

/** Unique calendar months covered by a set of intervals. */
export function calendarMonths(intervals: readonly MonthInterval[]): number {
  return mergeIntervals(intervals).reduce(
    (total, interval) => total + (interval.end - interval.start + 1),
    0,
  );
}

/**
 * Sum of every interval's length without merging overlaps. It represents effort
 * accumulated per project and must never be presented as calendar years of
 * experience.
 */
export function effortMonths(intervals: readonly MonthInterval[]): number {
  return intervals.reduce((total, interval) => total + (interval.end - interval.start + 1), 0);
}

export function boundsOf(intervals: readonly MonthInterval[]): MonthInterval | null {
  if (intervals.length === 0) {
    return null;
  }

  return intervals.reduce<MonthInterval>(
    (bounds, interval) => ({
      start: Math.min(bounds.start, interval.start),
      end: Math.max(bounds.end, interval.end),
    }),
    { start: Number.POSITIVE_INFINITY, end: Number.NEGATIVE_INFINITY },
  );
}
