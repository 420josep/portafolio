import { useMemo } from 'react';

import { PROJECTS, TECHNOLOGIES, TECHNOLOGY_CATEGORIES } from '@/data';
import type { ExperienceSummary, TechnologyCategoryGroup, TechnologyExperience, YearMonth } from '@/types';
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
 * Derives all technology experience from the project catalog. A single
 * calculation point keeps sections from repeating the work and guarantees that
 * home and skills show exactly the same figures.
 */
export function useExperienceData(referenceMonth?: YearMonth): ExperienceData {
  return useMemo(() => {
    const technologies = buildTechnologyExperience({
      projects: PROJECTS,
      technologies: TECHNOLOGIES,
      referenceMonth,
    });

    return {
      technologies,
      groups: groupTechnologiesByCategory(technologies, TECHNOLOGY_CATEGORIES),
      summary: buildExperienceSummary(technologies, PROJECTS, referenceMonth),
    };
  }, [referenceMonth]);
}
