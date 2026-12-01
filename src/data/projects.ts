import type { Project } from '@/types';

/**
 * Project catalog extracted from my CV.
 *
 * Dating rule: the CV dates roles, not individual projects. Each project
 * therefore inherits its employer's period and is flagged `approximate`. The
 * experience engine merges intervals per technology, so several concurrent
 * projects at the same company never add duplicated calendar months.
 *
 * Nothing absent from the CV is filled in here: when the document does not name
 * a project's stack, `technologies` stays empty and the gap is recorded in
 * `pending`.
 */

const DROPI_PERIOD = {
  start: '2024-01',
  end: '2026-10',
  precision: 'approximate',
  note: 'Derived from my role at Dropi; the CV does not date individual projects.',
} as const;

const DREAMCODE_PERIOD = {
  start: '2023-10',
  end: '2023-12',
  precision: 'approximate',
  note: 'Derived from my role at Dreamcode Soft.',
} as const;

const CASAPP_PERIOD = {
  start: '2021-11',
  end: '2023-07',
  precision: 'approximate',
  note: 'Derived from my role at Casapp.',
} as const;

const INFODEC_PERIOD = {
  start: '2021-08',
  end: '2021-10',
  precision: 'approximate',
  note: 'Derived from my consulting engagement at Infodec.',
} as const;

const FREELANCE_PERIOD = {
  start: '2020-02',
  end: '2020-12',
  precision: 'approximate',
  note: 'Derived from my freelance period.',
} as const;

const VICTORUM_PERIOD = {
  start: '2019-01',
  end: '2019-11',
  precision: 'approximate',
  note: 'Derived from my role at Victorum Group.',
} as const;

const GLOBAL_CIRCUIT_PERIOD = {
  start: '2016-09',
  end: '2018-03',
  precision: 'approximate',
  note: 'Derived from my role at Global Circuit.',
} as const;

const LEAD_IS_PERIOD = {
  start: '2015-08',
  end: '2015-12',
  precision: 'approximate',
  note: 'Derived from my role at Lead IS Consulting.',
} as const;

