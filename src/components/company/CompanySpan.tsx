import { motion, useReducedMotion } from 'motion/react';

import { DURATION, EASE_EDITORIAL, STAGGER } from '@/constants/motion';
import { DATA_AS_OF } from '@/data';
import type { CompanyRole } from '@/types';
import { formatMonthsCompact, formatPeriod, resolvePeriod } from '@/utils';

const YEAR = 12;

/** Narrower than this and a bar is a dot, so it is floored instead. */
const MIN_WIDTH = 1.2;

interface CompanySpanProps {
  readonly role: CompanyRole;
}

/**
 * The role's work placed on the role's own timeline.
 *
 * This is the page's index as much as its picture: every bar links to the entry
 * below it, so the chronology can be read at a glance and then jumped into. The
 * axis is the role, never the whole career, which is why two roles at the same
 * company each draw their own.
 *
 * A project with an approximate period — dated to the month in the CV, or
 * inherited from the role — is hatched rather than solid. The bar still spans
 * what the data bounds it by, but it must not look as settled as an exact date.
 */
export function CompanySpan({ role }: CompanySpanProps) {
  const prefersReducedMotion = useReducedMotion();

  // One bar on an axis compares nothing. The entry below says it better.
  if (role.projects.length < 2) {
    return null;
  }

  const axis = resolvePeriod(role.job.period, DATA_AS_OF);
  const start = Math.floor(axis.start / YEAR) * YEAR;
  const end = (Math.floor(axis.end / YEAR) + 1) * YEAR - 1;
  const total = end - start + 1;
  const years = Array.from(
    { length: Math.round(total / YEAR) },
    (_, index) => Math.floor(start / YEAR) + index,
  );

  const toPercent = (value: number): number => (value / total) * 100;
  const hasDerived = role.projects.some((project) => project.period.precision === 'approximate');

  return (
    <nav aria-label={`${role.job.company} projects by date`} className="mt-12">
      <ol className="border-line border-t">
        <li
          aria-hidden="true"
          className="border-line text-ink-subtle hidden gap-x-5 border-b sm:grid sm:grid-cols-[11rem_1fr_4rem]"
        >
          <span />
          <span className="relative block h-6">
            {years.map((year) => (
              <span
                key={year}
                className="absolute bottom-1 font-mono text-[0.625rem]"
                style={{ left: `${String(toPercent(year * YEAR - start))}%` }}
              >
                {year}
              </span>
            ))}
          </span>
          <span />
        </li>

        {role.projects.map((project, index) => {
          const bar = resolvePeriod(project.period, DATA_AS_OF);
          const months = bar.end - bar.start + 1;
          const derived = project.period.precision === 'approximate';

          return (
            <li key={project.id} className="border-line border-b">
              <a
                href={`#project-${project.id}`}
                className="hover:bg-canvas-raised grid gap-x-5 gap-y-2 px-1 py-3 transition-colors duration-200 sm:grid-cols-[11rem_1fr_4rem] sm:items-center"
                aria-label={`${project.name}, ${formatPeriod(project.period)}`}
              >
                <span className="truncate text-sm">{project.name}</span>

                <span aria-hidden="true" className="relative block h-4">
                  {years.map((year) => (
                    <span
                      key={year}
                      className="bg-line/60 absolute inset-y-0 w-px"
                      style={{ left: `${String(toPercent(year * YEAR - start))}%` }}
                    />
                  ))}
                  <motion.span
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
                      left: `${String(toPercent(bar.start - start))}%`,
                      width: `${String(Math.max(toPercent(months), MIN_WIDTH))}%`,
                      ...(derived
                        ? {
                            backgroundImage:
                              'repeating-linear-gradient(115deg, var(--color-olive) 0 3px, color-mix(in oklab, var(--color-olive) 22%, transparent) 3px 7px)',
                          }
                        : { backgroundColor: 'var(--color-olive)' }),
                    }}
                  />
                </span>

                <span className="text-ink-subtle font-mono text-xs sm:text-right">
                  {formatMonthsCompact(months)}
                </span>
              </a>
            </li>
          );
        })}
      </ol>

      {hasDerived ? (
        <p className="text-ink-subtle mt-4 text-xs">
          A hatched bar is an approximate period: the CV does not date that work to the month.
        </p>
      ) : null}
    </nav>
  );
}
