import { PRIMARY_SPECIALIZATION } from '@/data';
import type { TechnologyExperience } from '@/types';
import { formatMonths } from '@/utils';

interface SpecializationBlockProps {
  readonly technologies: readonly TechnologyExperience[];
}

export function SpecializationBlock({ technologies }: SpecializationBlockProps) {
  const items = PRIMARY_SPECIALIZATION.map((id) =>
    technologies.find((technology) => technology.id === id),
  ).filter((technology): technology is TechnologyExperience => technology !== undefined);

  return (
    <section aria-labelledby="especializacion-titulo" className="border-line border-t pt-10">
      <h2 id="especializacion-titulo" className="eyebrow text-ink-subtle">
        Especialización principal
      </h2>
      <p className="text-ink-muted mt-4 max-w-2xl text-sm">
        Declarada en mi CV. Junto a cada tecnología aparece la cifra medida en proyectos, para que
        la declaración se pueda comprobar.
      </p>

      <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-6">
        {items.map((technology) => (
          <li key={technology.id}>
            <p className="font-display text-lg">{technology.name}</p>
            <p className="text-ink-subtle font-mono text-[0.6875rem]">
              {technology.evidence === 'project'
                ? formatMonths(technology.calendarMonths)
                : 'Conocimiento declarado'}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
