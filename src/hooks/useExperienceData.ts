import { useMemo } from 'react';

import { loadPortfolioData } from '@/data';
import type {
  ExperienceSummary,
  TechnologyCategoryGroup,
  TechnologyExperience,
  YearMonth,
} from '@/types';
import {
  buildExperienceSummary,
  buildTechnologyExperience,
  groupTechnologiesByCategory,
} from '@/utils';

export interface ExperienceData {
  readonly technologies: readonly TechnologyExperience[];
  readonly groups: readonly TechnologyCategoryGroup[];
  readonly summary: ExperienceSummary;
}

/**
 * Derives all technology experience from the declared usage records. A single
 * calculation point keeps sections from repeating the work and guarantees that
 * home and skills show exactly the same figures.
 *
 * Technology experience counts every declared use, non-commercial work
 * included, because the practice is real. The headline summary counts only
 * commercial roles and projects, so "time employed" never reads as more
 * professional time than there actually was.
 */
export function useExperienceData(referenceMonth?: YearMonth): ExperienceData {
  return useMemo(() => {
    const data = loadPortfolioData();

    const technologies = buildTechnologyExperience({
      technologies: data.technologies,
      usage: data.usage,
    });

    return {
      technologies,
      groups: groupTechnologiesByCategory(technologies, data.technologyCategories),
      summary: buildExperienceSummary({
        technologies,
        jobs: data.jobs,
        projects: data.commercialProjects,
        usage: data.usage,
        asOf: referenceMonth ?? data.asOf,
      }),
    };
  }, [referenceMonth]);
}
