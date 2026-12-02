import { Search } from 'lucide-react';

import type { TechnologyCategory } from '@/types';
import { cn } from '@/utils/cn';

/** A technology category id, or the `all` sentinel for no filtering. */
export type CategoryFilter = string;

interface SkillsFiltersProps {
  readonly categories: readonly TechnologyCategory[];
  readonly category: CategoryFilter;
  readonly onCategoryChange: (value: CategoryFilter) => void;
  readonly query: string;
  readonly onQueryChange: (value: string) => void;
  readonly includeDeclared: boolean;
  readonly onIncludeDeclaredChange: (value: boolean) => void;
  readonly resultCount: number;
}

export function SkillsFilters({
  categories,
  category,
  onCategoryChange,
  query,
  onQueryChange,
  includeDeclared,
  onIncludeDeclaredChange,
  resultCount,
}: SkillsFiltersProps) {
  const options: readonly { readonly id: CategoryFilter; readonly label: string }[] = [
    { id: 'all', label: 'All' },
    ...categories.map((item) => ({ id: item.id, label: item.label })),
  ];

  return (
    <div className="border-line bg-canvas/95 sticky top-18 z-20 border-y py-5 backdrop-blur-none">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-xs">
          <label htmlFor="search-technology" className="sr-only">
            Search technology
          </label>
          <Search
            aria-hidden="true"
            className="text-ink-subtle pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2"
          />
          <input
            id="search-technology"
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search technology"
            className="border-line-strong focus-visible:border-ink placeholder:text-ink-subtle w-full rounded-full border bg-transparent py-2.5 pr-4 pl-11 text-sm transition-colors duration-200"
          />
        </div>

        <div className="flex items-center gap-4">
          <label className="text-ink-muted flex cursor-pointer items-center gap-2.5 text-sm">
            <input
              type="checkbox"
              checked={includeDeclared}
              onChange={(event) => onIncludeDeclaredChange(event.target.checked)}
              className="accent-petrol size-4"
            />
            Include declared knowledge
          </label>
          <p aria-live="polite" className="text-ink-subtle font-mono text-xs">
            {resultCount} {resultCount === 1 ? 'result' : 'results'}
          </p>
        </div>
      </div>

      <div className="-mx-1 mt-5 flex gap-2 overflow-x-auto px-1 pb-1">
        {options.map((option) => {
          const active = option.id === category;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onCategoryChange(option.id)}
              aria-pressed={active}
              className={cn(
                'shrink-0 rounded-full border px-4 py-1.5 font-mono text-[0.6875rem] tracking-[0.08em] whitespace-nowrap uppercase transition-colors duration-200',
                active
                  ? 'border-petrol bg-petrol text-ink-inverse'
                  : 'border-line text-ink-muted hover:border-ink hover:text-ink',
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
