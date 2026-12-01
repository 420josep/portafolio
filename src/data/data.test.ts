import { describe, expect, it } from 'vitest';

import type { TechnologyId } from '@/types';

import {
  buildExperienceSummary,
  buildTechnologyExperience,
  calendarMonths,
  isYearMonth,
  resolvePeriod,
} from '@/utils';

import { PROFILE } from './profile';
import { COMMERCIAL_PROJECTS, PROJECTS } from './projects';
import { DECLARED_TECHNOLOGIES, TECHNOLOGIES, TECHNOLOGY_CATEGORIES } from './technologies';
import { WORK_EXPERIENCE } from './work-experience';

const REFERENCE = '2026-12' as const;

describe('project catalog', () => {
  it('has no duplicate identifiers', () => {
    const ids = PROJECTS.map((project) => project.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it('only references registered technologies', () => {
    const known = new Set(Object.keys(TECHNOLOGIES));

    for (const project of PROJECTS) {
      for (const technology of [
        ...project.technologies,
        ...(project.supportingTechnologies ?? []),
      ]) {
        expect(known.has(technology)).toBe(true);
      }
    }
  });

  it('uses valid dates and coherent periods', () => {
    for (const project of PROJECTS) {
      expect(isYearMonth(project.period.start)).toBe(true);
      expect(project.period.end === 'present' || isYearMonth(project.period.end)).toBe(true);
      expect(() => resolvePeriod(project.period, REFERENCE)).not.toThrow();
    }
  });

  it('describes every project with summary, problem and contribution', () => {
    for (const project of PROJECTS) {
      expect(project.summary.length).toBeGreaterThan(0);
      expect(project.problem.length).toBeGreaterThan(0);
      expect(project.contribution.length).toBeGreaterThan(0);
    }
  });

  it('records a pending stack when no technologies are known', () => {
    for (const project of PROJECTS) {
      if (project.technologies.length === 0) {
        expect(project.pending?.length ?? 0).toBeGreaterThan(0);
      }
    }
  });

  it('never lists a technology as primary and supporting at once', () => {
    for (const project of PROJECTS) {
      for (const technology of project.supportingTechnologies ?? []) {
        expect(project.technologies.includes(technology)).toBe(false);
      }
    }
  });

  it('is ordered most recent first', () => {
    const ends = PROJECTS.map((project) =>
      project.period.end === 'present' ? REFERENCE : project.period.end,
    );

    expect([...ends]).toEqual([...ends].sort().reverse());
  });

  it('keeps several featured projects', () => {
    expect(PROJECTS.filter((project) => project.featured).length).toBeGreaterThanOrEqual(4);
  });
});

describe('professional experience', () => {
  it('attaches every commercial project to exactly one role', () => {
    const referenced = WORK_EXPERIENCE.flatMap((job) => job.projectIds);

    expect(new Set(referenced).size).toBe(referenced.length);
    expect([...referenced].sort()).toEqual([...COMMERCIAL_PROJECTS.map((p) => p.id)].sort());
  });

  it('keeps non-commercial work out of the showcase but inside the catalog', () => {
    const academic = PROJECTS.filter((project) => project.context === 'academic');

    expect(academic.length).toBeGreaterThan(0);
    expect(COMMERCIAL_PROJECTS.length).toBe(PROJECTS.length - academic.length);
    expect(academic.every((project) => !project.featured)).toBe(true);
  });

  it('contains every project inside its role period', () => {
    for (const job of WORK_EXPERIENCE) {
      const jobInterval = resolvePeriod(job.period, REFERENCE);

      for (const projectId of job.projectIds) {
        const project = PROJECTS.find((item) => item.id === projectId);

        expect(project).toBeDefined();

        if (!project) {
          continue;
        }

        const projectInterval = resolvePeriod(project.period, REFERENCE);

        expect(projectInterval.start).toBeGreaterThanOrEqual(jobInterval.start);
        expect(projectInterval.end).toBeLessThanOrEqual(jobInterval.end);
      }
    }
  });

  it('reports professional time only, leaving non-commercial work out', () => {
    const technologies = buildTechnologyExperience({
      projects: PROJECTS,
      technologies: TECHNOLOGIES,
      referenceMonth: REFERENCE,
    });
    const summary = buildExperienceSummary(technologies, COMMERCIAL_PROJECTS, REFERENCE);
    const jobs = WORK_EXPERIENCE.map((job) => resolvePeriod(job.period, REFERENCE));

    expect(summary.totalCalendarMonths).toBe(calendarMonths(jobs));
    expect(summary.projectCount).toBe(COMMERCIAL_PROJECTS.length);
  });

  it('covers the same calendar months as the commercial catalog', () => {
    const jobs = WORK_EXPERIENCE.map((job) => resolvePeriod(job.period, REFERENCE));
    const projects = COMMERCIAL_PROJECTS.map((project) => resolvePeriod(project.period, REFERENCE));

    expect(calendarMonths(projects)).toBe(calendarMonths(jobs));
  });
});

describe('technology registry', () => {
  it('assigns every technology to an existing category', () => {
    const categories = new Set(TECHNOLOGY_CATEGORIES.map((category) => category.id));

    for (const definition of Object.values(TECHNOLOGIES)) {
      expect(categories.has(definition.category)).toBe(true);
    }
  });

  it('does not repeat category ordering', () => {
    const orders = TECHNOLOGY_CATEGORIES.map((category) => category.order);

    expect(new Set(orders).size).toBe(orders.length);
  });

  it('matches the declared knowledge list with the calculation', () => {
    const computed = buildTechnologyExperience({
      projects: PROJECTS,
      technologies: TECHNOLOGIES,
      referenceMonth: REFERENCE,
    })
      .filter((technology) => technology.evidence === 'declared')
      .map((technology) => technology.id);

    expect([...computed].sort()).toEqual([...DECLARED_TECHNOLOGIES].sort());
  });

  it('keeps the registry free of duplicate identifiers', () => {
    const ids = Object.keys(TECHNOLOGIES) as TechnologyId[];

    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('profile', () => {
  it('exposes a link on every available channel except location', () => {
    for (const channel of PROFILE.contact) {
      if (channel.status === 'available' && channel.id !== 'location') {
        expect(channel.href).not.toBeNull();
      }

      if (channel.status === 'pending') {
        expect(channel.href).toBeNull();
      }
    }
  });

  it('describes the profile with summary and value proposition', () => {
    expect(PROFILE.summary.length).toBeGreaterThan(0);
    expect(PROFILE.valueProposition.length).toBeGreaterThan(0);
    expect(PROFILE.focusAreas.length).toBeGreaterThanOrEqual(3);
  });

  it('uses valid periods for education', () => {
    for (const item of PROFILE.education) {
      expect(() => resolvePeriod(item.period, REFERENCE)).not.toThrow();
    }
  });
});
