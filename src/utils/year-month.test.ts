import { describe, expect, it } from 'vitest';

import {
  compareYearMonth,
  currentYearMonth,
  formatYearMonth,
  fromMonthIndex,
  isYearMonth,
  monthSpan,
  parseYearMonth,
  toMonthIndex,
} from './year-month';

describe('isYearMonth', () => {
  it('accepts valid months', () => {
    expect(isYearMonth('2024-01')).toBe(true);
    expect(isYearMonth('1999-12')).toBe(true);
  });

  it('rejects invalid formats', () => {
    expect(isYearMonth('2024-13')).toBe(false);
    expect(isYearMonth('2024-00')).toBe(false);
    expect(isYearMonth('2024-1')).toBe(false);
    expect(isYearMonth('January 2024')).toBe(false);
  });
});

describe('parseYearMonth', () => {
  it('splits year and month', () => {
    expect(parseYearMonth('2024-07')).toEqual({ year: 2024, month: 7 });
  });

  it('throws on an invalid date', () => {
    expect(() => parseYearMonth('2024-13')).toThrow();
    expect(() => parseYearMonth('')).toThrow();
  });
});

describe('toMonthIndex / fromMonthIndex', () => {
  it('round-trips without loss', () => {
    for (const value of ['2015-08', '2020-02', '2024-01', '2026-10']) {
      expect(fromMonthIndex(toMonthIndex(value))).toBe(value);
    }
  });

  it('produces contiguous indexes across December and January', () => {
    expect(toMonthIndex('2024-01') - toMonthIndex('2023-12')).toBe(1);
  });

  it('rejects invalid indexes', () => {
    expect(() => fromMonthIndex(-1)).toThrow();
    expect(() => fromMonthIndex(1.5)).toThrow();
  });
});

describe('monthSpan', () => {
  it('counts both ends inclusively', () => {
    expect(monthSpan('2024-01', '2024-01')).toBe(1);
    expect(monthSpan('2024-01', '2024-12')).toBe(12);
    expect(monthSpan('2024-01', '2026-10')).toBe(34);
  });

  it('returns zero when the range is inverted', () => {
    expect(monthSpan('2024-12', '2024-01')).toBe(0);
  });
});

describe('compareYearMonth', () => {
  it('sorts chronologically', () => {
    expect(compareYearMonth('2024-01', '2024-02')).toBeLessThan(0);
    expect(compareYearMonth('2024-02', '2024-01')).toBeGreaterThan(0);
    expect(compareYearMonth('2024-01', '2024-01')).toBe(0);
  });
});

describe('currentYearMonth', () => {
  it('uses the date it receives', () => {
    expect(currentYearMonth(new Date(2026, 11, 1))).toBe('2026-12');
    expect(currentYearMonth(new Date(2026, 0, 31))).toBe('2026-01');
  });
});

describe('formatYearMonth', () => {
  it('abbreviates the month', () => {
    expect(formatYearMonth('2024-01')).toBe('Jan 2024');
    expect(formatYearMonth('2026-10')).toBe('Oct 2026');
  });
});
