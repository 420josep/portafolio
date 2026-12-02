import type { TechnologyCategoryRecord } from '@/types';

export const TECHNOLOGY_CATEGORIES = [
  {
    id: 'languages',
    label: 'Programming languages',
    description: 'Languages I write application logic and services in.',
    order: 1,
  },
  {
    id: 'frameworks',
    label: 'Frameworks and libraries',
    description: 'Tools I build interfaces, mobile apps and APIs on top of.',
    order: 2,
  },
  {
    id: 'frontend',
    label: 'Frontend and interface architecture',
    description: 'Foundations of the view layer and client-side structure decisions.',
    order: 3,
  },
  {
    id: 'backend',
    label: 'Backend and services',
    description: 'Runtimes and service architecture behind the interfaces.',
    order: 4,
  },
  {
    id: 'databases',
    label: 'Databases and messaging',
    description: 'Persistence, caching and asynchronous message transport.',
    order: 5,
  },
  {
    id: 'devops',
    label: 'DevOps and infrastructure',
    description: 'Containers, deployments and cloud operations.',
    order: 6,
  },
  {
    id: 'tools',
    label: 'Tools and platforms',
    description: 'Build and release tooling for the applications.',
    order: 7,
  },
  {
    id: 'practices',
    label: 'Practices and other skills',
    description: 'Working approaches applied across the projects.',
    order: 8,
  },
] as const satisfies readonly TechnologyCategoryRecord[];

/**
 * Derived from the data above, so adding a category needs no second edit. It is
 * what keeps `CATEGORY_ICONS` exhaustive at compile time.
 */
export type TechnologyCategoryId = (typeof TECHNOLOGY_CATEGORIES)[number]['id'];
