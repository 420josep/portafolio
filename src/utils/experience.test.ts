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
    summary: 'Test summary.',
    problem: 'Test problem.',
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
  it('resolves a closed period', () => {
    expect(resolvePeriod(exact('2024-01', '2024-12'), REFERENCE)).toEqual({
      start: 24288,
      end: 24299,
    });
  });

  it('resolves an open period against the reference month', () => {
    const open = { start: '2026-01', end: 'present', precision: 'exact' } as Period;
    const resolved = resolvePeriod(open, REFERENCE);

    expect(resolved.end - resolved.start + 1).toBe(12);
  });

  it('throws when a period ends before it starts', () => {
    expect(() => resolvePeriod(exact('2024-12', '2024-01'), REFERENCE)).toThrow();
  });
});

describe('deriveLevel', () => {
  it('marks any technology without projects as declared', () => {
    expect(deriveLevel(0, 0)).toBe('declared');
    expect(deriveLevel(120, 0)).toBe('declared');
  });

  it('requires both months and projects for the core level', () => {
    expect(deriveLevel(36, 3)).toBe('core');
    expect(deriveLevel(35, 3)).toBe('advanced');
    expect(deriveLevel(36, 2)).toBe('advanced');
  });

  it('applies the intermediate thresholds', () => {
    expect(deriveLevel(18, 2)).toBe('advanced');
    expect(deriveLevel(18, 1)).toBe('intermediate');
    expect(deriveLevel(6, 1)).toBe('intermediate');
    expect(deriveLevel(5, 1)).toBe('foundational');
  });
});

describe('buildTechnologyExperience', () => {
  it('adds separate periods of the same technology', () => {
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

  it('does not duplicate months when two projects overlap', () => {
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

  it('keeps accumulated effort apart from calendar months', () => {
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

  it('flags experience derived from an approximate period', () => {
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

  it('exposes declared technologies with no experience', () => {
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

  it('does not count a project twice when it lists a technology twice', () => {
    const technologies = buildTechnologyExperience({
      projects: [project('a', exact('2024-01', '2024-06'), ['react', 'react'])],
      technologies: registry,
      referenceMonth: REFERENCE,
    });

    expect(technologies.find((item) => item.id === 'react')?.projectCount).toBe(1);
  });

  it('throws when a project references an unknown technology', () => {
    expect(() =>
      buildTechnologyExperience({
        projects: [project('a', exact('2024-01', '2024-06'), ['angular'])],
        technologies: registry,
        referenceMonth: REFERENCE,
      }),
    ).toThrow(/unknown technology/);
  });

  it('sorts by calendar experience, highest first', () => {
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

describe('primary and supporting use', () => {
  it('counts supporting use in calendar months but not in primary months', () => {
    const technologies = buildTechnologyExperience({
      projects: [
        project('a', exact('2020-01', '2020-06'), ['react']),
        project('b', exact('2024-01', '2024-12'), ['typescript'], {
          supportingTechnologies: ['react'],
        }),
      ],
      technologies: registry,
      referenceMonth: REFERENCE,
    });
    const react = technologies.find((item) => item.id === 'react');

    expect(react?.calendarMonths).toBe(18);
    expect(react?.primaryMonths).toBe(6);
    expect(react?.supportingMonths).toBe(12);
    expect(react?.projectCount).toBe(2);
    expect(react?.supportingProjectIds).toEqual(['b']);
  });

  it('derives the level from primary use only', () => {
    const technologies = buildTechnologyExperience({
      projects: [
        project('a', exact('2015-01', '2015-03'), ['react']),
        project('b', exact('2016-01', '2024-12'), ['typescript'], {
          supportingTechnologies: ['react'],
        }),
      ],
      technologies: registry,
      referenceMonth: REFERENCE,
    });
    const react = technologies.find((item) => item.id === 'react');

    expect(react?.calendarMonths).toBeGreaterThan(100);
    expect(react?.level).toBe('foundational');
  });

  it('ranks daily use above occasional use spread over years', () => {
    const technologies = buildTechnologyExperience({
      projects: [
        project('a', exact('2015-01', '2015-03'), ['react-native'], {
          supportingTechnologies: ['angular'],
        }),
        project('b', exact('2016-01', '2024-12'), ['typescript'], {
          supportingTechnologies: ['angular'],
        }),
        project('c', exact('2022-01', '2024-12'), ['react']),
      ],
      technologies: { ...registry, angular: { name: 'Angular', category: 'frameworks' } },
      referenceMonth: REFERENCE,
    });

    expect(technologies[0]?.id).toBe('typescript');
    expect(technologies[1]?.id).toBe('react');
  });

  it('keeps a technology primary when a project lists it in both sets', () => {
    const technologies = buildTechnologyExperience({
      projects: [
        project('a', exact('2024-01', '2024-06'), ['react'], {
          supportingTechnologies: ['react'],
        }),
      ],
      technologies: registry,
      referenceMonth: REFERENCE,
    });
    const react = technologies.find((item) => item.id === 'react');

    expect(react?.projectCount).toBe(1);
    expect(react?.supportingProjectIds).toEqual([]);
    expect(react?.primaryMonths).toBe(6);
  });
});

describe('buildExperienceSummary', () => {
  it('merges the periods of every project', () => {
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

  it('reports when no data is approximate', () => {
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
  it('groups, sorts and drops empty categories', () => {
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
