import { motion, useReducedMotion } from 'motion/react';

import { DURATION, EASE_EDITORIAL } from '@/constants/motion';
import { cn } from '@/utils/cn';

interface MeasureBarProps {
  /** Share of the scale taken by the declared months, 0 to 1. */
  readonly fraction: number;
  /**
   * Share taken by the window those months sit in, 0 to 1. Drawn faintly
   * behind the solid bar, and omitted when there is no window to show.
   */
  readonly windowFraction?: number;
  readonly label: string;
  readonly delay?: number;
  readonly className?: string;
}

const percent = (value: number): string => `${String(Math.min(Math.max(value, 0), 1) * 100)}%`;

/**
 * A measured bar that draws itself when it scrolls into view.
 *
 * The window extends first and the declared months fill in behind it, so the
 * figure reads as something being measured rather than a static block: the gap
 * between the faint bar and the solid one is the point, and the delay is what
 * makes it visible. With reduced motion requested, both land fully drawn.
 */
export function MeasureBar({
  fraction,
  windowFraction,
  label,
  delay = 0,
  className,
}: MeasureBarProps) {
  const prefersReducedMotion = useReducedMotion();
  const viewport = { once: true, margin: '-8% 0px' } as const;

  return (
    <div
      className={cn('bg-line relative w-full overflow-hidden rounded-full', className)}
      role="img"
      aria-label={label}
    >
      {windowFraction === undefined ? null : (
        <motion.span
          aria-hidden="true"
          className="bg-petrol/25 absolute inset-y-0 left-0 block rounded-full"
          initial={prefersReducedMotion ? false : { width: 0 }}
          whileInView={{ width: percent(windowFraction) }}
          viewport={viewport}
          style={prefersReducedMotion ? { width: percent(windowFraction) } : undefined}
          transition={{ duration: DURATION.slow, ease: EASE_EDITORIAL, delay }}
        />
      )}
      <motion.span
        aria-hidden="true"
        className="bg-petrol absolute inset-y-0 left-0 block rounded-full"
        initial={prefersReducedMotion ? false : { width: 0 }}
        whileInView={{ width: percent(fraction) }}
        viewport={viewport}
        style={prefersReducedMotion ? { width: percent(fraction) } : undefined}
        transition={{
          duration: DURATION.slow,
          ease: EASE_EDITORIAL,
          // Lands after the window, so the two are read in order.
          delay: delay + (windowFraction === undefined ? 0 : DURATION.fast),
        }}
      />
    </div>
  );
}
