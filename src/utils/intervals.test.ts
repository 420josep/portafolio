import { describe, expect, it } from 'vitest';

import type { MonthInterval } from '@/types';

import { boundsOf, calendarMonths, effortMonths, mergeIntervals } from './intervals';

const interval = (start: number, end: number): MonthInterval => ({ start, end });

describe('mergeIntervals', () => {
  it('returns an empty list with no input', () => {
    expect(mergeIntervals([])).toEqual([]);
  });

  it('merges overlapping intervals', () => {
    expect(mergeIntervals([interval(0, 10), interval(5, 15)])).toEqual([interval(0, 15)]);
  });

  it('merges adjacent intervals', () => {
    expect(mergeIntervals([interval(0, 2), interval(3, 5)])).toEqual([interval(0, 5)]);
  });

  it('keeps intervals with a real gap apart', () => {
    expect(mergeIntervals([interval(0, 2), interval(5, 7)])).toEqual([
      interval(0, 2),
      interval(5, 7),
    ]);
  });

  it('absorbs an interval contained in another', () => {
    expect(mergeIntervals([interval(0, 20), interval(5, 8)])).toEqual([interval(0, 20)]);
  });

  it('does not depend on input order', () => {
    expect(mergeIntervals([interval(10, 12), interval(0, 3), interval(2, 11)])).toEqual([
      interval(0, 12),
    ]);
  });

  it('does not mutate the input list', () => {
    const input = [interval(10, 12), interval(0, 3)];
    mergeIntervals(input);
    expect(input[0]).toEqual(interval(10, 12));
  });
});

describe('calendarMonths', () => {
  it('counts a single month', () => {
    expect(calendarMonths([interval(0, 0)])).toBe(1);
  });

  it('does not count simultaneous months twice', () => {
    expect(calendarMonths([interval(0, 11), interval(6, 17)])).toBe(18);
  });

  it('adds separate spans', () => {
    expect(calendarMonths([interval(0, 2), interval(10, 12)])).toBe(6);
  });
});

describe('effortMonths', () => {
  it('sums every interval without merging overlaps', () => {
    expect(effortMonths([interval(0, 11), interval(6, 17)])).toBe(24);
  });
});

describe('boundsOf', () => {
  it('returns null with no intervals', () => {
    expect(boundsOf([])).toBeNull();
  });

  it('returns the earliest start and the latest end', () => {
    expect(boundsOf([interval(4, 6), interval(0, 2), interval(20, 21)])).toEqual(interval(0, 21));
  });
});
