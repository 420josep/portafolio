import { ActionLink, Reveal, SectionHeading } from '@/components/ui';
import type { TechnologyExperience } from '@/types';
import { formatMonths, formatProjectCount, getPrimaryTechnologies } from '@/utils';

interface PrimaryTechnologiesProps {
  readonly technologies: readonly TechnologyExperience[];
}

export function PrimaryTechnologies({ technologies }: PrimaryTechnologiesProps) {
  const primary = getPrimaryTechnologies(technologies, 8);
  const max = primary.reduce((value, technology) => Math.max(value, technology.calendarMonths), 0);

  return (
    <section id="tecnologias" aria-labelledby="tecnologias-titulo" className="shell py-section">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          index="03 — Tecnologías"
          title="Stack principal"
          id="tecnologias-titulo"
          description="Meses de calendario calculados a partir de los proyectos en que se usó cada tecnología, sin duplicar periodos simultáneos."
        />
        <ActionLink to="/skills" variant="inline">
          Ver el desglose completo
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
                <div
                  className="bg-line relative h-px w-full"
                  role="img"
                  aria-label={`${formatMonths(technology.calendarMonths)} de experiencia`}
                >
                  <span
                    className="bg-petrol absolute inset-y-0 left-0 block h-px"
                    style={{
                      width: max > 0 ? `${String((technology.calendarMonths / max) * 100)}%` : '0%',
                    }}
                  />
                </div>
              </div>

              <span className="text-ink-muted col-span-7 text-sm sm:col-span-2">
                {formatMonths(technology.calendarMonths)}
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
