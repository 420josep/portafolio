import { describe, expect, it } from 'vitest';

import type { Period, Project, TechnologyDefinition, TechnologyId } from '@/types';

import { TECHNOLOGY_CATEGORIES } from '@/data';

import {
  buildExperienceSummary,
  buildTechnologyExperience,
  deriveLevel,
  groupTechnologiesByCategory,
  resolvePeriod,
} from './experience';

const REFERENCE = '2026-12' as const;

const exact = (start: string, end: string): Period =>
  ({ start, end, precision: 'exact' }) as Period;

const approximate = (start: string, end: string): Period =>
  ({ start, end, precision: 'approximate' }) as Period;

function project(
  id: string,
  period: Period,
  technologies: readonly TechnologyId[],
  overrides: Partial<Project> = {},
): Project {
  return {
    id,
    name: id,
    company: 'Fixture',
    kind: 'web',
    period,
    summary: 'Resumen de prueba.',
    problem: 'Problema de prueba.',
    contribution: [],
    technologies,
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'ink', monogram: 'FX', caption: 'Fixture' },
    ...overrides,
  };
}

const registry = {
  react: { name: 'React', category: 'frameworks' },
  'react-native': { name: 'React Native', category: 'frameworks' },
  typescript: { name: 'TypeScript', category: 'languages' },
  nextjs: { name: 'Next.js', category: 'frameworks' },
} as unknown as Readonly<Record<TechnologyId, TechnologyDefinition>>;

describe('resolvePeriod', () => {
  it('resuelve un periodo cerrado', () => {
    expect(resolvePeriod(exact('2024-01', '2024-12'), REFERENCE)).toEqual({
      start: 24288,
      end: 24299,
    });
  });

  it('resuelve un periodo abierto contra el mes de referencia', () => {
    const open = { start: '2026-01', end: 'present', precision: 'exact' } as Period;
    const resolved = resolvePeriod(open, REFERENCE);

    expect(resolved.end - resolved.start + 1).toBe(12);
  });

  it('lanza error si el periodo termina antes de empezar', () => {
    expect(() => resolvePeriod(exact('2024-12', '2024-01'), REFERENCE)).toThrow();
  });
});

describe('deriveLevel', () => {
  it('marca como declarada cualquier tecnología sin proyectos', () => {
    expect(deriveLevel(0, 0)).toBe('declared');
    expect(deriveLevel(120, 0)).toBe('declared');
  });

  it('exige meses y proyectos para el nivel núcleo', () => {
    expect(deriveLevel(36, 3)).toBe('core');
    expect(deriveLevel(35, 3)).toBe('advanced');
    expect(deriveLevel(36, 2)).toBe('advanced');
  });

  it('aplica los umbrales intermedios', () => {
    expect(deriveLevel(18, 2)).toBe('advanced');
    expect(deriveLevel(18, 1)).toBe('intermediate');
    expect(deriveLevel(6, 1)).toBe('intermediate');
    expect(deriveLevel(5, 1)).toBe('foundational');
  });
});

