import { ActionLink, MeasureBar, Reveal, SectionHeading } from '@/components/ui';
import { STAGGER } from '@/constants/motion';
import type { TechnologyExperience } from '@/types';
import { formatMonths, formatProjectCount, getPrimaryTechnologies } from '@/utils';

interface PrimaryTechnologiesProps {
  readonly technologies: readonly TechnologyExperience[];
}

export function PrimaryTechnologies({ technologies }: PrimaryTechnologiesProps) {
  /*
   * Tools and languages only: practices keep their own section rather than
   * competing with what they were practised with. Long enough that the
   * databases are all visible, not just the top few.
   */
  const primary = getPrimaryTechnologies(
    technologies.filter((technology) => technology.category !== 'practices'),
    16,
  );
  const max = primary.reduce((value, technology) => Math.max(value, technology.activeMonths), 0);

  return (
    <section id="stack" aria-labelledby="stack-title" className="shell py-section">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          index="03 — Technologies"
          title="Primary stack"
          id="stack-title"
          description="Months of real use declared per role, so the ranking reflects what I actually worked with rather than how long I was employed."
        />
        <ActionLink to="/skills" variant="inline">
          See the full breakdown
        </ActionLink>
      </div>

      <ul className="border-line mt-14 border-t">
        {primary.map((technology, index) => (
          <Reveal key={technology.id} delay={index * 0.04}>
            <li className="border-line grid grid-cols-12 items-center gap-4 border-b py-5">
              <span className="font-mono text-xs text-clay col-span-2 sm:col-span-1">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="col-span-10 text-base sm:col-span-4">{technology.name}</span>

              <div className="col-span-12 sm:col-span-4">
                <MeasureBar
                  className="h-px"
                  fraction={max > 0 ? technology.activeMonths / max : 0}
                  delay={index * STAGGER}
                  label={`${formatMonths(technology.activeMonths)} of declared use`}
                />
              </div>

              <span className="text-ink-muted col-span-7 text-sm sm:col-span-2">
                {formatMonths(technology.activeMonths)}
              </span>
              <span className="text-ink-subtle col-span-5 text-right text-xs sm:col-span-1">
                {formatProjectCount(technology.projectCount)}
              </span>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