export const PROJECTS: readonly Project[] = [
  {
    id: 'ecom-scanner',
    name: 'Ecom Scanner',
    company: 'Dropi',
    kind: 'mobile',
    period: DROPI_PERIOD,
    summary:
      'Warehouse operations app: barcode scanning, returns management and shipping label workflows integrated with multiple logistics providers.',
    problem:
      'Warehouse operations relied on manual steps and on coordination with several carriers, which slowed down fulfilment and returns.',
    contribution: [
      'Led the evolution of the product across its second and third versions.',
      'Built the barcode scanning, warehouse operation, returns management and shipping label workflows.',
      'Integrated those workflows with multiple logistics providers.',
    ],
    technologies: [
      'react-native',
      'typescript',
      'cross-platform-mobile',
      'rest-apis',
      'api-integration',
      'google-play',
    ],
    metrics: [{ label: 'Google Play', value: '5K+ downloads' }],
    links: [],
    featured: true,
    visual: { tone: 'petrol', monogram: 'ES', caption: 'Warehouse operations' },
    pending: ['Google Play listing link.'],
  },
  {
    id: 'dropi-app',
    name: 'Dropi App',
    company: 'Dropi',
    kind: 'mobile',
    period: DROPI_PERIOD,
    summary:
      "Dropi's commercial mobile app, built by adapting and customising the existing Estrellas.app application to the company's business requirements.",
    problem:
      'Dropi needed its own app in production without rebuilding a mobile codebase that already existed and worked.',
    contribution: [
      'Developed the first version by adapting and customising the existing Estrellas.app mobile application.',
      "Aligned its architecture and flows with Dropi's business model.",
    ],
    technologies: [
      'react-native',
      'typescript',
      'cross-platform-mobile',
      'rest-apis',
      'google-play',
    ],
    metrics: [{ label: 'Google Play', value: '100K+ downloads' }],
    links: [],
    featured: true,
    visual: { tone: 'clay', monogram: 'DA', caption: 'Commercial product' },
    pending: ['Google Play and App Store listing links.'],
  },
  {
    id: 'dropi-design-system',
    name: '@dropi/react-native-design-system',
    company: 'Dropi',
    kind: 'library',
    period: DROPI_PERIOD,
    summary:
      'Reusable React Native component library with shared design tokens, typography and UI components, published as an npm package.',
    problem:
      'Every mobile app solved its interface separately, duplicating work and producing visual inconsistencies across products.',
    contribution: [
      'Created and published the library as an npm package.',
      'Defined the design tokens, typography and base components.',
      'The library was adopted by the mobile team across the company applications.',
    ],
    technologies: ['react-native', 'typescript', 'design-systems', 'npm'],
    metrics: [{ label: 'Adoption', value: 'Company mobile team' }],
    links: [
      {
        label: 'npm package',
        href: 'https://www.npmjs.com/package/@dropi/react-native-design-system',
        kind: 'package',
      },
    ],
    featured: true,
    visual: { tone: 'olive', monogram: 'DS', caption: 'Component library' },
  },
  {
    id: 'ecom-web',
    name: 'Ecom-web',
    company: 'Dropi',
    kind: 'web',
    period: DROPI_PERIOD,
    summary:
      'React-based microfrontend for warehouse operations run from laptops with barcode scanners.',
    problem:
      'Part of the warehouse operation happens on desktop machines, where a mobile app is the wrong surface.',
    contribution: [
      'Designed and implemented the microfrontend and its integration with the existing platform.',
      'Adapted the warehouse workflows to barcode-scanner use.',
    ],
    technologies: ['react', 'microfrontends', 'frontend-architecture', 'rest-apis'],
    metrics: [],
    links: [],
    featured: true,
    visual: { tone: 'ink', monogram: 'EW', caption: 'Warehouse microfrontend' },
  },
  {
    id: 'dropi-stack',
    name: 'Dropi-stack',
    company: 'Dropi',
    kind: 'infrastructure',
    period: DROPI_PERIOD,
    summary:
      'Docker Compose environment orchestrating more than ten internal services: databases, Redis, RabbitMQ, consumers and retry workers.',
    problem:
      'Bringing up the full ecosystem locally was slow and error-prone, which held back development and debugging across services.',
    contribution: [
      'Built the orchestration for more than ten internal services.',
      'Included databases, Redis, RabbitMQ, consumers and retry workers.',
    ],
    technologies: ['docker', 'docker-compose', 'redis', 'rabbitmq', 'microservices'],
    metrics: [{ label: 'Services orchestrated', value: '10+' }],
    links: [],
    featured: true,
    visual: { tone: 'petrol', monogram: 'DK', caption: 'Development environment' },
  },
  {
    id: 'logistics-microservices',
    name: 'Logistics microservices',
    company: 'Dropi',
    kind: 'infrastructure',
    period: DROPI_PERIOD,
    summary:
      'Logistics microservices built with AI-assisted implementation, integrated with RabbitMQ and the existing Laravel ecosystem.',
    problem:
      'Logistics processes needed decoupled services that could coexist with the Laravel monolith already in production.',
    contribution: [
      'Implemented the services in Go with AI-assisted development using Claude Code, keeping technical direction and implementation responsibility.',
      'Integrated messaging through RabbitMQ and communication with the Laravel ecosystem.',
    ],
    technologies: [
      'go',
      'rabbitmq',
      'laravel',
      'microservices',
      'claude-code',
      'ai-assisted-development',
    ],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'olive', monogram: 'ML', caption: 'Decoupled services' },
  },
  {
    id: 'returns-carriers-integration',
    name: 'Carrier integration for returns',
    company: 'Dropi',
    kind: 'integration',
    period: DROPI_PERIOD,
    summary:
      'Integration of TCC, Coordinadora and Interrapidísimo into the returns management workflow through REST APIs with OAuth-based authentication.',
    problem:
      'Each carrier exposes its own integration contract, which made a unified returns process hard to build.',
    contribution: [
      'Integrated the logistics services of TCC, Coordinadora and Interrapidísimo.',
      'Implemented OAuth-based authentication for consuming their APIs.',
    ],
    technologies: ['rest-apis', 'oauth', 'api-integration'],
    metrics: [{ label: 'Carriers integrated', value: '3' }],
    links: [],
    featured: false,
    visual: { tone: 'clay', monogram: 'IT', caption: 'Logistics integration' },
  },
  {
    id: 'dropi-web-logistics',
    name: 'Dropi web platform — logistics modules',
    company: 'Dropi',
    kind: 'web',
    period: DROPI_PERIOD,
    summary:
      "Frontend and backend enhancements across Dropi's web platform, focused on the logistics modules handling replacement shipping labels.",
    problem:
      'Issuing replacement labels required manual intervention inside the platform logistics modules.',
    contribution: [
      'Implemented frontend enhancements with Angular and backend work with Laravel.',
      'Worked specifically on the logistics modules for replacement shipping labels.',
    ],
    technologies: ['angular', 'laravel', 'php', 'rest-apis'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'ink', monogram: 'PW', caption: 'Web platform' },
  },
  {
    id: 'aws-to-gcp-migration',
    name: 'AWS to Google Cloud Platform migration',
    company: 'Dropi',
    kind: 'infrastructure',
    period: DROPI_PERIOD,
    summary:
      'Participation in the infrastructure migration from AWS to Google Cloud Platform, implementing configurations and application deployments.',
    problem:
      'The company moved cloud providers while keeping its services running.',
    contribution: [
      'Implemented infrastructure configurations on the new provider.',
      'Ran application deployments during the migration.',
    ],
    technologies: ['aws', 'gcp'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'petrol', monogram: 'MG', caption: 'Cloud migration' },
  },
  {
    id: 'estrellas-app',
    name: 'Estrellas.app',
    company: 'Dreamcode Soft',
    kind: 'mobile',
    period: DREAMCODE_PERIOD,
    summary:
      "Mobile app and its own backend built end to end, integrated with Dropi's logistics services and published on Google Play.",
    problem:
      'The product needed a complete first version — app, API and deployment — able to build on existing fulfilment workflows.',
    contribution: [
      'Designed and developed the initial mobile application with React Native and TypeScript.',
      'Independently developed the backend with Node.js, Express and MongoDB, including database modelling, APIs and integrations.',
      "Integrated the application with Dropi's logistics services.",
      'Configured backend infrastructure and deployments on Google Cloud Platform.',
    ],
    technologies: [
      'react-native',
      'typescript',
      'nodejs',
      'express',
      'mongodb',
      'gcp',
      'rest-apis',
      'api-integration',
      'cross-platform-mobile',
      'google-play',
    ],
    metrics: [{ label: 'Google Play', value: '10K+ downloads' }],
    links: [],
    featured: true,
    visual: { tone: 'olive', monogram: 'EA', caption: 'End-to-end product' },
    pending: ['Google Play listing link.'],
  },
  {
    id: 'credirebaja-app',
    name: 'CrediRebaja',
    company: 'Casapp',
    kind: 'mobile',
    period: CASAPP_PERIOD,
    summary:
      'Mobile application developed from scratch with React Native, implementing the functionality available in its published version.',
    problem: 'The client required its own mobile application, starting from nothing.',
    contribution: [
      'Developed the application from scratch with React Native.',
      'Implemented the functionality available in its published version.',
    ],
    technologies: ['react-native', 'cross-platform-mobile'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'clay', monogram: 'CR', caption: 'Consumer finance app' },
  },
  {
    id: 'vaf-legal',
    name: 'VAF Legal',
    company: 'Casapp',
    kind: 'web',
    period: CASAPP_PERIOD,
    summary:
      'Web application developed end to end: frontend, backend, database modelling, architecture and deployments.',
    problem: 'The client needed its own web application and the infrastructure behind it.',
    contribution: [
      'Covered frontend, backend, database modelling, architecture and deployments.',
    ],
    technologies: [],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'ink', monogram: 'VL', caption: 'Web application' },
    pending: ["Specific stack: the CV does not detail this project's technologies."],
  },
  {
    id: 'ayh-grupo',
    name: 'AYH Grupo',
    company: 'Casapp',
    kind: 'web',
    period: CASAPP_PERIOD,
    summary:
      'Web application developed end to end: frontend, backend, database modelling, architecture and deployments.',
    problem: 'The client needed its own web application and the infrastructure behind it.',
    contribution: [
      'Covered frontend, backend, database modelling, architecture and deployments.',
    ],
    technologies: [],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'olive', monogram: 'AG', caption: 'Web application' },
    pending: ["Specific stack: the CV does not detail this project's technologies."],
  },
  {
    id: 'casapp-modules',
    name: 'Modules for Angular and React applications',
    company: 'Casapp',
    kind: 'web',
    period: CASAPP_PERIOD,
    summary: 'Modules built and maintained inside existing Angular and React applications.',
    problem: 'Existing products required new functionality without disrupting their operation.',
    contribution: ['Built and maintained modules for existing Angular and React applications.'],
    technologies: ['angular', 'react'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'petrol', monogram: 'MA', caption: 'Ongoing development' },
  },
  {
    id: 'casapp-mobile-features',
    name: 'Mobile features: social networking and credit cards',
    company: 'Casapp',
    kind: 'mobile',
    period: CASAPP_PERIOD,
    summary:
      'Features developed for social networking and credit card management mobile applications.',
    problem:
      "The client's mobile products needed to extend functionality on top of existing codebases.",
    contribution: [
      'Developed features for a social networking app and for a credit card management app.',
    ],
    technologies: [],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'clay', monogram: 'FM', caption: 'Mobile features' },
    pending: ['Specific stack: the CV does not detail these applications technologies.'],
  },
  {
    id: 'tresuelve',
    name: 'TResuelve',
    company: 'Infodec · client Claro',
    kind: 'web',
    period: INFODEC_PERIOD,
    summary:
      "Frontend functionality for the T-Resuelve module inside Claro's Angular application.",
    problem:
      'The module required new user-facing functionality inside a corporate application already in operation.',
    contribution: ['Developed frontend functionality for the T-Resuelve module.'],
    technologies: ['angular'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'ink', monogram: 'TR', caption: 'Corporate module' },
  },
  {
    id: 'coupons-platform',
    name: 'E-commerce coupon platform',
    company: 'Freelance',
    kind: 'web',
    period: FREELANCE_PERIOD,
    summary: 'E-commerce coupon platform together with its mobile application.',
    problem:
      'The client needed a coupon platform reachable from both the web and mobile devices.',
    contribution: [
      'Developed the web platform with Angular, PHP and MySQL.',
      'Developed the mobile application with React Native.',
    ],
    technologies: ['angular', 'php', 'mysql', 'react-native'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'olive', monogram: 'PC', caption: 'Web and mobile' },
  },
  {
    id: 'victorum-web',
    name: 'Victorum — web and landing pages',
    company: 'Victorum Group',
    kind: 'web',
    period: VICTORUM_PERIOD,
    summary:
      'Web interfaces, landing pages and application features for the company products.',
    problem: 'The company needed a web presence and continuous evolution of its digital products.',
    contribution: [
      'Developed web interfaces, landing pages and application features with React, Angular, JavaScript and PHP.',
      'Supported database management and monolithic server operations.',
    ],
    technologies: ['react', 'angular', 'javascript', 'php'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'petrol', monogram: 'VW', caption: 'Interfaces and landings' },
  },
  {
    id: 'custos-app',
    name: 'Custos App',
    company: 'Victorum Group',
    kind: 'mobile',
    period: VICTORUM_PERIOD,
    summary: 'Maintenance of the company published mobile application.',
    problem: 'The application in production required continuous maintenance.',
    contribution: ['Maintained the published mobile application.'],
    technologies: ['google-play'],
    metrics: [{ label: 'Google Play', value: '50K+ downloads' }],
    links: [],
    featured: false,
    visual: { tone: 'clay', monogram: 'CA', caption: 'App in production' },
    pending: ["Specific stack: the CV does not detail the application's technologies."],
  },
  {
    id: 'global-circuit-ops',
    name: 'Web/Android features and operational reporting',
    company: 'Global Circuit',
    kind: 'web',
    period: GLOBAL_CIRCUIT_PERIOD,
    summary:
      'Features for web and Android applications, plus operational reports generated with MySQL.',
    problem:
      'Operations needed reliable reporting and continuous adjustments to the internal applications.',
    contribution: [
      'Developed web and Android application features.',
      'Generated operational reports with MySQL.',
    ],
    technologies: ['mysql'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'ink', monogram: 'GC', caption: 'Operations and data' },
    pending: ['Stack of the web and Android applications: not detailed in the CV.'],
  },
  {
    id: 'lead-is-retail',
    name: 'Retail web application',
    company: 'Lead IS Consulting',
    kind: 'web',
    period: LEAD_IS_PERIOD,
    summary:
      'Support for the development and maintenance of an Angular-based retail web application.',
    problem: 'The application in operation needed ongoing support and maintenance.',
    contribution: ['Supported the development and maintenance of the application.'],
    technologies: ['angular'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'olive', monogram: 'LR', caption: 'Retail' },
  },
];

export const FEATURED_PROJECTS: readonly Project[] = PROJECTS.filter(
  (project) => project.featured,
);

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((project) => project.id === id);
}
