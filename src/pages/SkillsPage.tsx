import { useMemo, useState } from 'react';

import { CategoryGroup } from '@/components/skills/CategoryGroup';
import { ExperienceChart } from '@/components/skills/ExperienceChart';
import { SkillsFilters, type CategoryFilter } from '@/components/skills/SkillsFilters';
import { SkillsSummary } from '@/components/skills/SkillsSummary';
import { SpecializationBlock } from '@/components/skills/SpecializationBlock';
import { ActionLink } from '@/components/ui';
import { PAGE_META } from '@/constants/seo';
import { TECHNOLOGY_CATEGORIES } from '@/data';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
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

  useDocumentMeta(PAGE_META.skills);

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
        <p className="eyebrow text-ink-subtle">Skills and technologies</p>
        <h1 className="text-display-lg font-display mt-8 max-w-4xl">
          Calculated experience, not claimed
        </h1>
        <p className="text-lead text-ink-muted mt-8 max-w-3xl">
          Every figure on this page is derived from my project catalog and its periods. There are
          no proficiency percentages and no hand-assigned levels: when a number cannot be backed
          up, it shows as declared knowledge.
        </p>
        <div className="mt-12">
          <SkillsSummary summary={summary} />
        </div>
      </section>

      <section
        aria-labelledby="evolution-title"
        className="bg-canvas-raised border-line border-y"
      >
        <div className="shell py-section">
          <h2 id="evolution-title" className="font-display text-display-md max-w-2xl">
            Usage over time
          </h2>
          <p className="text-ink-muted mt-5 max-w-2xl text-base">
            Real usage spans for the ten technologies with the most recorded months. Gaps mark
            periods with no documented project using that technology.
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
            <p className="font-display text-2xl">No results</p>
            <p className="text-ink-muted mt-3 text-sm">
              No technology matches the current filters.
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
              Clear filters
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
            Want to see these technologies applied to real products?
          </p>
          <ActionLink to="/" showIcon={false}>
            See the projects
          </ActionLink>
        </div>
      </section>
    </>
  );
}
