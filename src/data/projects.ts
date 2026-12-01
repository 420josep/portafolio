import type { Project } from '@/types';
import { sortProjectsByRecency } from '@/utils/project-order';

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

const CATALOG: readonly Project[] = [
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
      'postgresql',
      'google-play',
    ],
    metrics: [{ label: 'Google Play', value: '5K+ downloads' }],
    links: [
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.martiolozz.EcomScanner',
        kind: 'store',
      },
    ],
    featured: true,
    visual: { tone: 'petrol', monogram: 'ES', caption: 'Warehouse operations' },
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
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.dropi.dropiapp', kind: 'store' },
      {
        label: 'App Store',
        href: 'https://apps.apple.com/co/app/dropi-app/id6670145539',
        kind: 'store',
      },
    ],
    featured: true,
    visual: { tone: 'clay', monogram: 'DA', caption: 'Commercial product' },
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
    technologies: [
      'react',
      'microfrontends',
      'frontend-architecture',
      'rest-apis',
      'postgresql',
    ],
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
    technologies: [
      'docker',
      'docker-compose',
      'postgresql',
      'redis',
      'rabbitmq',
      'microservices',
    ],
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
      'postgresql',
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
    technologies: ['laravel', 'php', 'rest-apis', 'postgresql'],
    supportingTechnologies: ['angular'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'ink', monogram: 'PW', caption: 'Web platform' },
  },
  {
    id: 'estrellas-cloud-migration',
    name: 'Estrellas MVP migration from AWS to Google Cloud Platform',
    company: 'Dropi',
    kind: 'infrastructure',
    period: DROPI_PERIOD,
    summary:
      'Migration of the Estrellas MVP — the application and backend I had built at Dreamcode Soft — from AWS to Google Cloud Platform.',
    problem:
      'The product had to keep running while moving to the cloud provider the company had standardised on.',
    contribution: [
      'Moved the MVP I had originally deployed on AWS over to Google Cloud Platform.',
      'Reimplemented the infrastructure configuration and the application deployments on the new provider.',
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
      'Configured backend infrastructure and deployments on AWS; the stack was later migrated to Google Cloud Platform once I joined Dropi directly.',
    ],
    technologies: [
      'react-native',
      'typescript',
      'nodejs',
      'express',
      'mongodb',
      'aws',
      'rest-apis',
      'api-integration',
      'cross-platform-mobile',
      'google-play',
    ],
    metrics: [{ label: 'Google Play', value: '10K+ downloads' }],
    links: [{ label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=app.estrellas.app', kind: 'store' }],
    featured: true,
    visual: { tone: 'olive', monogram: 'EA', caption: 'End-to-end product' },
  },
  {
    id: 'estrellas-web',
    name: 'Estrellas web',
    company: 'Dreamcode Soft',
    kind: 'web',
    period: DREAMCODE_PERIOD,
    summary:
      'Web counterpart of Estrellas, built with React alongside the mobile application and its backend.',
    problem:
      'Part of the audience worked from a desktop, so the product needed a web surface on top of the same backend.',
    contribution: [
      'Built the web version with React against the API I had developed for the mobile app.',
    ],
    technologies: ['react', 'rest-apis'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'olive', monogram: 'EW', caption: 'Web counterpart' },
  },
  {
    id: 'university-react',
    name: 'University and personal React work',
    company: 'Universidad del Valle · personal projects',
    kind: 'web',
    context: 'academic',
    period: {
      start: '2019-01',
      end: '2024-04',
      precision: 'approximate',
      note: 'Non-commercial React work, running from the start of my degree until my fourth month at Dropi.',
    },
    summary:
      'React used continuously outside commercial products: university coursework and personal projects.',
    problem:
      'Keeping the framework current between the roles where it was not the day-to-day stack.',
    contribution: ['Built university assignments and personal projects with React.'],
    technologies: ['react'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'petrol', monogram: 'UR', caption: 'Non-commercial work' },
  },
  {
    id: 'credirebaja-app',
    name: 'CrediRebaja',
    company: 'Casapp',
    kind: 'mobile',
    period: CASAPP_PERIOD,
    summary:
      'Consumer credit-card app built from scratch with React Native: cardholders can see their card, review their statements and block or unblock it from the phone.',
    problem:
      'Cardholders had no self-service channel, so routine actions such as blocking a card or checking a statement meant calling support.',
    contribution: [
      'Developed the application from scratch with React Native.',
      'Implemented card details, statement history and card block/unblock from the app.',
    ],
    technologies: ['react-native', 'typescript', 'cross-platform-mobile', 'google-play'],
    metrics: [{ label: 'Google Play', value: '10K+ downloads' }],
    links: [
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.credirebaja',
        kind: 'store',
      },
    ],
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
      'Document management platform for judicial proceedings, covering fiscal, sanctionatory and disciplinary investigations. It generates the case documents and signs them through a SignNow integration.',
    problem:
      'Each investigation produced documents that were drafted, circulated and signed by hand, with no single place to trace the state of a proceeding.',
    contribution: [
      'Built the platform end to end: frontend, backend, database modelling, architecture and deployments.',
      'Modelled the different investigation types — fiscal, sanctionatory and disciplinary — and their document flow.',
      'Integrated SignNow so generated documents are signed without leaving the platform.',
    ],
    technologies: ['signnow', 'rest-apis', 'api-integration'],
    metrics: [],
    links: [{ label: 'vaflegal.com', href: 'https://vaflegal.com/', kind: 'site' }],
    featured: true,
    visual: { tone: 'ink', monogram: 'VL', caption: 'Legal document management' },
    pending: ['Framework and database used: not recorded in the CV.'],
  },
  {
    id: 'ayh-grupo',
    name: 'AYH Grupo',
    company: 'Casapp',
    kind: 'web',
    period: CASAPP_PERIOD,
    summary:
      'Property management platform for the same holding group: it administers their real estate, raises requests, produces reports and generates documents signed through SignNow.',
    problem:
      'Property administration, reporting and paperwork lived in separate places, so every request meant chasing documents across teams.',
    contribution: [
      'Built the platform end to end: frontend, backend, database modelling, architecture and deployments.',
      'Implemented property administration, request handling and report generation.',
      'Integrated SignNow for document signing, as on the legal platform.',
    ],
    technologies: ['signnow', 'rest-apis', 'api-integration'],
    metrics: [],
    links: [{ label: 'ayhgrupo.com', href: 'https://ayhgrupo.com/', kind: 'site' }],
    featured: false,
    visual: { tone: 'olive', monogram: 'AG', caption: 'Property management' },
    pending: ['Framework and database used: not recorded in the CV.'],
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
    technologies: ['react', 'typescript'],
    supportingTechnologies: ['angular'],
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
    links: [
      {
        label: 'T-Resuelve on claro.com.co',
        href: 'https://www.claro.com.co/institucional/t-resuelve-claro-hogar/',
        kind: 'site',
      },
    ],
    featured: false,
    visual: { tone: 'ink', monogram: 'TR', caption: 'Corporate module' },
  },
  {
    id: 'tuvale',
    name: 'TuVale',
    company: 'Freelance',
    kind: 'web',
    period: FREELANCE_PERIOD,
    summary:
      'Discount coupon product in two halves: coupons are bought on the web platform and redeemed from the mobile app.',
    problem:
      'Buying a coupon and redeeming it in a shop are different moments, so a single surface could not serve both.',
    contribution: [
      'Developed the web platform where coupons are purchased, with Angular, PHP and MySQL.',
      'Developed the mobile app where coupons are redeemed, with React Native.',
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
    technologies: ['react', 'javascript', 'php'],
    supportingTechnologies: ['angular'],
    metrics: [],
    links: [
      {
        label: 'grupovictorum.com',
        href: 'https://www.grupovictorum.com/portfolio-collections/my-portfolio/project-title-1',
        kind: 'site',
      },
    ],
    featured: false,
    visual: { tone: 'petrol', monogram: 'VW', caption: 'Interfaces and landings' },
  },
  {
    id: 'custos-app',
    name: 'Custos App',
    company: 'Victorum Group',
    kind: 'mobile',
    period: VICTORUM_PERIOD,
    summary:
      'React Native app for booking security escorts — cash withdrawals, route accompaniment for cyclists and similar activities.',
    problem:
      'Booking an escort meant phone calls and manual coordination, with no way for the customer to request and track it.',
    contribution: [
      'Maintained and developed the published application with React Native and TypeScript.',
      'Worked on the escort request flows for activities such as cash withdrawal and bicycle route accompaniment.',
    ],
    technologies: ['react-native', 'typescript', 'cross-platform-mobile', 'google-play'],
    metrics: [{ label: 'Google Play', value: '50K+ downloads' }],
    links: [{ label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.app.custos', kind: 'store' }],
    featured: false,
    visual: { tone: 'clay', monogram: 'CA', caption: 'On-demand security' },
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
    name: 'Xplod stores retail application',
    company: 'Lead IS Consulting',
    kind: 'web',
    period: LEAD_IS_PERIOD,
    summary:
      'Support for the Angular web application used by the Xplod stores.',
    problem: 'The application running the stores needed ongoing support and maintenance.',
    contribution: [
      'Supported the development and maintenance of the Xplod stores application.',
    ],
    technologies: ['angular'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'olive', monogram: 'LR', caption: 'Retail' },
  },
];

/** Catalog ordered most recent first, which is how both pages read it. */
export const PROJECTS: readonly Project[] = sortProjectsByRecency(CATALOG);

export const FEATURED_PROJECTS: readonly Project[] = PROJECTS.filter(
  (project) => project.featured,
);

/** Client and employer work, which is what the project showcase lists. */
export const COMMERCIAL_PROJECTS: readonly Project[] = PROJECTS.filter(
  (project) => project.context !== 'academic',
);

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((project) => project.id === id);
}
