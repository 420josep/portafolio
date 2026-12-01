/**
 * Shared motion tokens. Centralising them stops each component from inventing
 * its own durations and keeps transitions coherent across the site.
 */
export const DURATION = {
  instant: 0.12,
  fast: 0.22,
  base: 0.4,
  slow: 0.7,
} as const;

export type EaseTuple = [number, number, number, number];

/** Main curve: quick entry, long settle — the editorial feel. */
export const EASE_EDITORIAL: EaseTuple = [0.22, 1, 0.36, 1];
export const EASE_EXIT: EaseTuple = [0.4, 0, 1, 1];

/** Default vertical offset for scroll-triggered entrances. */
export const REVEAL_OFFSET = 18;

/** Delay between children of a staggered list. */
export const STAGGER = 0.06;
