import { CATEGORY_ICONS } from '@/constants/categories';
import type { TechnologyCategoryGroup } from '@/types';

import { TechnologyRow } from './TechnologyRow';

interface CategoryGroupProps {
  readonly group: TechnologyCategoryGroup;
  readonly scaleMax: number;
}

export function CategoryGroup({ group, scaleMax }: CategoryGroupProps) {
  const Icon = CATEGORY_ICONS[group.category.id];

  return (
    <section aria-labelledby={`categoria-${group.category.id}`} className="py-10">
      <header className="border-line flex flex-col gap-3 border-b pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-start gap-4">
          <Icon aria-hidden="true" className="text-clay mt-1 size-5 shrink-0" />
          <div>
            <h2 id={`categoria-${group.category.id}`} className="font-display text-2xl">
              {group.category.label}
            </h2>
            <p className="text-ink-muted mt-1 max-w-xl text-sm">{group.category.description}</p>
          </div>
        </div>
        <p className="eyebrow text-ink-subtle shrink-0">
          {group.technologies.length} tecnologías
        </p>
      </header>

      <ul className="mt-2">
        {group.technologies.map((technology) => (
          <TechnologyRow key={technology.id} technology={technology} scaleMax={scaleMax} />
        ))}
      </ul>
    </section>
  );
}
