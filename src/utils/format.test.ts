import { describe, expect, it } from 'vitest';

import type { Period } from '@/types';

import {
  describeLevel,
  formatLevel,
  formatMonths,
  formatMonthsCompact,
  formatPeriod,
  formatPrecision,
  formatProjectCount,
  formatRange,
  formatYears,
} from './format';

describe('formatMonths', () => {
  it('describes durations in plain English', () => {
    expect(formatMonths(0)).toBe('No recorded period');
    expect(formatMonths(1)).toBe('1 month');
    expect(formatMonths(11)).toBe('11 months');
    expect(formatMonths(12)).toBe('1 year');
    expect(formatMonths(13)).toBe('1 year 1 month');
    expect(formatMonths(37)).toBe('3 years 1 month');
  });
});

describe('formatMonthsCompact', () => {
  it('abbreviates for tight spaces', () => {
    expect(formatMonthsCompact(0)).toBe('—');
    expect(formatMonthsCompact(5)).toBe('5m');
    expect(formatMonthsCompact(24)).toBe('2y');
    expect(formatMonthsCompact(37)).toBe('3y 1m');
  });
});

describe('formatYears', () => {
  it('uses a single decimal', () => {
    expect(formatYears(69)).toBe('5.8 years');
    expect(formatYears(12)).toBe('1.0 years');
  });
});

describe('formatPeriod', () => {
  it('formats closed and open periods', () => {
    const closed = { start: '2024-01', end: '2026-10', precision: 'exact' } as Period;
    const open = { start: '2024-01', end: 'present', precision: 'exact' } as Period;

    expect(formatPeriod(closed)).toBe('Jan 2024 — Oct 2026');
    expect(formatPeriod(open)).toBe('Jan 2024 — present');
  });
});

describe('formatRange', () => {
  it('collapses a single-month range', () => {
    expect(formatRange('2024-01', '2024-01')).toBe('Jan 2024');
  });

  it('returns a dash when an end is missing', () => {
    expect(formatRange(null, '2024-01')).toBe('—');
    expect(formatRange(null, null)).toBe('—');
  });
});

describe('level labels', () => {
  it('exposes the label and its justification', () => {
    expect(formatLevel('core')).toBe('Core');
    expect(formatLevel('declared')).toBe('Declared');
    expect(describeLevel('core')).toContain('36 months');
  });
});

describe('formatPrecision', () => {
  it('only warns on approximate estimates', () => {
    expect(formatPrecision('approximate')).toBe('Approximate estimate');
    expect(formatPrecision('exact')).toBeNull();
  });
});

describe('formatProjectCount', () => {
  it('agrees in number', () => {
    expect(formatProjectCount(0)).toBe('No dated projects');
    expect(formatProjectCount(1)).toBe('1 project');
    expect(formatProjectCount(4)).toBe('4 projects');
  });
});
