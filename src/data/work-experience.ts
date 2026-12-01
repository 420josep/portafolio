import type { WorkExperience } from '@/types';

/**
 * Experiencia profesional tal como aparece en el CV. Las fechas son literales
 * del documento y por eso se marcan como `exact`.
 */
export const WORK_EXPERIENCE: readonly WorkExperience[] = [
  {
    id: 'dropi',
    company: 'Dropi',
    role: 'Fullstack & Mobile Developer',
    period: { start: '2024-01', end: '2026-10', precision: 'exact' },
    highlights: [
      'Lideré la evolución de Ecom Scanner en su segunda y tercera versión con React Native y TypeScript.',
      'Desarrollé la primera versión de Dropi App adaptando la aplicación móvil existente de Estrellas.app a los requerimientos de negocio de Dropi.',
      'Construí flujos de escaneo de códigos de barras, operación de bodega, gestión de devoluciones y guías de envío integrados con múltiples proveedores logísticos.',
      'Diseñé e implementé Ecom-web, un microfrontend en React para la operación de bodega con portátiles y lectores de códigos de barras.',
      'Creé y publiqué @dropi/react-native-design-system, adoptado por el equipo móvil en las aplicaciones de la compañía.',
      'Implementé mejoras de frontend y backend con Angular y Laravel en la plataforma web, sobre los módulos logísticos de guías de reposición.',
      'Integré TCC, Coordinadora e Interrapidísimo en el flujo de devoluciones mediante APIs REST con autenticación OAuth.',
      'Desarrollé microservicios de logística con implementación asistida por Claude Code, integrando Go, RabbitMQ y el ecosistema Laravel existente.',
      'Construí Dropi-stack, un entorno con Docker Compose que orquesta más de diez servicios internos.',
      'Participé en la migración de AWS a Google Cloud Platform, con configuración de infraestructura y despliegues.',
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
      'aws-to-gcp-migration',
    ],
  },
  {
    id: 'dreamcode-soft',
    company: 'Dreamcode Soft',
    role: 'Mobile & Fullstack Developer',
    period: { start: '2023-10', end: '2023-12', precision: 'exact' },
    highlights: [
      'Diseñé y desarrollé la aplicación móvil inicial de Estrellas.app con React Native y TypeScript.',
      'Desarrollé de forma autónoma su backend con Node.js, Express y MongoDB, incluyendo modelado de datos, APIs e integraciones.',
      'Integré la aplicación con los servicios logísticos de Dropi para los flujos de fulfillment existentes.',
      'Configuré la infraestructura de backend y los despliegues en Google Cloud Platform.',
      'Entregué la versión inicial del producto, publicada posteriormente en Google Play.',
    ],
    projectIds: ['estrellas-app'],
  },
  {
    id: 'casapp',
    company: 'Casapp',
    role: 'Fullstack Developer',
    period: { start: '2021-11', end: '2023-07', precision: 'exact' },
    highlights: [
      'Desarrollé la aplicación móvil CrediRebaja desde cero con React Native.',
      'Desarrollé las aplicaciones web de VAF Legal y AYH Grupo cubriendo frontend, backend, modelado de base de datos, arquitectura y despliegues.',
      'Construí y mantuve módulos en aplicaciones Angular y React existentes.',
      'Desarrollé funcionalidades para aplicaciones móviles de red social y de gestión de tarjetas de crédito.',
    ],
    projectIds: ['credirebaja-app', 'vaf-legal', 'ayh-grupo', 'casapp-modules', 'casapp-mobile-features'],
  },
  {
    id: 'infodec',
    company: 'Infodec',
    role: 'Frontend Consultant',
    period: { start: '2021-08', end: '2021-10', precision: 'exact' },
    highlights: [
      'Desarrollé funcionalidades de frontend para el módulo T-Resuelve dentro de la aplicación Angular de Claro.',
    ],
    projectIds: ['tresuelve'],
  },
  {
    id: 'freelance',
    company: 'Freelance',
    role: 'Fullstack Developer',
    period: { start: '2020-02', end: '2020-12', precision: 'exact' },
    highlights: [
      'Desarrollé una plataforma de cupones para e-commerce con Angular, PHP y MySQL, junto con su aplicación móvil en React Native.',
    ],
    projectIds: ['coupons-platform'],
  },
  {
    id: 'victorum-group',
    company: 'Victorum Group',
    role: 'Fullstack Developer',
    period: { start: '2019-01', end: '2019-11', precision: 'exact' },
    highlights: [
      'Desarrollé interfaces web, landings y funcionalidades de aplicación con React, Angular, JavaScript y PHP.',
      'Apoyé la gestión de bases de datos, el mantenimiento de aplicaciones móviles y la operación de servidores monolíticos.',
    ],
    projectIds: ['victorum-web', 'custos-app'],
  },
  {
    id: 'global-circuit',
    company: 'Global Circuit',
    role: 'Support Engineer & Data Analyst',
    period: { start: '2016-09', end: '2018-03', precision: 'exact' },
    highlights: [
      'Desarrollé funcionalidades para aplicaciones web y Android, y generé reportes operativos con MySQL.',
    ],
    projectIds: ['global-circuit-ops'],
  },
  {
    id: 'lead-is-consulting',
    company: 'Lead IS Consulting',
    role: 'Support Engineer',
    period: { start: '2015-08', end: '2015-12', precision: 'exact' },
    highlights: [
      'Apoyé el desarrollo y el mantenimiento de una aplicación web de retail basada en Angular.',
    ],
    projectIds: ['lead-is-retail'],
  },
];
