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
import { groupTechnologiesByCategory, sortTechnologiesByRecency } from '@/utils';

function normalize(value: string): string {
  return value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

export default function SkillsPage() {
  const { technologies: byMonths, summary } = useExperienceData();

  /*
   * Most recently used first, so what is current reads before what is not. The
   * figures are identical either way; only the order changes.
   */
  const technologies = useMemo(() => sortTechnologiesByRecency(byMonths), [byMonths]);

  useDocumentMeta(PAGE_META.skills);

  const [category, setCategory] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');
  const [includeDeclared, setIncludeDeclared] = useState(true);

  const scaleMax = useMemo(
    () => byMonths.reduce((max, technology) => Math.max(max, technology.activeMonths), 0),
    [byMonths],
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
          Months declared per role, bounded by dates
        </h1>
        <p className="text-lead text-ink-muted mt-8 max-w-3xl">
          For each role I state how many months I actually used each technology, and every figure is
          bounded by the role dates behind it. There are no proficiency percentages and no
          hand-assigned levels: levels follow published thresholds, and a technology I never used
          commercially shows as declared knowledge rather than receiving an estimate.
        </p>
        <div className="mt-12">
          <SkillsSummary summary={summary} />
        </div>
      </section>

      <section aria-labelledby="evolution-title" className="bg-canvas-raised border-line border-y">
        <div className="shell py-section">
          <h2 id="evolution-title" className="font-display text-display-md max-w-2xl">
            When each technology was in use
          </h2>
          <p className="text-ink-muted mt-5 max-w-2xl text-base">
            Everything with declared use, most recently used first, so what is current reads before
            what is not. Bar width is the window the use is bounded by; bar density is how much of
            that window was real use — a wide, sparse bar means a tool touched now and then over
            years.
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
