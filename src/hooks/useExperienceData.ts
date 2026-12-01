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
 * Deriva toda la experiencia tecnológica del catálogo de proyectos. Un solo
 * punto de cálculo evita que cada sección repita el trabajo y garantiza que
 * inicio y skills muestren exactamente las mismas cifras.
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
