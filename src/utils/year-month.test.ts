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
  it('acepta meses válidos', () => {
    expect(isYearMonth('2024-01')).toBe(true);
    expect(isYearMonth('1999-12')).toBe(true);
  });

  it('rechaza formatos inválidos', () => {
    expect(isYearMonth('2024-13')).toBe(false);
    expect(isYearMonth('2024-00')).toBe(false);
    expect(isYearMonth('2024-1')).toBe(false);
    expect(isYearMonth('enero 2024')).toBe(false);
  });
});

describe('parseYearMonth', () => {
  it('descompone año y mes', () => {
    expect(parseYearMonth('2024-07')).toEqual({ year: 2024, month: 7 });
  });

  it('lanza error ante una fecha inválida', () => {
    expect(() => parseYearMonth('2024-13')).toThrow();
    expect(() => parseYearMonth('')).toThrow();
  });
});

describe('toMonthIndex / fromMonthIndex', () => {
  it('convierte en ambos sentidos sin pérdida', () => {
    for (const value of ['2015-08', '2020-02', '2024-01', '2026-10']) {
      expect(fromMonthIndex(toMonthIndex(value))).toBe(value);
    }
  });

  it('produce índices contiguos entre diciembre y enero', () => {
    expect(toMonthIndex('2024-01') - toMonthIndex('2023-12')).toBe(1);
  });

  it('rechaza índices inválidos', () => {
    expect(() => fromMonthIndex(-1)).toThrow();
    expect(() => fromMonthIndex(1.5)).toThrow();
  });
});

describe('monthSpan', () => {
  it('cuenta ambos extremos incluidos', () => {
    expect(monthSpan('2024-01', '2024-01')).toBe(1);
    expect(monthSpan('2024-01', '2024-12')).toBe(12);
    expect(monthSpan('2024-01', '2026-10')).toBe(34);
  });

  it('devuelve cero cuando el rango está invertido', () => {
    expect(monthSpan('2024-12', '2024-01')).toBe(0);
  });
});

describe('compareYearMonth', () => {
  it('ordena cronológicamente', () => {
    expect(compareYearMonth('2024-01', '2024-02')).toBeLessThan(0);
    expect(compareYearMonth('2024-02', '2024-01')).toBeGreaterThan(0);
    expect(compareYearMonth('2024-01', '2024-01')).toBe(0);
  });
});

describe('currentYearMonth', () => {
  it('usa la fecha recibida', () => {
    expect(currentYearMonth(new Date(2026, 11, 1))).toBe('2026-12');
    expect(currentYearMonth(new Date(2026, 0, 31))).toBe('2026-01');
  });
});

describe('formatYearMonth', () => {
  it('abrevia el mes en español', () => {
    expect(formatYearMonth('2024-01')).toBe('ene 2024');
    expect(formatYearMonth('2026-10')).toBe('oct 2026');
  });
});
