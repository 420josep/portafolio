import { motion, useReducedMotion } from 'motion/react';

import { ActionLink } from '@/components/ui';
import { DURATION, EASE_EDITORIAL } from '@/constants/motion';
import { COMBINED_DOWNLOADS, PROFILE, WORK_EXPERIENCE } from '@/data';
import type { ExperienceSummary } from '@/types';
import { formatMonths, withBase } from '@/utils';

interface HeroProps {
  readonly summary: ExperienceSummary;
}

interface Stat {
  readonly value: string;
  readonly label: string;
}

export function Hero({ summary }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  const stats: readonly Stat[] = [
    { value: formatMonths(summary.totalCalendarMonths), label: 'Recorded experience' },
    { value: String(summary.projectCount), label: 'Documented projects' },
    { value: String(WORK_EXPERIENCE.length), label: 'Teams and clients' },
    { value: COMBINED_DOWNLOADS, label: 'Combined app downloads' },
  ];

  const headline = PROFILE.name.split(' ');

  return (
    <section className="grain relative overflow-hidden">
      {/* Vertical rule carrying the speciality: identity without ornament. */}
      <div className="pointer-events-none absolute top-0 left-0 hidden h-full w-16 items-center justify-center lg:flex">
        <span className="eyebrow text-ink-subtle [writing-mode:vertical-rl] rotate-180">
          {PROFILE.title} · {PROFILE.location}
        </span>
        <span aria-hidden="true" className="bg-line absolute top-0 right-0 h-full w-px" />
      </div>

      <div className="shell pt-20 pb-section lg:pt-28">
        <p className="eyebrow text-ink-subtle">{PROFILE.specialties.join(' · ')}</p>

        <h1 className="text-display-xl font-display mt-8 max-w-5xl">
          {headline.map((word, index) => (
            <motion.span
              key={`${word}-${String(index)}`}
              className="mr-[0.22em] inline-block"
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: '0.28em' }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{
                duration: DURATION.slow,
                ease: EASE_EDITORIAL,
                delay: index * 0.08,
              }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <p className="text-lead text-ink-muted lg:col-span-7 lg:col-start-1">
            {PROFILE.valueProposition}
          </p>

          <div className="lg:col-span-4 lg:col-start-9">
            <p className="eyebrow text-ink-subtle">Availability</p>
            <p className="mt-3 text-base">{PROFILE.availability}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ActionLink to="/skills" showIcon={false}>
                Skills and experience
              </ActionLink>
              <ActionLink href={withBase('/#projects')} variant="outline" showIcon={false}>
                Projects
              </ActionLink>
            </div>
          </div>
        </div>

        <dl className="border-line mt-20 grid grid-cols-2 gap-x-8 gap-y-10 border-t pt-10 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="eyebrow text-ink-subtle">{stat.label}</dt>
              <dd className="font-display mt-2 text-2xl leading-tight lg:text-3xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
