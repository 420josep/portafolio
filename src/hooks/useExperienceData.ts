import { useMemo } from 'react';

import { COMMERCIAL_PROJECTS, PROJECTS, TECHNOLOGIES, TECHNOLOGY_CATEGORIES } from '@/data';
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
 *
 * Technology experience counts every project, non-commercial work included,
 * because the practice is real. The headline summary counts only commercial
 * work, so "recorded experience" never reads as more professional time than
 * there actually is.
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
      summary: buildExperienceSummary(technologies, COMMERCIAL_PROJECTS, referenceMonth),
    };
  }, [referenceMonth]);
}
