import type { ProjectRecord } from '@/types';

import type { JobId } from './jobs';
import type { TechnologyId } from './technologies';

interface AuthoredProject extends ProjectRecord {
  readonly jobId?: JobId;
  readonly technologies: readonly TechnologyId[];
  readonly supportingTechnologies?: readonly TechnologyId[];
}

/**
 * Project catalog extracted from my CV.
 *
 * Dating rule: the CV dates roles, not individual projects. A project therefore
 * names its `jobId` and omits its own period, inheriting the role's dates as an
 * approximation; employer dates live in `jobs.ts` and nowhere else. A project
 * declares a `period` only when its real dates are narrower than the role's.
 *
 * Nothing absent from the CV is filled in here: when the document does not name
 * a project's stack, `technologies` stays empty and the gap is recorded in
 * `pending`.
 */
export const PROJECTS = [
  {
    id: 'portfolio',
    name: 'This portfolio',
    companyLabel: 'Own project',
    kind: 'web',
    context: 'non-commercial',
    period: { start: '2026-11', end: 'present', precision: 'exact' },
    summary:
      'The site you are reading: a React and TypeScript single-page application whose every figure is derived from one data payload rather than written into the page.',
    problem:
      'A portfolio that claims years of experience per technology is unfalsifiable. I wanted one where each number states where it comes from and can be checked against dates.',
    contribution: [
      'Built the application with React, TypeScript, Vite and Tailwind, with no UI framework underneath.',
      'Modelled the CV as a single payload behind one loader, so every fact is declared once and everything else is derived from it.',
      'Wrote the experience engine that separates declared months of use from the dated window they sit in.',
      'Covered it with tests that drive the real pages and assert the published figures.',
      'Built it with AI-assisted development using Claude Code, keeping the technical direction.',
    ],
    technologies: [
      'typescript',
      'react',
      'vite',
      'tailwindcss',
      'html5',
      'css3',
      'ai-assisted-development',
    ],
    technologyUsage: [
      { technologyId: 'typescript', months: 2, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'react', months: 2, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'vite', months: 2, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'tailwindcss', months: 2, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'html5', months: 2, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'css3', months: 2, role: 'primary', monthsSource: 'declared' },
      {
        technologyId: 'ai-assisted-development',
        months: 2,
        role: 'primary',
        monthsSource: 'declared',
      },
    ],
    metrics: [],
    links: [
      {
        label: 'Source on GitHub',
        href: 'https://github.com/420josep/portafolio',
        kind: 'repository',
      },
    ],
    featured: true,
    visual: { tone: 'petrol', monogram: 'PF', caption: 'Own project' },
  },
  {
    id: 'vaflegal-ayh-evolution',
    name: 'VAF Legal and AYH Grupo — independent evolution',
    jobId: 'freelance-2026',
    kind: 'web',
    summary:
      'Return to the two platforms I had originally built, now directly for the client: a reworked signature flow, schema validation across the API, dependency updates and security patching.',
    problem:
      'Both platforms were in production and ageing: the signature flow needed rework, field validation lived scattered through the handlers, and the dependency tree carried reported vulnerabilities.',
    contribution: [
      'Reworked the SignNow signature flow across both platforms.',
      'Introduced Zod schema validation across the API fields.',
      'Updated the dependency tree and patched the reported security issues.',
      'Reworked parts of the interface and added automated tests around the areas being changed.',
      'Modernised the JavaScript to current language features instead of the style the codebase had.',
    ],
    technologies: [
      'react',
      'javascript',
      'nodejs',
      'express',
      'mongodb',
      'zod',
      'ai-assisted-development',
    ],
    metrics: [],
    links: [
      { label: 'vaflegal.com', href: 'https://vaflegal.com/', kind: 'site' },
      { label: 'ayhgrupo.com', href: 'https://ayhgrupo.com/', kind: 'site' },
    ],
    featured: true,
    visual: { tone: 'olive', monogram: 'VE', caption: 'Platform evolution' },
  },
  {
    id: 'ecom-scanner',
    name: 'Ecom Scanner',
    jobId: 'dropi',
    kind: 'mobile',
    period: { start: '2024-07', end: '2026-10', precision: 'approximate' },
    summary:
      'Warehouse operations app: barcode scanning, returns management and shipping label workflows integrated with multiple logistics providers.',
    problem:
      'Warehouse operations relied on manual steps and on coordination with several carriers, which slowed down fulfilment and returns.',
    contribution: [
      'Led the evolution of the product across its second and third versions.',
      'Built the barcode scanning, warehouse operation, returns management and shipping label workflows.',
      'Integrated those workflows with multiple logistics providers.',
    ],
    technologies: ['react-native', 'expo', 'eas', 'typescript', 'postgresql'],
    metrics: [{ label: 'Google Play', kind: 'downloads', amount: 5000, approximate: true }],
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
    id: 'dropi-stack',
    name: 'Dropi-stack',
    jobId: 'dropi',
    kind: 'infrastructure',
    period: { start: '2026-08', end: '2026-10', precision: 'approximate' },
    summary:
      'Docker Compose environment orchestrating more than ten internal services: databases, Redis, RabbitMQ, consumers and retry workers.',
    problem:
      'Bringing up the full ecosystem locally was slow and error-prone, which held back development and debugging across services.',
    contribution: [
      'Built the orchestration for more than ten internal services.',
      'Included databases, Redis, RabbitMQ, consumers and retry workers.',
    ],
    technologies: ['docker', 'docker-compose', 'postgresql', 'redis', 'rabbitmq', 'microservices'],
    metrics: [{ label: 'Services orchestrated', kind: 'count', amount: 10, approximate: true }],
    links: [],
    featured: true,
    visual: { tone: 'petrol', monogram: 'DK', caption: 'Development environment' },
  },
  {
    id: 'returns-carriers-integration',
    name: 'Carrier integration for returns',
    jobId: 'dropi',
    kind: 'integration',
    period: { start: '2026-08', end: '2026-09', precision: 'exact' },
    summary:
      'Integration of TCC, Coordinadora and Interrapidísimo into the returns management workflow through REST APIs with OAuth-based authentication.',
    problem:
      'Each carrier exposes its own integration contract, which made a unified returns process hard to build.',
    contribution: [
      'Integrated the logistics services of TCC, Coordinadora and Interrapidísimo.',
      'Implemented OAuth-based authentication for consuming their APIs.',
    ],
    technologies: ['oauth'],
    metrics: [{ label: 'Carriers integrated', kind: 'count', amount: 3 }],
    links: [],
    featured: false,
    visual: { tone: 'clay', monogram: 'IT', caption: 'Logistics integration' },
  },
  {
    id: 'logistics-microservices',
    name: 'Logistics microservices',
    jobId: 'dropi',
    kind: 'infrastructure',
    period: { start: '2026-06', end: '2026-10', precision: 'exact' },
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
      'ai-assisted-development',
    ],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'olive', monogram: 'ML', caption: 'Decoupled services' },
  },
  {
    id: 'ecom-web',
    name: 'Ecom-web',
    jobId: 'dropi',
    kind: 'web',
    period: { start: '2026-06', end: '2026-06', precision: 'exact' },
    summary:
      'React-based microfrontend for warehouse operations run from laptops with barcode scanners.',
    problem:
      'Part of the warehouse operation happens on desktop machines, where a mobile app is the wrong surface.',
    contribution: [
      'Designed and implemented the microfrontend and its integration with the existing platform.',
      'Adapted the warehouse workflows to barcode-scanner use.',
    ],
    technologies: ['react', 'typescript', 'postgresql'],
    supportingTechnologies: ['angular'],
    metrics: [],
    links: [],
    featured: true,
    visual: { tone: 'ink', monogram: 'EW', caption: 'Warehouse microfrontend' },
  },
  {
    id: 'dropi-service-monitor',
    name: 'Service monitor',
    jobId: 'dropi',
    kind: 'infrastructure',
    period: { start: '2026-02', end: '2026-10', precision: 'exact' },
    summary:
      'Monitoring microservice the mobile app reported to whenever a Dropi service answered with anything other than a 2xx.',
    problem:
      'Failures reached users before they reached anyone who could act on them: there was no record of which service had answered badly, or how often.',
    contribution: [
      'Built the service with Node, Express and PostgreSQL.',
      'Instrumented the mobile app to report every non-2xx response it received.',
    ],
    technologies: ['nodejs', 'express', 'postgresql', 'microservices'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'ink', monogram: 'SM', caption: 'Observability' },
  },
  {
    id: 'dropi-design-system',
    name: '@dropi/react-native-design-system',
    jobId: 'dropi',
    kind: 'library',
    period: { start: '2024-05', end: '2026-10', precision: 'approximate' },
    summary:
      'Reusable React Native component library with shared design tokens, typography and UI components, published as an npm package.',
    problem:
      'Every mobile app solved its interface separately, duplicating work and producing visual inconsistencies across products.',
    contribution: [
      'Created and published the library as an npm package.',
      'Defined the design tokens, typography and base components.',
      'The library was adopted by the mobile team across the company applications.',
    ],
    technologies: ['react-native', 'typescript', 'design-systems'],
    metrics: [{ label: 'Adoption', kind: 'text', text: 'Company mobile team' }],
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
    id: 'dropi-app',
    name: 'Dropi App',
    jobId: 'dropi',
    kind: 'mobile',
    period: { start: '2024-05', end: '2024-06', precision: 'approximate' },
    summary:
      "Dropi's commercial mobile app, built by adapting and customising the existing Estrellas.app application to the company's business requirements.",
    problem:
      'Dropi needed its own app in production without rebuilding a mobile codebase that already existed and worked.',
    contribution: [
      'Developed the first version by adapting and customising the existing Estrellas.app mobile application.',
      "Aligned its architecture and flows with Dropi's business model.",
    ],
    technologies: ['react-native', 'expo', 'eas', 'typescript'],
    metrics: [{ label: 'Google Play', kind: 'downloads', amount: 100000, approximate: true }],
    links: [
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.dropi.dropiapp',
        kind: 'store',
      },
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
    id: 'dropi-web-logistics',
    name: 'Dropi web platform — logistics modules',
    jobId: 'dropi',
    kind: 'web',
    summary:
      "Frontend and backend enhancements across Dropi's web platform, focused on the logistics modules handling replacement shipping labels.",
    problem:
      'Issuing replacement labels required manual intervention inside the platform logistics modules.',
    contribution: [
      'Implemented frontend enhancements with Angular and backend work with Laravel.',
      'Worked specifically on the logistics modules for replacement shipping labels.',
    ],
    technologies: ['laravel', 'postgresql'],
    supportingTechnologies: ['angular'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'ink', monogram: 'PW', caption: 'Web platform' },
  },
  {
    id: 'estrellas-cloud-migration',
    name: 'Estrellas MVP migration from AWS to Google Cloud Platform',
    jobId: 'dropi',
    kind: 'infrastructure',
    period: { start: '2024-01', end: '2024-04', precision: 'approximate' },
    summary:
      'Migration of the Estrellas MVP — the application and backend I had built at Dreamcode Soft — from AWS to Google Cloud Platform.',
    problem:
      'The product had to keep running while moving to the cloud provider the company had standardised on.',
    contribution: [
      'Moved the MVP I had originally deployed on AWS over to Google Cloud Platform.',
      'Reimplemented the infrastructure configuration and the application deployments on the new provider.',
    ],
    technologies: ['aws', 'gcp', 'nodejs', 'express', 'react-native', 'typescript'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'petrol', monogram: 'MG', caption: 'Cloud migration' },
  },
  {
    id: 'estrellas-app',
    name: 'Estrellas.app',
    jobId: 'dreamcode-soft',
    kind: 'mobile',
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
      'expo',
      'eas',
      'typescript',
      'nodejs',
      'express',
      'mongodb',
      'aws',
    ],
    metrics: [{ label: 'Google Play', kind: 'downloads', amount: 10000, approximate: true }],
    links: [
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=app.estrellas.app',
        kind: 'store',
      },
    ],
    featured: true,
    visual: { tone: 'olive', monogram: 'EA', caption: 'End-to-end product' },
  },
  {
    id: 'estrellas-web',
    name: 'Estrellas web',
    jobId: 'dreamcode-soft',
    kind: 'web',
    summary:
      'Web counterpart of Estrellas, built with Next.js alongside the mobile application and its backend.',
    problem:
      'Part of the audience worked from a desktop, so the product needed a web surface on top of the same backend.',
    contribution: [
      'Built the web version with Next.js against the API I had developed for the mobile app.',
    ],
    technologies: ['react'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'olive', monogram: 'EW', caption: 'Web counterpart' },
  },
  {
    id: 'vaf-legal',
    name: 'VAF Legal',
    jobId: 'casapp',
    kind: 'web',
    period: { start: '2022-05', end: '2023-07', precision: 'approximate' },
    summary:
      'Document management platform for judicial proceedings, covering fiscal, sanctionatory and disciplinary investigations. It generates the case documents and signs them through a SignNow integration.',
    problem:
      'Each investigation produced documents that were drafted, circulated and signed by hand, with no single place to trace the state of a proceeding.',
    contribution: [
      'Built the platform end to end: frontend, backend, database modelling, architecture and deployments.',
      'Modelled the different investigation types — fiscal, sanctionatory and disciplinary — and their document flow.',
      'Integrated SignNow so generated documents are signed without leaving the platform.',
    ],
    technologies: ['react', 'javascript', 'nodejs', 'express', 'mongodb'],
    metrics: [],
    links: [{ label: 'vaflegal.com', href: 'https://vaflegal.com/', kind: 'site' }],
    featured: true,
    visual: { tone: 'ink', monogram: 'VL', caption: 'Legal document management' },
  },
  {
    id: 'ayh-grupo',
    name: 'AYH Grupo',
    jobId: 'casapp',
    kind: 'web',
    period: { start: '2022-05', end: '2023-07', precision: 'approximate' },
    summary:
      'Property management platform for the same holding group: it administers their real estate, raises requests, produces reports and generates documents signed through SignNow.',
    problem:
      'Property administration, reporting and paperwork lived in separate places, so every request meant chasing documents across teams.',
    contribution: [
      'Built the platform end to end: frontend, backend, database modelling, architecture and deployments.',
      'Implemented property administration, request handling and report generation.',
      'Integrated SignNow for document signing, as on the legal platform.',
    ],
    technologies: ['react', 'javascript', 'nodejs', 'express', 'mongodb'],
    metrics: [],
    links: [{ label: 'ayhgrupo.com', href: 'https://ayhgrupo.com/', kind: 'site' }],
    featured: false,
    visual: { tone: 'olive', monogram: 'AG', caption: 'Property management' },
  },
  {
    id: 'frind-modules',
    name: 'Frind — social networking modules',
    jobId: 'casapp',
    kind: 'mobile',
    period: { start: '2022-03', end: '2022-04', precision: 'approximate' },
    summary: 'Modules built inside Frind, a social networking app that was already in production.',
    problem:
      'The product needed new functionality without disturbing a codebase that was already live.',
    contribution: [
      'Built modules inside the existing React Native application.',
      'Worked in JavaScript, matching the codebase rather than converting it.',
    ],
    technologies: ['react-native', 'javascript'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'clay', monogram: 'FR', caption: 'Social networking' },
  },
  {
    id: 'credirebaja-app',
    name: 'CrediRebaja',
    jobId: 'casapp',
    kind: 'mobile',
    period: { start: '2021-11', end: '2022-02', precision: 'approximate' },
    summary:
      'Consumer credit-card app built from scratch with React Native: cardholders can see their card, review their statements and block or unblock it from the phone.',
    problem:
      'Cardholders had no self-service channel, so routine actions such as blocking a card or checking a statement meant calling support.',
    contribution: [
      'Developed the application from scratch with React Native.',
      'Implemented card details, statement history and card block/unblock from the app.',
    ],
    technologies: ['react-native', 'typescript'],
    metrics: [{ label: 'Google Play', kind: 'downloads', amount: 10000, approximate: true }],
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
    id: 'casapp-modules',
    name: 'Modules for Angular and React applications',
    jobId: 'casapp',
    kind: 'web',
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
    id: 'tresuelve',
    name: 'TResuelve',
    jobId: 'infodec',
    companyLabel: 'Infodec · client Claro',
    kind: 'web',
    summary: "Frontend functionality for the T-Resuelve module inside Claro's Angular application.",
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
    id: 'independent-business-apps',
    name: 'Two business applications sold independently',
    jobId: 'independent',
    kind: 'web',
    summary:
      'Two complete business applications built during my degree and sold to small companies, with an Angular frontend over Node microservices on free Heroku tiers.',
    problem:
      'Small businesses around me were running on paper and spreadsheets, and nothing on the market was worth what they could pay for it.',
    contribution: [
      'Built both applications end to end: Angular frontend, Node and Express backend, MySQL database.',
      'Split the backend into microservices and deployed them on free Heroku tiers to keep the running cost at zero.',
      'Sold and supported them directly: a stationery shop and the protein-supplement business I ran to pay for university.',
    ],
    technologies: ['angular', 'nodejs', 'express', 'mysql', 'microservices', 'heroku'],
    metrics: [{ label: 'Paying customers', kind: 'count', amount: 2 }],
    links: [],
    featured: false,
    visual: { tone: 'clay', monogram: 'IB', caption: 'Independent work' },
  },
  {
    id: 'tuvale',
    name: 'TuVale',
    jobId: 'freelance',
    kind: 'web',
    summary:
      'Discount coupon product in two halves: coupons are bought on the web platform and redeemed from the mobile app.',
    problem:
      'Buying a coupon and redeeming it in a shop are different moments, so a single surface could not serve both.',
    contribution: [
      'Developed the web platform where coupons are purchased, with Angular, PHP and MySQL.',
      'Developed the mobile app where coupons are redeemed, with React Native.',
    ],
    technologies: ['angular', 'laravel', 'mysql', 'react-native'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'olive', monogram: 'PC', caption: 'Web and mobile' },
  },
  {
    id: 'victorum-web',
    name: 'Victorum — web and landing pages',
    jobId: 'victorum-group',
    kind: 'web',
    summary: 'Web interfaces, landing pages and application features for the company products.',
    problem: 'The company needed a web presence and continuous evolution of its digital products.',
    contribution: [
      'Developed web interfaces, landing pages and application features with Angular and TypeScript over PHP and MySQL.',
      'Built a new backend with Node and Express.',
      'Supported database management and monolithic server operations.',
    ],
    technologies: ['angular', 'typescript', 'laravel', 'mysql', 'nodejs', 'express'],
    supportingTechnologies: ['react', 'javascript'],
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
    jobId: 'victorum-group',
    kind: 'mobile',
    summary:
      'React Native app for booking security escorts — cash withdrawals, route accompaniment for cyclists and similar activities.',
    problem:
      'Booking an escort meant phone calls and manual coordination, with no way for the customer to request and track it.',
    contribution: [
      'Maintained and developed the published application with React Native and TypeScript.',
      'Worked on the escort request flows for activities such as cash withdrawal and bicycle route accompaniment.',
    ],
    technologies: ['react-native', 'typescript'],
    metrics: [{ label: 'Google Play', kind: 'downloads', amount: 50000, approximate: true }],
    links: [
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.app.custos',
        kind: 'store',
      },
    ],
    featured: false,
    visual: { tone: 'clay', monogram: 'CA', caption: 'On-demand security' },
  },
  {
    id: 'global-circuit-ops',
    name: 'Web/Android features and operational reporting',
    jobId: 'global-circuit',
    kind: 'web',
    summary:
      'Native Android features in Java and plain HTML, CSS and JavaScript web work, plus operational reports generated with MySQL.',
    problem:
      'Operations needed reliable reporting and continuous adjustments to the internal applications.',
    contribution: [
      'Developed native Android application features in Java.',
      'Built web features with plain HTML, CSS and JavaScript, with no framework involved.',
      'Generated operational reports with MySQL.',
    ],
    technologies: ['java', 'mysql', 'html5', 'css3', 'javascript'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'ink', monogram: 'GC', caption: 'Operations and data' },
  },
  {
    id: 'lead-is-retail',
    name: 'Xplod stores retail application',
    jobId: 'lead-is-consulting',
    kind: 'web',
    summary:
      'Support for the Angular and TypeScript web application used by the Xplod stores, backed by Laravel.',
    problem: 'The application running the stores needed ongoing support and maintenance.',
    contribution: [
      'Supported the development and maintenance of the Xplod stores application.',
      'Worked across its Angular and TypeScript frontend and its Laravel backend.',
    ],
    technologies: ['angular', 'typescript', 'laravel'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'olive', monogram: 'LR', caption: 'Retail' },
  },
] as const satisfies readonly AuthoredProject[];

export type ProjectId = (typeof PROJECTS)[number]['id'];
