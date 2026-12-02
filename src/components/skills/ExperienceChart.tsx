import { motion, useReducedMotion } from 'motion/react';

import { DURATION, EASE_EDITORIAL, STAGGER } from '@/constants/motion';
import type { TechnologyExperience, UsageSpan } from '@/types';
import { formatMonths, formatMonthsCompact, formatRange } from '@/utils';

interface ExperienceChartProps {
  readonly technologies: readonly TechnologyExperience[];
}

const YEAR = 12;

/** Above this, the window was essentially continuous work and is drawn solid. */
const CONTINUOUS = 0.9;

/** Period of the hatch pattern. Small enough to read, wide enough to count. */
const STRIPE_PERIOD = 9;

/**
 * Bar styling for one window.
 *
 * Declared months say how much, not when, so a partly used window is never
 * drawn as a shorter solid bar: that would claim dates the data does not have.
 * The bar keeps the window's real width and the hatch density carries the
 * magnitude instead.
 */
function spanStyle(span: UsageSpan): React.CSSProperties {
  if (span.intensity >= CONTINUOUS) {
    return { backgroundColor: 'var(--color-petrol)' };
  }

  const inked = Math.max(1.5, STRIPE_PERIOD * span.intensity);

  return {
    backgroundImage: `repeating-linear-gradient(115deg, var(--color-petrol) 0 ${String(inked)}px, color-mix(in oklab, var(--color-petrol) 18%, transparent) ${String(inked)}px ${String(STRIPE_PERIOD)}px)`,
  };
}

function describeRow(row: TechnologyExperience): string {
  const range = formatRange(row.firstUse, row.lastUse);
  const used = formatMonths(row.activeMonths);

  // Several spans means the range contains gaps, so it must never be described
  // as one continuous stretch even when every span is fully used.
  if (row.spans.length > 1) {
    return `${row.name}: ${used} of declared use across ${String(row.spans.length)} separate periods between ${range}.`;
  }

  if (row.activeMonths >= row.spanMonths) {
    return `${row.name}: ${used} of continuous use, ${range}.`;
  }

  return `${row.name}: ${used} of declared use within ${range}, a window of ${formatMonths(row.spanMonths)}.`;
}

/**
 * When each technology was in use.
 *
 * Bar width is the window the use is bounded by, taken from role dates. Bar
 * density is how much of that window was real use, taken from the declared
 * months. A wide, sparse bar means a tool touched now and then over years.
 */
export function ExperienceChart({ technologies }: ExperienceChartProps) {
  const prefersReducedMotion = useReducedMotion();
  const rows = technologies.filter((technology) => technology.spans.length > 0);

  if (rows.length === 0) {
    return null;
  }

  const starts = rows.flatMap((row) => row.spans.map((span) => span.interval.start));
  const ends = rows.flatMap((row) => row.spans.map((span) => span.interval.end));
  const globalStart = Math.floor(Math.min(...starts) / YEAR) * YEAR;
  const globalEnd = (Math.floor(Math.max(...ends) / YEAR) + 1) * YEAR - 1;
  const total = globalEnd - globalStart + 1;

  const years = Array.from(
    { length: Math.round(total / YEAR) },
    (_, index) => Math.floor(globalStart / YEAR) + index,
  );

  const toPercent = (value: number): number => (value / total) * 100;

  return (
    <div className="overflow-x-auto pb-2">
      {/* Without this, a solid bar next to a hatched one is just a mystery. */}
      <ul className="text-ink-subtle mb-6 flex flex-wrap gap-x-8 gap-y-2 text-xs">
        <li className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-2 w-10 shrink-0 rounded-full"
            style={{ backgroundColor: 'var(--color-petrol)' }}
          />
          Used throughout the period
        </li>
        <li className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-2 w-10 shrink-0 rounded-full"
            style={spanStyle({ intensity: 0.35 } as UsageSpan)}
          />
          Used part of it — the sparser the pattern, the fewer the months
        </li>
      </ul>
      <div className="min-w-[48rem]">
        <div className="grid grid-cols-[9rem_1fr_7rem] gap-x-5">
          <p className="eyebrow text-ink-subtle self-end pb-2">Technology</p>
          <div className="border-line relative h-6 border-b">
            {years.map((year) => (
              <span
                key={year}
                className="text-ink-subtle absolute bottom-1 font-mono text-[0.625rem]"
                style={{ left: `${String(toPercent(year * YEAR - globalStart))}%` }}
              >
                {year}
              </span>
            ))}
          </div>
          <p className="eyebrow text-ink-subtle self-end pb-2 text-right">Used / window</p>

          {rows.map((row, index) => (
            <div key={row.id} className="contents">
              <p className="border-line truncate border-b py-3 pr-2 text-sm">{row.name}</p>
              <div
                className="border-line relative border-b py-3"
                aria-label={describeRow(row)}
                role="img"
              >
                <span aria-hidden="true" className="absolute inset-0">
                  {years.map((year) => (
                    <span
                      key={year}
                      className="bg-line/60 absolute inset-y-0 w-px"
                      style={{ left: `${String(toPercent(year * YEAR - globalStart))}%` }}
                    />
                  ))}
                </span>
                {row.spans.map((span) => {
                  const width = `${String(Math.max(toPercent(span.interval.end - span.interval.start + 1), 0.6))}%`;

                  return (
                    <motion.span
                      key={`${String(span.interval.start)}-${String(span.interval.end)}`}
                      aria-hidden="true"
                      className="absolute top-1/2 h-2 origin-left -translate-y-1/2 rounded-full"
                      initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
                      whileInView={{ scaleX: 1, opacity: 1 }}
                      viewport={{ once: true, margin: '-8% 0px' }}
                      transition={{
                        duration: DURATION.slow,
                        ease: EASE_EDITORIAL,
                        delay: index * STAGGER,
                      }}
                      style={{
                        left: `${String(toPercent(span.interval.start - globalStart))}%`,
                        width,
                        ...spanStyle(span),
                      }}
                    />
                  );
                })}
              </div>
              <p className="border-line border-b py-3 text-right font-mono text-xs">
                {formatMonthsCompact(row.activeMonths)}
                <span className="text-ink-subtle">
                  {' / '}
                  {formatMonthsCompact(row.spanMonths)}
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
