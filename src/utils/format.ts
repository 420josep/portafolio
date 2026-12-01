import type { ExperienceLevel, Period, PeriodPrecision, YearMonth } from '@/types';

import { formatYearMonth } from './year-month';

const LEVEL_LABELS: Record<ExperienceLevel, string> = {
  core: 'Núcleo',
  advanced: 'Avanzada',
  intermediate: 'Intermedia',
  foundational: 'Inicial',
  declared: 'Declarada',
};

const LEVEL_DESCRIPTIONS: Record<ExperienceLevel, string> = {
  core: '36 meses o más en 3 proyectos o más.',
  advanced: '18 meses o más en 2 proyectos o más.',
  intermediate: '6 meses o más de experiencia registrada.',
  foundational: 'Menos de 6 meses de experiencia registrada.',
  declared: 'Declarada en el CV, sin proyectos con fechas asociadas.',
};

/** Duración legible: "3 años 2 meses", "11 meses", "1 mes". */
export function formatMonths(months: number): string {
  if (months <= 0) {
    return 'Sin periodo registrado';
  }

  const years = Math.floor(months / 12);
  const remainder = months % 12;
  const parts: string[] = [];

  if (years > 0) {
    parts.push(`${years} ${years === 1 ? 'año' : 'años'}`);
  }

  if (remainder > 0) {
    parts.push(`${remainder} ${remainder === 1 ? 'mes' : 'meses'}`);
  }

  return parts.join(' ');
}

/** Duración compacta para espacios reducidos: "3a 2m". */
export function formatMonthsCompact(months: number): string {
  if (months <= 0) {
    return '—';
  }

  const years = Math.floor(months / 12);
  const remainder = months % 12;

  if (years === 0) {
    return `${remainder}m`;
  }

  return remainder === 0 ? `${years}a` : `${years}a ${remainder}m`;
}

export function formatYears(months: number): string {
  const years = months / 12;

  return `${years.toFixed(1).replace('.', ',')} años`;
}

export function formatPeriod(period: Period, referenceLabel = 'actualidad'): string {
  const start = formatYearMonth(period.start);
  const end = period.end === 'present' ? referenceLabel : formatYearMonth(period.end);

  return `${start} — ${end}`;
}

export function formatRange(start: YearMonth | null, end: YearMonth | null): string {
  if (!start || !end) {
    return '—';
  }

  return start === end ? formatYearMonth(start) : `${formatYearMonth(start)} — ${formatYearMonth(end)}`;
}

export function formatLevel(level: ExperienceLevel): string {
  return LEVEL_LABELS[level];
}

export function describeLevel(level: ExperienceLevel): string {
  return LEVEL_DESCRIPTIONS[level];
}

export function formatPrecision(precision: PeriodPrecision): string | null {
  return precision === 'approximate' ? 'Estimación aproximada' : null;
}

export function formatProjectCount(count: number): string {
  if (count === 0) {
    return 'Sin proyectos con fechas';
  }

  return `${count} ${count === 1 ? 'proyecto' : 'proyectos'}`;
}
