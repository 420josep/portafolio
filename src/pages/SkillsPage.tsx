import { useMemo, useState } from 'react';

import { CategoryGroup } from '@/components/skills/CategoryGroup';
import { ExperienceChart } from '@/components/skills/ExperienceChart';
import { SkillsFilters, type CategoryFilter } from '@/components/skills/SkillsFilters';
import { SkillsSummary } from '@/components/skills/SkillsSummary';
import { SpecializationBlock } from '@/components/skills/SpecializationBlock';
import { ActionLink } from '@/components/ui';
import { TECHNOLOGY_CATEGORIES } from '@/data';
import { useExperienceData } from '@/hooks/useExperienceData';
import { groupTechnologiesByCategory } from '@/utils';

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

export default function SkillsPage() {
  const { technologies, summary } = useExperienceData();
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');
  const [includeDeclared, setIncludeDeclared] = useState(true);

  const scaleMax = useMemo(
    () => technologies.reduce((max, technology) => Math.max(max, technology.calendarMonths), 0),
    [technologies],
  );

  const filtered = useMemo(() => {
    const needle = normalize(query.trim());

    return technologies.filter((technology) => {
      if (!includeDeclared && technology.evidence === 'declared') {
        return false;
      }

      if (category !== 'all' && technology.category !== category) {
        return false;
      }

      return needle.length === 0 || normalize(technology.name).includes(needle);
    });
  }, [technologies, query, category, includeDeclared]);

  const groups = useMemo(
    () => groupTechnologiesByCategory(filtered, TECHNOLOGY_CATEGORIES),
    [filtered],
  );

  return (
    <>
      <section className="grain shell pt-20 pb-14">
        <p className="eyebrow text-ink-subtle">Skills y tecnologías</p>
        <h1 className="text-display-lg font-display mt-8 max-w-4xl">
          Experiencia calculada, no declarada
        </h1>
        <p className="text-lead text-ink-muted mt-8 max-w-3xl">
          Cada cifra de esta página se deriva de mi catálogo de proyectos y de sus periodos. No hay
          porcentajes de dominio ni niveles asignados a mano: si un dato no se puede respaldar,
          aparece como conocimiento declarado.
        </p>
        <div className="mt-12">
          <SkillsSummary summary={summary} />
        </div>
      </section>

      <section
        aria-labelledby="evolucion-titulo"
        className="bg-canvas-raised border-line border-y"
      >
        <div className="shell py-section">
          <h2 id="evolucion-titulo" className="font-display text-display-md max-w-2xl">
            Evolución del uso
          </h2>
          <p className="text-ink-muted mt-5 max-w-2xl text-base">
            Tramos reales de uso de las diez tecnologías con más meses registrados. Los huecos
            indican periodos sin proyectos documentados con esa tecnología.
          </p>
          <div className="mt-12">
            <ExperienceChart technologies={technologies} />
          </div>
        </div>
      </section>

      <div className="shell">
        <SkillsFilters
          categories={TECHNOLOGY_CATEGORIES}
          category={category}
          onCategoryChange={setCategory}
          query={query}
          onQueryChange={setQuery}
          includeDeclared={includeDeclared}
          onIncludeDeclaredChange={setIncludeDeclared}
          resultCount={filtered.length}
        />

        {groups.length > 0 ? (
          <div className="divide-line divide-y">
            {groups.map((group) => (
              <CategoryGroup key={group.category.id} group={group} scaleMax={scaleMax} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <p className="font-display text-2xl">Sin resultados</p>
            <p className="text-ink-muted mt-3 text-sm">
              Ninguna tecnología coincide con los filtros aplicados.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('all');
                setIncludeDeclared(true);
              }}
              className="border-line-strong hover:border-ink mt-8 rounded-full border px-6 py-2.5 text-sm transition-colors"
            >
              Limpiar filtros
            </button>
          </div>
        )}

        <div className="py-section">
          <SpecializationBlock technologies={technologies} />
        </div>
      </div>

      <section className="border-line bg-canvas-sunken border-t">
        <div className="shell flex flex-col items-start gap-6 py-20 lg:flex-row lg:items-center lg:justify-between">
          <p className="font-display max-w-2xl text-3xl leading-tight">
            ¿Quieres ver estas tecnologías aplicadas a productos reales?
          </p>
          <ActionLink to="/" showIcon={false}>
            Ver proyectos
          </ActionLink>
        </div>
      </section>
    </>
  );
}
