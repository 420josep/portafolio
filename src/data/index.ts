import type { Company, Project, Technology, TechnologyCategory } from '@/types';

import { loadPortfolioData } from './repository';

const data = loadPortfolioData();

export const DATA_AS_OF = data.asOf;
export const TECHNOLOGY_CATEGORIES = data.technologyCategories;
export const TECHNOLOGIES = data.technologies;
export const JOBS = data.jobs;
export const PROJECTS = data.projects;
export const FEATURED_PROJECTS = data.featuredProjects;
export const COMMERCIAL_PROJECTS = data.commercialProjects;
export const COMPANIES = data.companies;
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
const companiesBySlug = new Map(data.companies.map((company) => [company.slug, company]));

/*
 * Keyed by job id rather than by company name, because `project.company` is a
 * display label: one project reads "Infodec · client Claro" and another "Own
 * project", with no role behind it at all. A label must never become an address.
 */
const companyPathsByJob = new Map(
  data.companies.flatMap((company) =>
    company.roles.map((role) => [role.job.id, `/work/${company.slug}`] as const),
  ),
);

export function getCompanyBySlug(slug: string): Company | undefined {
  return companiesBySlug.get(slug);
}

/** Route of the company a role belongs to, or `undefined` when it has no page. */
export function getCompanyPath(jobId: string | undefined): string | undefined {
  return jobId === undefined ? undefined : companyPathsByJob.get(jobId);
}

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
