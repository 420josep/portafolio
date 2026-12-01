import type { Project } from '@/types';

/**
 * Catálogo de proyectos extraído del CV.
 *
 * Criterio de fechas: el CV no detalla fechas por proyecto, solo los periodos de
 * cada puesto. Por eso cada proyecto hereda el periodo de su empresa y queda
 * marcado como `approximate`. El motor de experiencia une los intervalos por
 * tecnología, de modo que varios proyectos simultáneos en la misma empresa
 * nunca suman meses de calendario duplicados.
 *
 * Nada de lo que no aparece en el CV se completa aquí: cuando el documento no
 * nombra el stack de un proyecto, `technologies` queda vacío y el detalle se
 * registra en `pending`.
 */

const DROPI_PERIOD = {
  start: '2024-01',
  end: '2026-10',
  precision: 'approximate',
  note: 'Periodo derivado del puesto en Dropi; el CV no especifica fechas por proyecto.',
} as const;

const DREAMCODE_PERIOD = {
  start: '2023-10',
  end: '2023-12',
  precision: 'approximate',
  note: 'Periodo derivado del puesto en Dreamcode Soft.',
} as const;

const CASAPP_PERIOD = {
  start: '2021-11',
  end: '2023-07',
  precision: 'approximate',
  note: 'Periodo derivado del puesto en Casapp.',
} as const;

const INFODEC_PERIOD = {
  start: '2021-08',
  end: '2021-10',
  precision: 'approximate',
  note: 'Periodo derivado de la consultoría en Infodec.',
} as const;

const FREELANCE_PERIOD = {
  start: '2020-02',
  end: '2020-12',
  precision: 'approximate',
  note: 'Periodo derivado de la etapa freelance.',
} as const;

const VICTORUM_PERIOD = {
  start: '2019-01',
  end: '2019-11',
  precision: 'approximate',
  note: 'Periodo derivado del puesto en Victorum Group.',
} as const;

const GLOBAL_CIRCUIT_PERIOD = {
  start: '2016-09',
  end: '2018-03',
  precision: 'approximate',
  note: 'Periodo derivado del puesto en Global Circuit.',
} as const;

const LEAD_IS_PERIOD = {
  start: '2015-08',
  end: '2015-12',
  precision: 'approximate',
  note: 'Periodo derivado del puesto en Lead IS Consulting.',
} as const;

