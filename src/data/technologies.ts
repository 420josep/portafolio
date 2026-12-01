import type {
  TechnologyCategory,
  TechnologyCategoryId,
  TechnologyDefinition,
  TechnologyId,
} from '@/types';

export const TECHNOLOGY_CATEGORIES: readonly TechnologyCategory[] = [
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
    description: 'API design and integration, services and communication between systems.',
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
    description: 'Day-to-day working environment and distribution platforms.',
    order: 7,
  },
  {
    id: 'practices',
    label: 'Practices and other skills',
    description: 'Methodologies and working approaches applied across the projects.',
    order: 8,
  },
] as const;

/**
 * Single technology registry. The `Record<TechnologyId, …>` type forces every
 * identifier declared in the types to exist here, and the other way round.
 */
export const TECHNOLOGIES: Record<TechnologyId, TechnologyDefinition> = {
  typescript: { name: 'TypeScript', category: 'languages' },
  javascript: { name: 'JavaScript (ES6+)', category: 'languages' },
  php: { name: 'PHP', category: 'languages' },
  go: { name: 'Go', category: 'languages' },

  react: { name: 'React', category: 'frameworks' },
  'react-native': { name: 'React Native', category: 'frameworks' },
  expo: { name: 'Expo', category: 'frameworks' },
  nextjs: { name: 'Next.js', category: 'frameworks' },
  angular: { name: 'Angular', category: 'frameworks' },
  express: { name: 'Express.js', category: 'frameworks' },
  laravel: { name: 'Laravel', category: 'frameworks' },
  'apollo-server': { name: 'Apollo Server', category: 'frameworks' },
  'apollo-client': { name: 'Apollo Client', category: 'frameworks' },

  html5: { name: 'HTML5', category: 'frontend' },
  css3: { name: 'CSS3', category: 'frontend' },
  microfrontends: { name: 'Microfrontend architecture', category: 'frontend' },
  'frontend-architecture': { name: 'Frontend architecture', category: 'frontend' },

  nodejs: { name: 'Node.js', category: 'backend' },
  'rest-apis': { name: 'REST APIs', category: 'backend' },
  graphql: { name: 'GraphQL', category: 'backend' },
  microservices: { name: 'Microservices', category: 'backend' },
  oauth: {
    name: 'OAuth',
    category: 'backend',
    note: 'Authentication for external logistics services.',
  },

  mongodb: { name: 'MongoDB', category: 'databases' },
  mysql: { name: 'MySQL', category: 'databases' },
  postgresql: { name: 'PostgreSQL', category: 'databases' },
  redis: { name: 'Redis', category: 'databases' },
  rabbitmq: { name: 'RabbitMQ', category: 'databases' },

  gcp: { name: 'Google Cloud Platform', category: 'devops' },
  aws: { name: 'AWS', category: 'devops' },
  docker: { name: 'Docker', category: 'devops' },
  'docker-compose': { name: 'Docker Compose', category: 'devops' },
  cicd: { name: 'CI/CD', category: 'devops' },

  git: { name: 'Git', category: 'tools' },
  'claude-code': {
    name: 'Claude Code',
    category: 'tools',
    note: 'AI-assisted development while keeping technical direction.',
  },
  npm: { name: 'npm', category: 'tools', note: 'Publishing internal packages.' },
  'google-play': { name: 'Google Play', category: 'tools', note: 'Application releases.' },
  signnow: {
    name: 'SignNow',
    category: 'tools',
    note: 'Electronic signature integrated into document workflows.',
  },

  scrum: { name: 'Scrum', category: 'practices' },
  'design-systems': { name: 'Design Systems', category: 'practices' },
  'ai-assisted-development': { name: 'AI-assisted development', category: 'practices' },
  'cross-platform-mobile': { name: 'Cross-platform mobile', category: 'practices' },
  'api-integration': { name: 'API integration', category: 'practices' },
};

/**
 * Technologies listed in the CV with no dated projects attached. They are shown
 * as declared knowledge, never as calculated experience.
 */
export const DECLARED_TECHNOLOGIES: readonly TechnologyId[] = [
  'nextjs',
  'expo',
  'graphql',
  'apollo-server',
  'apollo-client',
  'postgresql',
  'html5',
  'css3',
  'cicd',
  'git',
  'scrum',
];

/**
 * Primary specialisation as stated in the CV. It is a claim from the document,
 * not a calculation: it is shown next to the measured figures, never instead of
 * them.
 */
export const PRIMARY_SPECIALIZATION: readonly TechnologyId[] = [
  'react',
  'react-native',
  'typescript',
  'javascript',
  'expo',
  'frontend-architecture',
  'cross-platform-mobile',
  'design-systems',
];

export function getTechnologyCategory(id: TechnologyCategoryId): TechnologyCategory {
  const category = TECHNOLOGY_CATEGORIES.find((item) => item.id === id);

  if (!category) {
    throw new Error(`Unknown technology category: ${id}`);
  }

  return category;
}

export function getTechnologyName(id: TechnologyId): string {
  return TECHNOLOGIES[id].name;
}
