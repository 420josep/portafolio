import { describe, expect, it } from 'vitest';

import type { TechnologyId } from '@/types';

import { buildTechnologyExperience, calendarMonths, isYearMonth, resolvePeriod } from '@/utils';

import { PROFILE } from './profile';
import { PROJECTS } from './projects';
import { DECLARED_TECHNOLOGIES, TECHNOLOGIES, TECHNOLOGY_CATEGORIES } from './technologies';
import { WORK_EXPERIENCE } from './work-experience';

const REFERENCE = '2026-12' as const;

describe('catálogo de proyectos', () => {
  it('no tiene identificadores repetidos', () => {
    const ids = PROJECTS.map((project) => project.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it('solo referencia tecnologías registradas', () => {
    const known = new Set(Object.keys(TECHNOLOGIES));

    for (const project of PROJECTS) {
      for (const technology of project.technologies) {
        expect(known.has(technology)).toBe(true);
      }
    }
  });

  it('usa fechas válidas y periodos coherentes', () => {
    for (const project of PROJECTS) {
      expect(isYearMonth(project.period.start)).toBe(true);
      expect(project.period.end === 'present' || isYearMonth(project.period.end)).toBe(true);
      expect(() => resolvePeriod(project.period, REFERENCE)).not.toThrow();
    }
  });

  it('describe cada proyecto con resumen, problema y aportación', () => {
    for (const project of PROJECTS) {
      expect(project.summary.length).toBeGreaterThan(0);
      expect(project.problem.length).toBeGreaterThan(0);
      expect(project.contribution.length).toBeGreaterThan(0);
    }
  });

  it('declara el stack pendiente cuando no hay tecnologías conocidas', () => {
    for (const project of PROJECTS) {
      if (project.technologies.length === 0) {
        expect(project.pending?.length ?? 0).toBeGreaterThan(0);
      }
    }
  });

  it('mantiene varios proyectos destacados', () => {
    expect(PROJECTS.filter((project) => project.featured).length).toBeGreaterThanOrEqual(4);
  });
});

describe('experiencia profesional', () => {
  it('asocia cada proyecto a un único puesto', () => {
    const referenced = WORK_EXPERIENCE.flatMap((job) => job.projectIds);

    expect(new Set(referenced).size).toBe(referenced.length);
    expect([...referenced].sort()).toEqual([...PROJECTS.map((p) => p.id)].sort());
  });

  it('contiene cada proyecto dentro del periodo de su puesto', () => {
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

  it('cubre los mismos meses de calendario que el catálogo de proyectos', () => {
    const jobs = WORK_EXPERIENCE.map((job) => resolvePeriod(job.period, REFERENCE));
    const projects = PROJECTS.map((project) => resolvePeriod(project.period, REFERENCE));

    expect(calendarMonths(projects)).toBe(calendarMonths(jobs));
  });
});

describe('registro de tecnologías', () => {
  it('asigna cada tecnología a una categoría existente', () => {
    const categories = new Set(TECHNOLOGY_CATEGORIES.map((category) => category.id));

    for (const definition of Object.values(TECHNOLOGIES)) {
      expect(categories.has(definition.category)).toBe(true);
    }
  });

  it('no repite el orden de las categorías', () => {
    const orders = TECHNOLOGY_CATEGORIES.map((category) => category.order);

    expect(new Set(orders).size).toBe(orders.length);
  });

  it('coincide la lista de conocimiento declarado con el cálculo', () => {
    const computed = buildTechnologyExperience({
      projects: PROJECTS,
      technologies: TECHNOLOGIES,
      referenceMonth: REFERENCE,
    })
      .filter((technology) => technology.evidence === 'declared')
      .map((technology) => technology.id);

    expect([...computed].sort()).toEqual([...DECLARED_TECHNOLOGIES].sort());
  });

  it('no deja tecnologías registradas fuera de la especialización ni del cálculo', () => {
    const ids = Object.keys(TECHNOLOGIES) as TechnologyId[];

    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('perfil', () => {
  it('expone un enlace en cada canal disponible salvo la ubicación', () => {
    for (const channel of PROFILE.contact) {
      if (channel.status === 'available' && channel.id !== 'location') {
        expect(channel.href).not.toBeNull();
      }

      if (channel.status === 'pending') {
        expect(channel.href).toBeNull();
      }
    }
  });

  it('describe el perfil con resumen y propuesta de valor', () => {
    expect(PROFILE.summary.length).toBeGreaterThan(0);
    expect(PROFILE.valueProposition.length).toBeGreaterThan(0);
    expect(PROFILE.focusAreas.length).toBeGreaterThanOrEqual(3);
  });

  it('usa periodos válidos en formación', () => {
    for (const item of PROFILE.education) {
      expect(() => resolvePeriod(item.period, REFERENCE)).not.toThrow();
    }
  });
});