export const PROJECTS: readonly Project[] = [
  {
    id: 'ecom-scanner',
    name: 'Ecom Scanner',
    company: 'Dropi',
    kind: 'mobile',
    period: DROPI_PERIOD,
    summary:
      'Aplicación móvil de operación logística para bodegas: escaneo de códigos de barras, gestión de devoluciones y generación de guías de envío.',
    problem:
      'Las operaciones de bodega dependían de procesos manuales y de la coordinación con varias transportadoras, lo que ralentizaba el alistamiento y las devoluciones.',
    contribution: [
      'Lideré la evolución del producto en su segunda y tercera versión.',
      'Desarrollé los flujos de escaneo de códigos de barras, operación de bodega, gestión de devoluciones y guías de envío.',
      'Integré los flujos con múltiples proveedores logísticos.',
    ],
    technologies: ['react-native', 'typescript', 'cross-platform-mobile', 'rest-apis', 'api-integration', 'google-play'],
    metrics: [{ label: 'Google Play', value: '5K+ descargas' }],
    links: [],
    featured: true,
    visual: { tone: 'petrol', monogram: 'ES', caption: 'Operación de bodega' },
    pending: ['Enlace a la ficha de Google Play.'],
  },
  {
    id: 'dropi-app',
    name: 'Dropi App',
    company: 'Dropi',
    kind: 'mobile',
    period: DROPI_PERIOD,
    summary:
      'Aplicación móvil comercial de Dropi, construida a partir de la adaptación de Estrellas.app a los requerimientos de negocio de la compañía.',
    problem:
      'Dropi necesitaba una app propia en producción sin reconstruir desde cero una base móvil que ya existía y funcionaba.',
    contribution: [
      'Desarrollé la primera versión adaptando y personalizando la aplicación móvil existente de Estrellas.app.',
      'Ajusté la arquitectura y los flujos al modelo de negocio de Dropi.',
    ],
    technologies: ['react-native', 'typescript', 'cross-platform-mobile', 'rest-apis', 'google-play'],
    metrics: [{ label: 'Google Play', value: '100K+ descargas' }],
    links: [],
    featured: true,
    visual: { tone: 'clay', monogram: 'DA', caption: 'Producto comercial' },
    pending: ['Enlaces a las fichas de Google Play y App Store.'],
  },
  {
    id: 'dropi-design-system',
    name: '@dropi/react-native-design-system',
    company: 'Dropi',
    kind: 'library',
    period: DROPI_PERIOD,
    summary:
      'Librería de componentes reutilizables para React Native con tokens de diseño, tipografía y componentes de interfaz compartidos, publicada como paquete npm.',
    problem:
      'Cada aplicación móvil resolvía su interfaz por separado, lo que duplicaba trabajo y producía inconsistencias visuales entre productos.',
    contribution: [
      'Creé y publiqué la librería como paquete npm.',
      'Definí los tokens de diseño, la tipografía y los componentes base.',
      'La librería fue adoptada por el equipo móvil en las aplicaciones de la compañía.',
    ],
    technologies: ['react-native', 'typescript', 'design-systems', 'npm'],
    metrics: [{ label: 'Adopción', value: 'Equipo móvil de la compañía' }],
    links: [
      {
        label: 'Paquete npm',
        href: 'https://www.npmjs.com/package/@dropi/react-native-design-system',
        kind: 'package',
      },
    ],
    featured: true,
    visual: { tone: 'olive', monogram: 'DS', caption: 'Librería de componentes' },
  },
  {
    id: 'ecom-web',
    name: 'Ecom-web',
    company: 'Dropi',
    kind: 'web',
    period: DROPI_PERIOD,
    summary:
      'Microfrontend en React para la operación de bodega desde portátiles con lectores de códigos de barras.',
    problem:
      'Parte de la operación de bodega se realiza en equipos de escritorio, donde una app móvil no es el soporte adecuado.',
    contribution: [
      'Diseñé e implementé el microfrontend y su integración con la plataforma existente.',
      'Adapté los flujos de bodega al uso con lector de códigos de barras.',
    ],
    technologies: ['react', 'microfrontends', 'frontend-architecture', 'rest-apis'],
    metrics: [],
    links: [],
    featured: true,
    visual: { tone: 'ink', monogram: 'EW', caption: 'Microfrontend de bodega' },
  },
  {
    id: 'dropi-stack',
    name: 'Dropi-stack',
    company: 'Dropi',
    kind: 'infrastructure',
    period: DROPI_PERIOD,
    summary:
      'Entorno local con Docker Compose que orquesta más de diez servicios internos: bases de datos, Redis, RabbitMQ, consumidores y workers de reintento.',
    problem:
      'Levantar el ecosistema completo en local era lento y propenso a errores, lo que frenaba el desarrollo y la depuración de los servicios.',
    contribution: [
      'Construí la orquestación de más de diez servicios internos.',
      'Incluí bases de datos, Redis, RabbitMQ, consumidores y workers de reintento.',
    ],
    technologies: ['docker', 'docker-compose', 'redis', 'rabbitmq', 'microservices'],
    metrics: [{ label: 'Servicios orquestados', value: '10+' }],
    links: [],
    featured: true,
    visual: { tone: 'petrol', monogram: 'DK', caption: 'Entorno de desarrollo' },
  },
  {
    id: 'logistics-microservices',
    name: 'Microservicios de logística',
    company: 'Dropi',
    kind: 'infrastructure',
    period: DROPI_PERIOD,
    summary:
      'Microservicios de logística desarrollados con asistencia de IA, integrados con RabbitMQ y con el ecosistema Laravel existente.',
    problem:
      'Los procesos logísticos necesitaban servicios desacoplados que convivieran con el monolito Laravel ya en producción.',
    contribution: [
      'Implementé los servicios en Go con desarrollo asistido por Claude Code, manteniendo la dirección técnica y la responsabilidad de implementación.',
      'Integré la mensajería con RabbitMQ y la comunicación con el ecosistema Laravel.',
    ],
    technologies: ['go', 'rabbitmq', 'laravel', 'microservices', 'claude-code', 'ai-assisted-development'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'olive', monogram: 'ML', caption: 'Servicios desacoplados' },
  },
  {
    id: 'returns-carriers-integration',
    name: 'Integración de transportadoras en devoluciones',
    company: 'Dropi',
    kind: 'integration',
    period: DROPI_PERIOD,
    summary:
      'Integración de TCC, Coordinadora e Interrapidísimo en el flujo de gestión de devoluciones mediante APIs REST con autenticación OAuth.',
    problem:
      'Cada transportadora expone su propio contrato de integración, lo que dificultaba unificar el proceso de devoluciones.',
    contribution: [
      'Integré los servicios logísticos de TCC, Coordinadora e Interrapidísimo.',
      'Implementé la autenticación basada en OAuth para el consumo de sus APIs.',
    ],
    technologies: ['rest-apis', 'oauth', 'api-integration'],
    metrics: [{ label: 'Transportadoras integradas', value: '3' }],
    links: [],
    featured: false,
    visual: { tone: 'clay', monogram: 'IT', caption: 'Integración logística' },
  },
  {
    id: 'dropi-web-logistics',
    name: 'Plataforma web de Dropi — módulos logísticos',
    company: 'Dropi',
    kind: 'web',
    period: DROPI_PERIOD,
    summary:
      'Mejoras de frontend y backend en la plataforma web de Dropi, con foco en los módulos logísticos de reposición de guías de envío.',
    problem:
      'La reposición de guías requería intervención manual en los módulos logísticos de la plataforma.',
    contribution: [
      'Implementé mejoras de frontend con Angular y de backend con Laravel.',
      'Trabajé específicamente sobre los módulos logísticos de guías de reposición.',
    ],
    technologies: ['angular', 'laravel', 'php', 'rest-apis'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'ink', monogram: 'PW', caption: 'Plataforma web' },
  },
  {
    id: 'aws-to-gcp-migration',
    name: 'Migración de AWS a Google Cloud Platform',
    company: 'Dropi',
    kind: 'infrastructure',
    period: DROPI_PERIOD,
    summary:
      'Participación en la migración de infraestructura de AWS a Google Cloud Platform, con configuración de infraestructura y despliegue de aplicaciones.',
    problem:
      'La compañía trasladó su infraestructura de proveedor cloud manteniendo los servicios en operación.',
    contribution: [
      'Implementé configuraciones de infraestructura en el nuevo proveedor.',
      'Ejecuté despliegues de aplicaciones durante la migración.',
    ],
    technologies: ['aws', 'gcp'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'petrol', monogram: 'MG', caption: 'Migración cloud' },
  },
  {
    id: 'estrellas-app',
    name: 'Estrellas.app',
    company: 'Dreamcode Soft',
    kind: 'mobile',
    period: DREAMCODE_PERIOD,
    summary:
      'Aplicación móvil y backend propio desarrollados de extremo a extremo, integrados con los servicios logísticos de Dropi y publicados en Google Play.',
    problem:
      'El producto necesitaba una primera versión completa —app, API y despliegue— capaz de apoyarse en flujos de fulfillment ya existentes.',
    contribution: [
      'Diseñé y desarrollé la aplicación móvil inicial con React Native y TypeScript.',
      'Desarrollé de forma autónoma el backend con Node.js, Express y MongoDB, incluyendo el modelado de datos, las APIs y las integraciones.',
      'Integré la aplicación con los servicios logísticos de Dropi.',
      'Configuré la infraestructura de backend y los despliegues en Google Cloud Platform.',
    ],
    technologies: ['react-native', 'typescript', 'nodejs', 'express', 'mongodb', 'gcp', 'rest-apis', 'api-integration', 'cross-platform-mobile', 'google-play'],
    metrics: [{ label: 'Google Play', value: '10K+ descargas' }],
    links: [],
    featured: true,
    visual: { tone: 'olive', monogram: 'EA', caption: 'Producto de extremo a extremo' },
    pending: ['Enlace a la ficha de Google Play.'],
  },
  {
    id: 'credirebaja-app',
    name: 'CrediRebaja',
    company: 'Casapp',
    kind: 'mobile',
    period: CASAPP_PERIOD,
    summary:
      'Aplicación móvil desarrollada desde cero con React Native, implementando la funcionalidad disponible en su versión publicada.',
    problem:
      'El cliente requería una aplicación móvil propia a partir de cero.',
    contribution: [
      'Desarrollé la aplicación desde cero con React Native.',
      'Implementé la funcionalidad disponible en su versión publicada.',
    ],
    technologies: ['react-native', 'cross-platform-mobile'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'clay', monogram: 'CR', caption: 'App financiera' },
  },
  {
    id: 'vaf-legal',
    name: 'VAF Legal',
    company: 'Casapp',
    kind: 'web',
    period: CASAPP_PERIOD,
    summary:
      'Aplicación web desarrollada de extremo a extremo: frontend, backend, modelado de base de datos, arquitectura y despliegues.',
    problem: 'El cliente necesitaba una aplicación web propia y su infraestructura asociada.',
    contribution: [
      'Cubrí frontend, backend, modelado de base de datos, arquitectura y despliegues.',
    ],
    technologies: [],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'ink', monogram: 'VL', caption: 'Aplicación web' },
    pending: ['Stack técnico específico: el CV no detalla las tecnologías de este proyecto.'],
  },
  {
    id: 'ayh-grupo',
    name: 'AYH Grupo',
    company: 'Casapp',
    kind: 'web',
    period: CASAPP_PERIOD,
    summary:
      'Aplicación web desarrollada de extremo a extremo: frontend, backend, modelado de base de datos, arquitectura y despliegues.',
    problem: 'El cliente necesitaba una aplicación web propia y su infraestructura asociada.',
    contribution: [
      'Cubrí frontend, backend, modelado de base de datos, arquitectura y despliegues.',
    ],
    technologies: [],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'olive', monogram: 'AG', caption: 'Aplicación web' },
    pending: ['Stack técnico específico: el CV no detalla las tecnologías de este proyecto.'],
  },
  {
    id: 'casapp-modules',
    name: 'Módulos sobre aplicaciones Angular y React',
    company: 'Casapp',
    kind: 'web',
    period: CASAPP_PERIOD,
    summary:
      'Construcción y mantenimiento de módulos dentro de aplicaciones Angular y React ya en producción.',
    problem:
      'Los productos existentes requerían nuevas funcionalidades sin interrumpir su operación.',
    contribution: ['Construí y mantuve módulos en aplicaciones Angular y React existentes.'],
    technologies: ['angular', 'react'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'petrol', monogram: 'MA', caption: 'Mantenimiento evolutivo' },
  },
  {
    id: 'casapp-mobile-features',
    name: 'Funcionalidades móviles: red social y tarjetas de crédito',
    company: 'Casapp',
    kind: 'mobile',
    period: CASAPP_PERIOD,
    summary:
      'Desarrollo de funcionalidades para aplicaciones móviles de red social y de gestión de tarjetas de crédito.',
    problem:
      'Los productos móviles del cliente necesitaban ampliar funcionalidades sobre bases ya existentes.',
    contribution: [
      'Desarrollé funcionalidades para una aplicación de red social y para una de gestión de tarjetas de crédito.',
    ],
    technologies: [],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'clay', monogram: 'FM', caption: 'Funcionalidades móviles' },
    pending: ['Stack técnico específico: el CV no detalla las tecnologías de estas aplicaciones.'],
  },
  {
    id: 'tresuelve',
    name: 'TResuelve',
    company: 'Infodec · cliente Claro',
    kind: 'web',
    period: INFODEC_PERIOD,
    summary:
      'Funcionalidades de frontend para el módulo T-Resuelve dentro de la aplicación Angular de Claro.',
    problem:
      'El módulo requería nuevas funcionalidades de cara al usuario dentro de una aplicación corporativa en operación.',
    contribution: ['Desarrollé funcionalidades de frontend para el módulo T-Resuelve.'],
    technologies: ['angular'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'ink', monogram: 'TR', caption: 'Módulo corporativo' },
  },
  {
    id: 'coupons-platform',
    name: 'Plataforma de cupones para e-commerce',
    company: 'Freelance',
    kind: 'web',
    period: FREELANCE_PERIOD,
    summary:
      'Plataforma web de cupones para comercio electrónico junto con su aplicación móvil.',
    problem:
      'El cliente necesitaba una plataforma de cupones accesible tanto desde web como desde dispositivos móviles.',
    contribution: [
      'Desarrollé la plataforma web con Angular, PHP y MySQL.',
      'Desarrollé la aplicación móvil con React Native.',
    ],
    technologies: ['angular', 'php', 'mysql', 'react-native'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'olive', monogram: 'PC', caption: 'Web y móvil' },
  },
  {
    id: 'victorum-web',
    name: 'Victorum — web y landings',
    company: 'Victorum Group',
    kind: 'web',
    period: VICTORUM_PERIOD,
    summary:
      'Interfaces web, páginas de aterrizaje y funcionalidades de aplicación para los productos de la compañía.',
    problem:
      'La compañía necesitaba presencia web y evolución continua de sus productos digitales.',
    contribution: [
      'Desarrollé interfaces web, landings y funcionalidades con React, Angular, JavaScript y PHP.',
      'Apoyé la gestión de bases de datos y la operación de servidores monolíticos.',
    ],
    technologies: ['react', 'angular', 'javascript', 'php'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'petrol', monogram: 'VW', caption: 'Interfaces y landings' },
  },
  {
    id: 'custos-app',
    name: 'Custos App',
    company: 'Victorum Group',
    kind: 'mobile',
    period: VICTORUM_PERIOD,
    summary:
      'Mantenimiento de la aplicación móvil publicada de la compañía.',
    problem: 'La aplicación en producción requería mantenimiento continuo.',
    contribution: ['Realicé el mantenimiento de la aplicación móvil publicada.'],
    technologies: ['google-play'],
    metrics: [{ label: 'Google Play', value: '50K+ descargas' }],
    links: [],
    featured: false,
    visual: { tone: 'clay', monogram: 'CA', caption: 'App en producción' },
    pending: ['Stack técnico específico: el CV no detalla las tecnologías de la aplicación.'],
  },
  {
    id: 'global-circuit-ops',
    name: 'Funcionalidades web/Android y reportería operativa',
    company: 'Global Circuit',
    kind: 'web',
    period: GLOBAL_CIRCUIT_PERIOD,
    summary:
      'Desarrollo de funcionalidades para aplicaciones web y Android, y generación de reportes operativos con MySQL.',
    problem:
      'La operación requería reportes fiables y ajustes continuos sobre las aplicaciones internas.',
    contribution: [
      'Desarrollé funcionalidades de aplicaciones web y Android.',
      'Generé reportes operativos con MySQL.',
    ],
    technologies: ['mysql'],
    metrics: [],
    links: [],
    featured: false,
    visual: { tone: 'ink', monogram: 'GC', caption: 'Operación y datos' },
    pending: ['Stack de las aplicaciones web y Android: no detallado en el CV.'],
  },
  {
    id: 'lead-is-retail',
    name: 'Aplicación web retail',
    company: 'Lead IS Consulting',
    kind: 'web',
    period: LEAD_IS_PERIOD,
    summary: 'Apoyo al desarrollo y mantenimiento de una aplicación web de retail basada en Angular.',
    problem: 'La aplicación en operación necesitaba soporte y mantenimiento continuos.',
    contribution: ['Apoyé el desarrollo y el mantenimiento de la aplicación.'],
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
