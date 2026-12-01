import type {
  TechnologyCategory,
  TechnologyCategoryId,
  TechnologyDefinition,
  TechnologyId,
} from '@/types';

export const TECHNOLOGY_CATEGORIES: readonly TechnologyCategory[] = [
  {
    id: 'languages',
    label: 'Lenguajes de programación',
    description: 'Lenguajes con los que escribo la lógica de aplicación y los servicios.',
    order: 1,
  },
  {
    id: 'frameworks',
    label: 'Frameworks y librerías',
    description: 'Herramientas sobre las que construyo interfaces, apps móviles y APIs.',
    order: 2,
  },
  {
    id: 'frontend',
    label: 'Frontend y arquitectura de interfaz',
    description: 'Fundamentos de la capa visual y decisiones de estructura en el cliente.',
    order: 3,
  },
  {
    id: 'backend',
    label: 'Backend y servicios',
    description: 'Diseño e integración de APIs, servicios y comunicación entre sistemas.',
    order: 4,
  },
  {
    id: 'databases',
    label: 'Bases de datos y mensajería',
    description: 'Persistencia, caché y transporte asíncrono de mensajes.',
    order: 5,
  },
  {
    id: 'devops',
    label: 'DevOps e infraestructura',
    description: 'Contenedores, despliegues y operación en la nube.',
    order: 6,
  },
  {
    id: 'tools',
    label: 'Herramientas y plataformas',
    description: 'Entorno de trabajo diario y plataformas de distribución.',
    order: 7,
  },
  {
    id: 'practices',
    label: 'Prácticas y otros conocimientos',
    description: 'Metodologías y enfoques de trabajo aplicados en los proyectos.',
    order: 8,
  },
] as const;

/**
 * Registro único de tecnologías. El tipo `Record<TechnologyId, …>` obliga a que
 * cada identificador declarado en los tipos exista aquí y viceversa.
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
  microfrontends: { name: 'Arquitectura microfrontend', category: 'frontend' },
  'frontend-architecture': { name: 'Arquitectura frontend', category: 'frontend' },

  nodejs: { name: 'Node.js', category: 'backend' },
  'rest-apis': { name: 'APIs REST', category: 'backend' },
  graphql: { name: 'GraphQL', category: 'backend' },
  microservices: { name: 'Microservicios', category: 'backend' },
  oauth: {
    name: 'OAuth',
    category: 'backend',
    note: 'Autenticación de servicios logísticos externos.',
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
    note: 'Desarrollo asistido por IA manteniendo la dirección técnica.',
  },
  npm: { name: 'npm', category: 'tools', note: 'Publicación de paquetes internos.' },
  'google-play': { name: 'Google Play', category: 'tools', note: 'Publicación de aplicaciones.' },

  scrum: { name: 'Scrum', category: 'practices' },
  'design-systems': { name: 'Design Systems', category: 'practices' },
  'ai-assisted-development': { name: 'Desarrollo asistido por IA', category: 'practices' },
  'cross-platform-mobile': { name: 'Móvil multiplataforma', category: 'practices' },
  'api-integration': { name: 'Integración de APIs', category: 'practices' },
};

/**
 * Tecnologías listadas en el CV que no tienen proyectos con fechas asociadas.
 * Se muestran como conocimiento declarado, nunca como experiencia calculada.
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
 * Especialización principal según el CV. Es una declaración del documento, no
 * un cálculo: se muestra junto a las cifras medidas, nunca en su lugar.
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
    throw new Error(`Categoría de tecnología desconocida: ${id}`);
  }

  return category;
}

export function getTechnologyName(id: TechnologyId): string {
  return TECHNOLOGIES[id].name;
}
