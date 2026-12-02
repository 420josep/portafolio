import type { YearMonth } from '@/types';

/**
 * Month this payload was last confirmed against the CV.
 *
 * Open-ended periods resolve against it instead of against the system clock, so
 * the site and its tests produce the same figures on any day. It is shown on
 * the skills page, which makes staleness visible rather than silent.
 */
export const DATA_AS_OF = '2026-12' as const satisfies YearMonth;
