import type { WorkExperience } from '@/types';

/**
 * Professional experience exactly as my CV states it. These dates are literal,
 * which is why every period is flagged `exact`.
 */
export const WORK_EXPERIENCE: readonly WorkExperience[] = [
  {
    id: 'dropi',
    company: 'Dropi',
    role: 'Fullstack & Mobile Developer',
    period: { start: '2024-01', end: '2026-10', precision: 'exact' },
    highlights: [
      'Led the evolution of Ecom Scanner across its second and third versions using React Native and TypeScript.',
      "Developed the first version of Dropi App by adapting and customising the existing Estrellas.app mobile application to meet Dropi's business requirements.",
      'Developed barcode scanning, warehouse operations, returns management and shipping label workflows integrated with multiple logistics providers.',
      'Designed and implemented Ecom-web, a React-based microfrontend for warehouse operations using laptops and barcode scanners.',
      'Created and published @dropi/react-native-design-system, a reusable component library adopted by the mobile team across the company applications.',
      "Implemented frontend and backend enhancements using Angular and Laravel for Dropi's web platform, particularly within logistics modules handling replacement shipping labels.",
      'Integrated TCC, Coordinadora and Interrapidísimo logistics services into the returns management workflow through REST APIs, implementing OAuth-based authentication.',
      'Developed logistics microservices with AI-assisted implementation using Claude Code, integrating Go, RabbitMQ and an existing Laravel ecosystem.',
      'Built Dropi-stack, a Docker Compose environment orchestrating more than ten internal services, including databases, Redis, RabbitMQ, consumers and retry workers.',
      'Migrated the Estrellas MVP from AWS to Google Cloud Platform, reimplementing its infrastructure configuration and application deployments.',
    ],
    projectIds: [
      'ecom-scanner',
      'dropi-app',
      'dropi-design-system',
      'ecom-web',
      'dropi-stack',
      'logistics-microservices',
      'returns-carriers-integration',
      'dropi-web-logistics',
      'estrellas-cloud-migration',
    ],
  },
  {
    id: 'dreamcode-soft',
    company: 'Dreamcode Soft',
    role: 'Mobile & Fullstack Developer',
    period: { start: '2023-10', end: '2023-12', precision: 'exact' },
    highlights: [
      'Designed and developed the initial Estrellas.app mobile application using React Native and TypeScript.',
      'Independently developed its backend using Node.js, Express and MongoDB, including database modelling, APIs and integrations.',
      "Integrated the application with Dropi's logistics services to support existing order fulfilment workflows.",
      'Configured backend infrastructure and deployments on AWS; the stack moved to Google Cloud Platform later, once I joined Dropi directly.',
      'Built the web counterpart of the product with React on top of the same backend.',
      'Delivered the initial product version, subsequently published on Google Play.',
    ],
    projectIds: ['estrellas-app', 'estrellas-web'],
  },
  {
    id: 'casapp',
    company: 'Casapp',
    role: 'Fullstack Developer',
    period: { start: '2021-11', end: '2023-07', precision: 'exact' },
    highlights: [
      'Developed the CrediRebaja mobile application from scratch using React Native, implementing the functionality available in its published version.',
      'Developed web applications for VAF Legal and AYH Grupo, covering frontend, backend, database modelling, architecture and deployments.',
      'Built and maintained modules for existing Angular and React applications.',
      'Developed features for social networking and credit card management mobile applications.',
    ],
    projectIds: [
      'credirebaja-app',
      'vaf-legal',
      'ayh-grupo',
      'casapp-modules',
      'casapp-mobile-features',
    ],
  },
  {
    id: 'infodec',
    company: 'Infodec',
    role: 'Frontend Consultant',
    period: { start: '2021-08', end: '2021-10', precision: 'exact' },
    highlights: [
      "Developed frontend functionality for the T-Resuelve module within Claro's Angular application.",
    ],
    projectIds: ['tresuelve'],
  },
  {
    id: 'freelance',
    company: 'Freelance',
    role: 'Fullstack Developer',
    period: { start: '2020-02', end: '2020-12', precision: 'exact' },
    highlights: [
      'Developed an e-commerce coupon platform using Angular, PHP and MySQL, including its React Native mobile application.',
    ],
    projectIds: ['tuvale'],
  },
  {
    id: 'victorum-group',
    company: 'Victorum Group',
    role: 'Fullstack Developer',
    period: { start: '2019-01', end: '2019-11', precision: 'exact' },
    highlights: [
      'Developed web interfaces, landing pages and application features using React, Angular, JavaScript and PHP.',
      'Supported database management, mobile application maintenance and monolithic server operations.',
    ],
    projectIds: ['victorum-web', 'custos-app'],
  },
  {
    id: 'global-circuit',
    company: 'Global Circuit',
    role: 'Support Engineer & Data Analyst',
    period: { start: '2016-09', end: '2018-03', precision: 'exact' },
    highlights: [
      'Developed web and Android application features and generated operational reports using MySQL.',
    ],
    projectIds: ['global-circuit-ops'],
  },
  {
    id: 'lead-is-consulting',
    company: 'Lead IS Consulting',
    role: 'Support Engineer',
    period: { start: '2015-08', end: '2015-12', precision: 'exact' },
    highlights: [
      'Supported development and maintenance of an Angular-based retail web application.',
    ],
    projectIds: ['lead-is-retail'],
  },
];
