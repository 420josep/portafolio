import type { Project, Technology, TechnologyCategory } from '@/types';

import { loadPortfolioData } from './repository';

const data = loadPortfolioData();

export const DATA_AS_OF = data.asOf;
export const TECHNOLOGY_CATEGORIES = data.technologyCategories;
export const TECHNOLOGIES = data.technologies;
export const JOBS = data.jobs;
export const PROJECTS = data.projects;
export const FEATURED_PROJECTS = data.featuredProjects;
export const COMMERCIAL_PROJECTS = data.commercialProjects;
export const PROFILE = data.profile;

export { PRIMARY_SPECIALIZATION } from './source/technologies';
export { loadPortfolioData, resolvePortfolioData, PORTFOLIO_PAYLOAD } from './repository';
export type { PortfolioData, PortfolioPayload } from './repository';
export { validatePortfolioPayload } from './validate';
export type { ValidationIssue } from './validate';

const projectsById = new Map(data.projects.map((project) => [project.id, project]));
const technologiesById = new Map(
  data.technologies.map((technology) => [technology.id, technology]),
);
const categoriesById = new Map(
  data.technologyCategories.map((category) => [category.id, category]),
);

export function getProjectById(id: string): Project | undefined {
  return projectsById.get(id);
}

export function getTechnology(id: string): Technology | undefined {
  return technologiesById.get(id);
}

export function getTechnologyName(id: string): string {
  return technologiesById.get(id)?.name ?? id;
}

export function getTechnologyCategory(id: string): TechnologyCategory {
  const category = categoriesById.get(id);

  if (!category) {
    throw new Error(`Unknown technology category: ${id}`);
  }

  return category;
}
