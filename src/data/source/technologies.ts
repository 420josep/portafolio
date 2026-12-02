import type { TechnologyRecord } from '@/types';

import type { TechnologyCategoryId } from './technology-categories';

interface AuthoredTechnology extends TechnologyRecord {
  readonly categoryId: TechnologyCategoryId;
}

/**
 * Single technology registry: an array rather than a keyed object, which is the
 * shape a service payload has. `TechnologyId` is derived from it, so a project
 * referencing an unregistered technology still fails to compile without any
 * identifier list being maintained by hand.
 */
export const TECHNOLOGIES = [
  { id: 'typescript', name: 'TypeScript', categoryId: 'languages' },
  { id: 'javascript', name: 'JavaScript (ES6+)', categoryId: 'languages' },
  { id: 'go', name: 'Go', categoryId: 'languages' },
  {
    id: 'java',
    name: 'Java (native Android)',
    categoryId: 'languages',
    note: 'The Android work was written in it, before any cross-platform tooling.',
  },

  {
    id: 'react',
    name: 'React (React/Next.js)',
    categoryId: 'frameworks',
    note: 'Counted together: Next.js is React. React Native is reported separately.',
  },
  { id: 'react-native', name: 'React Native', categoryId: 'frameworks' },
  { id: 'expo', name: 'Expo', categoryId: 'frameworks' },
  {
    id: 'eas',
    name: 'EAS',
    categoryId: 'tools',
    note: 'Expo Application Services: builds and store releases of the mobile apps.',
  },
  { id: 'angular', name: 'Angular', categoryId: 'frameworks' },
  { id: 'express', name: 'Express.js', categoryId: 'frameworks' },
  { id: 'laravel', name: 'Laravel', categoryId: 'frameworks' },
  { id: 'apollo-server', name: 'Apollo Server', categoryId: 'frameworks' },
  { id: 'apollo-client', name: 'Apollo Client', categoryId: 'frameworks' },
  { id: 'zod', name: 'Zod', categoryId: 'frameworks', note: 'Schema validation on API fields.' },

  { id: 'html5', name: 'HTML5', categoryId: 'frontend' },
  { id: 'css3', name: 'CSS3', categoryId: 'frontend' },
  { id: 'tailwindcss', name: 'Tailwind CSS', categoryId: 'frontend' },

  { id: 'nodejs', name: 'Node.js', categoryId: 'backend' },
  { id: 'graphql', name: 'GraphQL', categoryId: 'backend' },
  { id: 'microservices', name: 'Microservices', categoryId: 'backend' },
  {
    id: 'oauth',
    name: 'OAuth',
    categoryId: 'backend',
    note: 'Authentication for external logistics services.',
  },

  { id: 'mongodb', name: 'MongoDB', categoryId: 'databases' },
  { id: 'mysql', name: 'MySQL', categoryId: 'databases' },
  { id: 'postgresql', name: 'PostgreSQL', categoryId: 'databases' },
  { id: 'redis', name: 'Redis', categoryId: 'databases' },
  { id: 'rabbitmq', name: 'RabbitMQ', categoryId: 'databases' },

  { id: 'gcp', name: 'Google Cloud Platform', categoryId: 'devops' },
  { id: 'aws', name: 'AWS', categoryId: 'devops' },
  { id: 'docker', name: 'Docker', categoryId: 'devops' },
  { id: 'docker-compose', name: 'Docker Compose', categoryId: 'devops' },
  { id: 'heroku', name: 'Heroku', categoryId: 'devops', note: 'Free tiers, on independent work.' },

  { id: 'vite', name: 'Vite', categoryId: 'tools' },

  { id: 'design-systems', name: 'Design Systems', categoryId: 'practices' },
  {
    id: 'ai-assisted-development',
    name: 'AI-assisted development (Claude)',
    categoryId: 'practices',
    note: 'How I have worked since mid-2026, keeping the technical direction myself.',
  },
] as const satisfies readonly AuthoredTechnology[];

export type TechnologyId = (typeof TECHNOLOGIES)[number]['id'];

/**
 * Primary specialisation as stated in the CV. It is a claim from the document,
 * not a calculation: it is shown next to the measured figures, never instead of
 * them, which is why it stays an explicit list.
 */
export const PRIMARY_SPECIALIZATION = [
  'react',
  'react-native',
  'typescript',
  'javascript',
  'expo',
  'design-systems',
] as const satisfies readonly TechnologyId[];