describe('buildTechnologyExperience', () => {
  it('suma periodos separados de la misma tecnología', () => {
    const technologies = buildTechnologyExperience({
      projects: [
        project('a', exact('2022-01', '2022-12'), ['react', 'typescript']),
        project('b', exact('2023-03', '2024-09'), ['react']),
      ],
      technologies: registry,
      referenceMonth: REFERENCE,
    });
    const react = technologies.find((item) => item.id === 'react');

    expect(react).toBeDefined();
    expect(react?.calendarMonths).toBe(31);
    expect(react?.effortMonths).toBe(31);
    expect(react?.projectCount).toBe(2);
    expect(react?.firstUse).toBe('2022-01');
    expect(react?.lastUse).toBe('2024-09');
    expect(react?.level).toBe('advanced');
  });

  it('no duplica meses cuando dos proyectos coinciden en el tiempo', () => {
    const technologies = buildTechnologyExperience({
      projects: [
        project('a', exact('2024-01', '2024-12'), ['react']),
        project('b', exact('2024-06', '2025-06'), ['react']),
      ],
      technologies: registry,
      referenceMonth: REFERENCE,
    });
    const react = technologies.find((item) => item.id === 'react');

    expect(react?.calendarMonths).toBe(18);
    expect(react?.effortMonths).toBe(25);
    expect(react?.projectCount).toBe(2);
  });

  it('separa el esfuerzo acumulado de los meses de calendario', () => {
    const technologies = buildTechnologyExperience({
      projects: [
        project('a', exact('2024-01', '2024-12'), ['react']),
        project('b', exact('2024-01', '2024-12'), ['react']),
        project('c', exact('2024-01', '2024-12'), ['react']),
      ],
      technologies: registry,
      referenceMonth: REFERENCE,
    });
    const react = technologies.find((item) => item.id === 'react');

    expect(react?.calendarMonths).toBe(12);
    expect(react?.effortMonths).toBe(36);
  });

  it('marca como aproximada la experiencia derivada de un periodo aproximado', () => {
    const technologies = buildTechnologyExperience({
      projects: [
        project('a', exact('2024-01', '2024-06'), ['react']),
        project('b', approximate('2025-01', '2025-06'), ['react']),
        project('c', exact('2024-01', '2024-06'), ['typescript']),
      ],
      technologies: registry,
      referenceMonth: REFERENCE,
    });

    expect(technologies.find((item) => item.id === 'react')?.precision).toBe('approximate');
    expect(technologies.find((item) => item.id === 'typescript')?.precision).toBe('exact');
  });

  it('expone sin experiencia las tecnologías declaradas sin proyectos', () => {
    const technologies = buildTechnologyExperience({
      projects: [project('a', exact('2024-01', '2024-06'), ['react'])],
      technologies: registry,
      referenceMonth: REFERENCE,
    });
    const next = technologies.find((item) => item.id === 'nextjs');

    expect(next?.evidence).toBe('declared');
    expect(next?.calendarMonths).toBe(0);
    expect(next?.projectCount).toBe(0);
    expect(next?.firstUse).toBeNull();
    expect(next?.level).toBe('declared');
  });

  it('no repite un proyecto que lista la misma tecnología dos veces', () => {
    const technologies = buildTechnologyExperience({
      projects: [project('a', exact('2024-01', '2024-06'), ['react', 'react'])],
      technologies: registry,
      referenceMonth: REFERENCE,
    });

    expect(technologies.find((item) => item.id === 'react')?.projectCount).toBe(1);
  });

  it('lanza error si un proyecto referencia una tecnología inexistente', () => {
    expect(() =>
      buildTechnologyExperience({
        projects: [project('a', exact('2024-01', '2024-06'), ['angular'])],
        technologies: registry,
        referenceMonth: REFERENCE,
      }),
    ).toThrow(/tecnología inexistente/);
  });

  it('ordena de mayor a menor experiencia de calendario', () => {
    const technologies = buildTechnologyExperience({
      projects: [
        project('a', exact('2020-01', '2024-12'), ['react']),
        project('b', exact('2024-01', '2024-06'), ['typescript']),
      ],
      technologies: registry,
      referenceMonth: REFERENCE,
    });

    expect(technologies[0]?.id).toBe('react');
  });
});

describe('buildExperienceSummary', () => {
  it('une los periodos de todos los proyectos', () => {
    const projects = [
      project('a', exact('2024-01', '2024-12'), ['react']),
      project('b', approximate('2024-06', '2025-06'), ['typescript']),
    ];
    const technologies = buildTechnologyExperience({
      projects,
      technologies: registry,
      referenceMonth: REFERENCE,
    });
    const summary = buildExperienceSummary(technologies, projects, REFERENCE);

    expect(summary.totalCalendarMonths).toBe(18);
    expect(summary.projectCount).toBe(2);
    expect(summary.technologiesWithProjects).toBe(2);
    expect(summary.firstRecordedMonth).toBe('2024-01');
    expect(summary.lastRecordedMonth).toBe('2025-06');
    expect(summary.hasApproximateData).toBe(true);
  });

  it('informa cuando no hay datos aproximados', () => {
    const projects = [project('a', exact('2024-01', '2024-12'), ['react'])];
    const technologies = buildTechnologyExperience({
      projects,
      technologies: registry,
      referenceMonth: REFERENCE,
    });

    expect(buildExperienceSummary(technologies, projects, REFERENCE).hasApproximateData).toBe(
      false,
    );
  });
});

describe('groupTechnologiesByCategory', () => {
  it('agrupa, ordena y descarta categorías vacías', () => {
    const technologies = buildTechnologyExperience({
      projects: [project('a', exact('2024-01', '2024-12'), ['react', 'typescript'])],
      technologies: registry,
      referenceMonth: REFERENCE,
    });
    const groups = groupTechnologiesByCategory(technologies, TECHNOLOGY_CATEGORIES);
    const ids = groups.map((group) => group.category.id);

    expect(ids).toEqual(['languages', 'frameworks']);
    expect(groups.every((group) => group.technologies.length > 0)).toBe(true);
    expect(groups.find((group) => group.category.id === 'frameworks')?.maxCalendarMonths).toBe(12);
  });
});
