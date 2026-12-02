import type { JobRecord } from '@/types';

import type { TechnologyId } from './technologies';

interface AuthoredUsage {
  readonly technologyId: TechnologyId;
  readonly months: number;
  readonly role: 'primary' | 'supporting';
  readonly monthsSource: 'declared' | 'estimated';
  readonly period?: JobRecord['period'];
  readonly note?: string;
}

interface AuthoredJob extends JobRecord {
  readonly technologyUsage: readonly AuthoredUsage[];
}

/**
 * Professional experience exactly as my CV states it. These dates are literal,
 * which is why every period is flagged `exact`. They are the only place an
 * employer period is declared: every project derives its own from here.
 *
 * The projects attached to a role are not listed here either. Each project
 * names its `jobId`, and the repository derives `projectIds` from that, so the
 * link exists in one direction only.
 *
 * `technologyUsage` is how much of each role went into each technology. Two
 * years somewhere never means two years of every tool on the stack, so the
 * months are stated rather than inferred from the role's length. `declared`
 * means I stated the figure; `estimated` means it is still waiting on me. A
 * `period` narrower than the role's is given wherever I know the dates.
 */
export const JOBS = [
  {
    id: 'freelance-2026',
    company: 'Freelance',
    role: 'Fullstack Developer',
    period: { start: '2026-11', end: 'present', precision: 'exact' },
    highlights: [
      'Returned to the VAF Legal and AYH Grupo platforms as an independent developer, this time directly for the client.',
      'Reworked the SignNow signature flow across both platforms.',
      'Introduced Zod schema validation across the API fields.',
      'Updated the dependency tree and patched reported security issues.',
      'Worked on the interface and added automated tests to the areas being changed.',
    ],
    technologyUsage: [
      { technologyId: 'react', months: 2, role: 'primary', monthsSource: 'declared' },
      {
        technologyId: 'javascript',
        months: 2,
        role: 'primary',
        monthsSource: 'declared',
        note: 'Using the current language features rather than the ES5-era style the codebase had.',
      },
      { technologyId: 'nodejs', months: 2, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'express', months: 2, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'mongodb', months: 2, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'zod', months: 2, role: 'primary', monthsSource: 'declared' },
      {
        technologyId: 'oauth',
        months: 1,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2026-11', end: '2026-11', precision: 'exact' },
        note: 'Authentication for the SignNow integration on both platforms.',
      },
      {
        technologyId: 'ai-assisted-development',
        months: 2,
        role: 'primary',
        monthsSource: 'declared',
      },
    ],
  },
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
      'Built a monitoring microservice with Node, Express and PostgreSQL that the mobile app reported to whenever a service answered with anything other than a 2xx.',
      'Developed logistics microservices with AI-assisted implementation using Claude Code, integrating Go, RabbitMQ and an existing Laravel ecosystem.',
      'Replaced a synchronous process with an asynchronous one over RabbitMQ queues, split across workers and consumers, and introduced Redis for caching.',
      'Built Dropi-stack, a Docker Compose environment orchestrating more than ten internal services, including databases, Redis, RabbitMQ, consumers and retry workers.',
      'Migrated the Estrellas MVP from AWS to Google Cloud Platform, reimplementing its infrastructure configuration and application deployments.',
    ],
    technologyUsage: [
      {
        technologyId: 'react-native',
        months: 34,
        role: 'primary',
        monthsSource: 'declared',
        note: 'The mobile work ran the whole way through: the Estrellas migration, Dropi App and then Ecom Scanner.',
      },
      { technologyId: 'typescript', months: 34, role: 'primary', monthsSource: 'declared' },
      {
        technologyId: 'aws',
        months: 4,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2024-01', end: '2024-04', precision: 'exact' },
        note: 'The side being migrated away from.',
      },
      {
        technologyId: 'gcp',
        months: 4,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2024-01', end: '2024-04', precision: 'exact' },
      },
      {
        technologyId: 'nodejs',
        months: 13,
        role: 'primary',
        monthsSource: 'declared',
        note: 'Four months on the Estrellas migration, then nine on the monitoring microservice.',
      },
      { technologyId: 'express', months: 13, role: 'primary', monthsSource: 'declared' },
      {
        technologyId: 'laravel',
        months: 28,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2024-07', end: '2026-10', precision: 'approximate' },
      },
      {
        technologyId: 'postgresql',
        months: 28,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2024-07', end: '2026-10', precision: 'approximate' },
      },
      {
        technologyId: 'microservices',
        months: 9,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2026-02', end: '2026-10', precision: 'exact' },
      },
      {
        technologyId: 'react',
        months: 4,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2024-01', end: '2024-04', precision: 'exact' },
        note: 'Estrellas checkout frontend, with Next.js.',
      },
      {
        technologyId: 'react',
        months: 1,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2026-06', end: '2026-06', precision: 'exact' },
        note: 'Ecom-web, the desktop counterpart of Ecom Scanner.',
      },
      {
        technologyId: 'expo',
        months: 34,
        role: 'primary',
        monthsSource: 'declared',
        note: 'Estrellas, Dropi App and Ecom Scanner were all built on it.',
      },
      {
        technologyId: 'eas',
        months: 30,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2024-05', end: '2026-10', precision: 'approximate' },
        note: 'Builds and store releases of both applications.',
      },
      {
        technologyId: 'go',
        months: 5,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2026-06', end: '2026-10', precision: 'exact' },
        note: 'Logistics microservices decoupled from the Laravel monolith.',
      },
      {
        technologyId: 'ai-assisted-development',
        months: 5,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2026-06', end: '2026-10', precision: 'exact' },
      },
      {
        technologyId: 'docker',
        months: 3,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2026-08', end: '2026-10', precision: 'exact' },
      },
      {
        technologyId: 'docker-compose',
        months: 3,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2026-08', end: '2026-10', precision: 'exact' },
      },
      {
        technologyId: 'redis',
        months: 3,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2026-08', end: '2026-10', precision: 'exact' },
      },
      {
        technologyId: 'rabbitmq',
        months: 3,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2026-08', end: '2026-10', precision: 'exact' },
      },
      {
        technologyId: 'angular',
        months: 2,
        role: 'supporting',
        monthsSource: 'declared',
        note: 'About a month of features, plus the context, environment and microfrontend changes Ecom-web needed.',
      },
      {
        technologyId: 'design-systems',
        months: 30,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2024-05', end: '2026-10', precision: 'approximate' },
        note: 'Created once, then maintained and extended with each new component.',
      },
      {
        technologyId: 'oauth',
        months: 2,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2026-08', end: '2026-09', precision: 'exact' },
        note: 'Authentication for the TCC, Coordinadora and Interrapidísimo integrations.',
      },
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
      'Built the web counterpart of the product with Next.js on top of the same backend.',
      "Integrated the application with Dropi's logistics services to support existing order fulfilment workflows.",
      'Configured backend infrastructure and deployments on AWS; the stack moved to Google Cloud Platform later, once I joined Dropi directly.',
      'Delivered the initial product version, subsequently published on Google Play.',
    ],
    technologyUsage: [
      { technologyId: 'react-native', months: 3, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'typescript', months: 3, role: 'primary', monthsSource: 'declared' },
      {
        technologyId: 'react',
        months: 3,
        role: 'primary',
        monthsSource: 'declared',
        note: 'The whole web side of the MVP, with Next.js.',
      },
      { technologyId: 'expo', months: 3, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'eas', months: 3, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'nodejs', months: 3, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'express', months: 3, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'mongodb', months: 3, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'aws', months: 3, role: 'primary', monthsSource: 'declared' },
    ],
  },
  {
    id: 'casapp',
    company: 'Casapp',
    role: 'Fullstack Developer',
    period: { start: '2021-11', end: '2023-07', precision: 'exact' },
    highlights: [
      'Developed the CrediRebaja mobile application from scratch with React Native over about four months.',
      'Built modules for Frind, an existing social networking app, with React Native and JavaScript over about two months.',
      'Developed the VAF Legal and AYH Grupo web platforms with React, Node, Express and MongoDB, covering frontend, backend, database modelling, architecture and deployments.',
      'Built and maintained modules for existing Angular and React applications.',
    ],
    technologyUsage: [
      {
        technologyId: 'react-native',
        months: 4,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2021-11', end: '2022-02', precision: 'approximate' },
        note: 'CrediRebaja, built from scratch.',
      },
      {
        technologyId: 'react-native',
        months: 2,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2022-03', end: '2022-04', precision: 'approximate' },
        note: 'Modules inside Frind.',
      },
      {
        technologyId: 'javascript',
        months: 2,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2022-03', end: '2022-04', precision: 'approximate' },
        note: 'The Frind modules, matching the codebase.',
      },
      {
        technologyId: 'javascript',
        months: 15,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2022-05', end: '2023-07', precision: 'approximate' },
        note: 'The whole VAF Legal and AYH Grupo frontend.',
      },
      {
        technologyId: 'react',
        months: 15,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2022-05', end: '2023-07', precision: 'approximate' },
        note: 'The whole VAF Legal and AYH Grupo build.',
      },
      {
        technologyId: 'nodejs',
        months: 15,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2022-05', end: '2023-07', precision: 'approximate' },
      },
      {
        technologyId: 'express',
        months: 15,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2022-05', end: '2023-07', precision: 'approximate' },
      },
      {
        technologyId: 'mongodb',
        months: 15,
        role: 'primary',
        monthsSource: 'declared',
        period: { start: '2022-05', end: '2023-07', precision: 'approximate' },
      },
      {
        technologyId: 'typescript',
        months: 4,
        role: 'primary',
        monthsSource: 'estimated',
        period: { start: '2021-11', end: '2022-02', precision: 'approximate' },
      },
      { technologyId: 'angular', months: 2, role: 'supporting', monthsSource: 'estimated' },
    ],
  },
  {
    id: 'infodec',
    company: 'Infodec',
    role: 'Frontend Consultant',
    period: { start: '2021-08', end: '2021-10', precision: 'exact' },
    highlights: [
      "Developed frontend functionality for the T-Resuelve module within Claro's Angular application, in TypeScript, for the whole engagement.",
    ],
    technologyUsage: [
      { technologyId: 'angular', months: 3, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'typescript', months: 3, role: 'primary', monthsSource: 'declared' },
    ],
  },
  {
    id: 'independent',
    company: 'Independent',
    role: 'Fullstack Developer',
    period: { start: '2021-01', end: '2021-05', precision: 'approximate' },
    highlights: [
      'Built two complete business applications during my degree and sold them to small companies as an independent developer.',
      'Developed the frontend with Angular and the backend with Node and Express, split into microservices on free Heroku tiers, over MySQL.',
      'Landed two paying customers: a stationery shop and the protein-supplement business I was running to pay for university.',
    ],
    technologyUsage: [
      { technologyId: 'angular', months: 5, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'nodejs', months: 5, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'express', months: 5, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'mysql', months: 5, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'microservices', months: 5, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'heroku', months: 5, role: 'primary', monthsSource: 'declared' },
    ],
  },
  {
    id: 'freelance',
    company: 'Freelance',
    role: 'Fullstack Developer',
    period: { start: '2020-02', end: '2020-12', precision: 'exact' },
    highlights: [
      'Developed an e-commerce coupon platform using Angular, PHP and MySQL, including its React Native mobile application.',
    ],
    technologyUsage: [
      { technologyId: 'angular', months: 11, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'laravel', months: 11, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'mysql', months: 11, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'react-native', months: 11, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'javascript', months: 11, role: 'primary', monthsSource: 'declared' },
    ],
  },
  {
    id: 'victorum-group',
    company: 'Victorum Group',
    role: 'Fullstack Developer',
    period: { start: '2019-01', end: '2019-11', precision: 'exact' },
    highlights: [
      'Developed web interfaces, landing pages and application features with Angular and TypeScript over PHP and MySQL.',
      'Built a new backend with Node and Express.',
      'Maintained and developed Custos App, the published React Native application for booking security escorts.',
      'Supported database management and monolithic server operations.',
    ],
    technologyUsage: [
      { technologyId: 'angular', months: 11, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'typescript', months: 11, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'mysql', months: 11, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'laravel', months: 11, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'nodejs', months: 11, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'express', months: 11, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'react-native', months: 11, role: 'primary', monthsSource: 'estimated' },
      { technologyId: 'javascript', months: 11, role: 'primary', monthsSource: 'estimated' },
    ],
  },
  {
    id: 'global-circuit',
    company: 'Global Circuit',
    role: 'Support Engineer & Data Analyst',
    period: { start: '2016-09', end: '2018-03', precision: 'exact' },
    highlights: [
      'Developed native Android application features in Java for the whole engagement.',
      'Built web features with plain HTML, CSS and JavaScript, with no framework involved.',
      'Generated operational reports with MySQL.',
    ],
    technologyUsage: [
      { technologyId: 'java', months: 19, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'mysql', months: 19, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'javascript', months: 19, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'html5', months: 19, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'css3', months: 19, role: 'primary', monthsSource: 'declared' },
    ],
  },
  {
    id: 'lead-is-consulting',
    company: 'Lead IS Consulting',
    role: 'Support Engineer',
    period: { start: '2015-08', end: '2015-12', precision: 'exact' },
    highlights: [
      'Supported development and maintenance of an Angular and TypeScript retail web application backed by Laravel, for the whole engagement.',
    ],
    technologyUsage: [
      { technologyId: 'angular', months: 5, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'typescript', months: 5, role: 'primary', monthsSource: 'declared' },
      { technologyId: 'laravel', months: 5, role: 'primary', monthsSource: 'declared' },
    ],
  },
] as const satisfies readonly AuthoredJob[];

export type JobId = (typeof JOBS)[number]['id'];
