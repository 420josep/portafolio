import type {
  ExperienceLevel,
  ExperienceSummary,
  MonthInterval,
  Period,
  PeriodPrecision,
  Project,
  TechnologyCategory,
  TechnologyCategoryGroup,
  TechnologyDefinition,
  TechnologyExperience,
  TechnologyId,
  YearMonth,
} from '@/types';

import { boundsOf, calendarMonths, effortMonths, mergeIntervals } from './intervals';
import { currentYearMonth, fromMonthIndex, toMonthIndex } from './year-month';

/**
 * Umbrales del nivel derivado. Son reglas explícitas sobre datos medidos, no
 * una valoración subjetiva: se publican en la interfaz para que cualquiera
 * pueda comprobar por qué una tecnología cae en un nivel.
 */
export const LEVEL_THRESHOLDS = {
  core: { months: 36, projects: 3 },
  advanced: { months: 18, projects: 2 },
  intermediate: { months: 6, projects: 1 },
} as const;

export function deriveLevel(months: number, projectCount: number): ExperienceLevel {
  if (projectCount === 0) {
    return 'declared';
  }

  if (months >= LEVEL_THRESHOLDS.core.months && projectCount >= LEVEL_THRESHOLDS.core.projects) {
    return 'core';
  }

  if (
    months >= LEVEL_THRESHOLDS.advanced.months &&
    projectCount >= LEVEL_THRESHOLDS.advanced.projects
  ) {
    return 'advanced';
  }

  if (months >= LEVEL_THRESHOLDS.intermediate.months) {
    return 'intermediate';
  }

  return 'foundational';
}

/** Traduce un periodo a índices de mes, resolviendo los periodos abiertos. */
export function resolvePeriod(period: Period, referenceMonth: YearMonth): MonthInterval {
  const start = toMonthIndex(period.start);
  const end = toMonthIndex(period.end === 'present' ? referenceMonth : period.end);

  if (end < start) {
    throw new Error(
      `Periodo inválido: ${period.start} termina antes de empezar (${String(period.end)}).`,
    );
  }

  return { start, end };
}

export interface TechnologyExperienceInput {
  readonly projects: readonly Project[];
  readonly technologies: Readonly<Record<TechnologyId, TechnologyDefinition>>;
  /** Mes contra el que se resuelven los periodos abiertos. Por defecto, hoy. */
  readonly referenceMonth?: YearMonth;
}

interface TechnologyUsage {
  intervals: MonthInterval[];
  projectIds: string[];
  precision: PeriodPrecision;
}

/**
 * Calcula la experiencia por tecnología a partir del catálogo de proyectos.
 *
 * Reglas aplicadas:
 * 1. Los meses de calendario se obtienen uniendo intervalos: un mes en el que
 *    coinciden dos proyectos cuenta una sola vez.
 * 2. El esfuerzo acumulado por proyecto se calcula aparte (`effortMonths`) y no
 *    se presenta nunca como años de experiencia.
 * 3. Una tecnología sin proyectos con fechas queda como conocimiento declarado,
 *    con cero meses, en lugar de recibir una estimación.
 * 4. Si algún periodo asociado es aproximado, el resultado se marca como
 *    aproximado.
 */
export function buildTechnologyExperience(
  input: TechnologyExperienceInput,
): readonly TechnologyExperience[] {
  const referenceMonth = input.referenceMonth ?? currentYearMonth();
  const usageByTechnology = new Map<TechnologyId, TechnologyUsage>();

  for (const project of input.projects) {
    const interval = resolvePeriod(project.period, referenceMonth);

    for (const technologyId of project.technologies) {
      if (!(technologyId in input.technologies)) {
        throw new Error(
          `El proyecto "${project.id}" referencia una tecnología inexistente: "${technologyId}".`,
        );
      }

      const usage = usageByTechnology.get(technologyId) ?? {
        intervals: [],
        projectIds: [],
        precision: 'exact',
      };

      usage.intervals.push(interval);

      if (!usage.projectIds.includes(project.id)) {
        usage.projectIds.push(project.id);
      }

      if (project.period.precision === 'approximate') {
        usage.precision = 'approximate';
      }

      usageByTechnology.set(technologyId, usage);
    }
  }

  const entries = Object.entries(input.technologies) as [TechnologyId, TechnologyDefinition][];

  return entries
    .map(([id, definition]): TechnologyExperience => {
      const usage = usageByTechnology.get(id);

      if (!usage) {
        return {
          id,
          name: definition.name,
          category: definition.category,
          evidence: 'declared',
          calendarMonths: 0,
          effortMonths: 0,
          firstUse: null,
          lastUse: null,
          intervals: [],
          projectCount: 0,
          projectIds: [],
          precision: 'exact',
          level: 'declared',
          note: definition.note,
        };
      }

      const merged = mergeIntervals(usage.intervals);
      const bounds = boundsOf(merged);
      const months = calendarMonths(merged);

      return {
        id,
        name: definition.name,
        category: definition.category,
        evidence: 'project',
        calendarMonths: months,
        effortMonths: effortMonths(usage.intervals),
        firstUse: bounds ? fromMonthIndex(bounds.start) : null,
        lastUse: bounds ? fromMonthIndex(bounds.end) : null,
        intervals: merged,
        projectCount: usage.projectIds.length,
        projectIds: usage.projectIds,
        precision: usage.precision,
        level: deriveLevel(months, usage.projectIds.length),
        note: definition.note,
      };
    })
    .sort(
      (a, b) =>
        b.calendarMonths - a.calendarMonths ||
        b.projectCount - a.projectCount ||
        a.name.localeCompare(b.name, 'es'),
    );
}

export function groupTechnologiesByCategory(
  technologies: readonly TechnologyExperience[],
  categories: readonly TechnologyCategory[],
): readonly TechnologyCategoryGroup[] {
  return [...categories]
    .sort((a, b) => a.order - b.order)
    .map((category): TechnologyCategoryGroup => {
      const items = technologies.filter((technology) => technology.category === category.id);

      return {
        category,
        technologies: items,
        maxCalendarMonths: items.reduce(
          (max, technology) => Math.max(max, technology.calendarMonths),
          0,
        ),
      };
    })
    .filter((group) => group.technologies.length > 0);
}

export function buildExperienceSummary(
  technologies: readonly TechnologyExperience[],
  projects: readonly Project[],
  referenceMonth: YearMonth = currentYearMonth(),
): ExperienceSummary {
  const intervals = projects.map((project) => resolvePeriod(project.period, referenceMonth));
  const bounds = boundsOf(mergeIntervals(intervals));

  return {
    totalCalendarMonths: calendarMonths(intervals),
    technologiesWithProjects: technologies.filter(
      (technology) => technology.evidence === 'project',
    ).length,
    declaredTechnologies: technologies.filter((technology) => technology.evidence === 'declared')
      .length,
    projectCount: projects.length,
    firstRecordedMonth: bounds ? fromMonthIndex(bounds.start) : null,
    lastRecordedMonth: bounds ? fromMonthIndex(bounds.end) : null,
    hasApproximateData: projects.some((project) => project.period.precision === 'approximate'),
  };
}

/** Tecnologías con experiencia respaldada por proyectos, de mayor a menor. */
export function getPrimaryTechnologies(
  technologies: readonly TechnologyExperience[],
  limit: number,
): readonly TechnologyExperience[] {
  return technologies.filter((technology) => technology.evidence === 'project').slice(0, limit);
}
