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
  it('describe duraciones en español', () => {
    expect(formatMonths(0)).toBe('Sin periodo registrado');
    expect(formatMonths(1)).toBe('1 mes');
    expect(formatMonths(11)).toBe('11 meses');
    expect(formatMonths(12)).toBe('1 año');
    expect(formatMonths(13)).toBe('1 año 1 mes');
    expect(formatMonths(37)).toBe('3 años 1 mes');
  });
});

describe('formatMonthsCompact', () => {
  it('abrevia para espacios reducidos', () => {
    expect(formatMonthsCompact(0)).toBe('—');
    expect(formatMonthsCompact(5)).toBe('5m');
    expect(formatMonthsCompact(24)).toBe('2a');
    expect(formatMonthsCompact(37)).toBe('3a 1m');
  });
});

describe('formatYears', () => {
  it('usa un decimal con coma', () => {
    expect(formatYears(69)).toBe('5,8 años');
    expect(formatYears(12)).toBe('1,0 años');
  });
});

describe('formatPeriod', () => {
  it('formatea periodos cerrados y abiertos', () => {
    const closed = { start: '2024-01', end: '2026-10', precision: 'exact' } as Period;
    const open = { start: '2024-01', end: 'present', precision: 'exact' } as Period;

    expect(formatPeriod(closed)).toBe('ene 2024 — oct 2026');
    expect(formatPeriod(open)).toBe('ene 2024 — actualidad');
  });
});

describe('formatRange', () => {
  it('colapsa un rango de un solo mes', () => {
    expect(formatRange('2024-01', '2024-01')).toBe('ene 2024');
  });

  it('devuelve un guion cuando falta un extremo', () => {
    expect(formatRange(null, '2024-01')).toBe('—');
    expect(formatRange(null, null)).toBe('—');
  });
});

describe('etiquetas de nivel', () => {
  it('traduce el nivel y su justificación', () => {
    expect(formatLevel('core')).toBe('Núcleo');
    expect(formatLevel('declared')).toBe('Declarada');
    expect(describeLevel('core')).toContain('36 meses');
  });
});

describe('formatPrecision', () => {
  it('solo advierte en estimaciones aproximadas', () => {
    expect(formatPrecision('approximate')).toBe('Estimación aproximada');
    expect(formatPrecision('exact')).toBeNull();
  });
});

describe('formatProjectCount', () => {
  it('concuerda en número', () => {
    expect(formatProjectCount(0)).toBe('Sin proyectos con fechas');
    expect(formatProjectCount(1)).toBe('1 proyecto');
    expect(formatProjectCount(4)).toBe('4 proyectos');
  });
});
