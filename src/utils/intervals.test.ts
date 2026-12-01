import { describe, expect, it } from 'vitest';

import type { MonthInterval } from '@/types';

import { boundsOf, calendarMonths, effortMonths, mergeIntervals } from './intervals';

const interval = (start: number, end: number): MonthInterval => ({ start, end });

describe('mergeIntervals', () => {
  it('devuelve una lista vacía sin entradas', () => {
    expect(mergeIntervals([])).toEqual([]);
  });

  it('fusiona intervalos solapados', () => {
    expect(mergeIntervals([interval(0, 10), interval(5, 15)])).toEqual([interval(0, 15)]);
  });

  it('fusiona intervalos contiguos', () => {
    expect(mergeIntervals([interval(0, 2), interval(3, 5)])).toEqual([interval(0, 5)]);
  });

  it('mantiene separados los intervalos con un hueco real', () => {
    expect(mergeIntervals([interval(0, 2), interval(5, 7)])).toEqual([
      interval(0, 2),
      interval(5, 7),
    ]);
  });

  it('absorbe un intervalo contenido en otro', () => {
    expect(mergeIntervals([interval(0, 20), interval(5, 8)])).toEqual([interval(0, 20)]);
  });

  it('no depende del orden de entrada', () => {
    expect(mergeIntervals([interval(10, 12), interval(0, 3), interval(2, 11)])).toEqual([
      interval(0, 12),
    ]);
  });

  it('no muta la lista original', () => {
    const input = [interval(10, 12), interval(0, 3)];
    mergeIntervals(input);
    expect(input[0]).toEqual(interval(10, 12));
  });
});

describe('calendarMonths', () => {
  it('cuenta un único mes', () => {
    expect(calendarMonths([interval(0, 0)])).toBe(1);
  });

  it('no cuenta dos veces los meses simultáneos', () => {
    expect(calendarMonths([interval(0, 11), interval(6, 17)])).toBe(18);
  });

  it('suma tramos separados', () => {
    expect(calendarMonths([interval(0, 2), interval(10, 12)])).toBe(6);
  });
});

describe('effortMonths', () => {
  it('suma la duración de cada intervalo sin unir solapamientos', () => {
    expect(effortMonths([interval(0, 11), interval(6, 17)])).toBe(24);
  });
});

describe('boundsOf', () => {
  it('devuelve null sin intervalos', () => {
    expect(boundsOf([])).toBeNull();
  });

  it('devuelve el primer inicio y el último fin', () => {
    expect(boundsOf([interval(4, 6), interval(0, 2), interval(20, 21)])).toEqual(interval(0, 21));
  });
});
