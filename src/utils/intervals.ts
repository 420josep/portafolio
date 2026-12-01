import type { MonthInterval } from '@/types';

/**
 * Une intervalos de meses solapados o contiguos.
 *
 * Dos intervalos se fusionan cuando el siguiente empieza antes de que termine
 * el anterior o justo en el mes siguiente: ene–mar y abr–jun describen un único
 * tramo continuo de ene–jun. Esta es la pieza que evita contar dos veces el
 * mismo mes de calendario cuando una tecnología se usa en varios proyectos a la
 * vez.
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

/** Meses de calendario únicos cubiertos por un conjunto de intervalos. */
export function calendarMonths(intervals: readonly MonthInterval[]): number {
  return mergeIntervals(intervals).reduce(
    (total, interval) => total + (interval.end - interval.start + 1),
    0,
  );
}

/**
 * Suma de la duración de cada intervalo sin unir solapamientos. Representa
 * esfuerzo acumulado por proyecto y nunca debe presentarse como años de
 * experiencia de calendario.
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
