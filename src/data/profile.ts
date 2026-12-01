import type { Profile } from '@/types';

/**
 * Perfil profesional. Todo el contenido proviene del CV; los canales de
 * contacto cuya URL no aparece en el documento quedan marcados como `pending`
 * para completarlos sin tocar la interfaz.
 */
export const PROFILE: Profile = {
  name: 'J. Sebastián Palacio',
  title: 'Fullstack Developer',
  specialties: ['Frontend & Mobile Specialist', 'React · React Native · TypeScript'],
  location: 'Cali, Colombia',
  availability: 'Abierto a oportunidades remotas en LATAM',
  summary: [
    'Desarrollador fullstack con más de 7 años de experiencia profesional construyendo aplicaciones web, productos móviles y servicios de backend.',
    'Especializado en frontend y desarrollo móvil multiplataforma con React, React Native y TypeScript, con experiencia complementaria en arquitectura de backend, APIs, bases de datos, infraestructura cloud y despliegues de aplicaciones.',
    'He contribuido a aplicaciones comerciales publicadas en Google Play con un alcance combinado de más de 100K descargas en Dropi App, junto con otros productos que superan las 10K. Desarrollé un design system en React Native reutilizable, adoptado por el equipo de desarrollo móvil.',
    'Trabajo con flujos de desarrollo asistido por IA manteniendo la dirección técnica y la responsabilidad de la implementación.',
  ],
  valueProposition:
    'Convierto operaciones complejas —bodega, devoluciones, integración con transportadoras— en productos móviles y web que un equipo puede sostener: componentes reutilizables, APIs integradas y entornos de desarrollo reproducibles.',
  focusAreas: [
    {
      title: 'Producto móvil multiplataforma',
      description:
        'React Native y TypeScript desde la primera versión hasta la publicación en tiendas, con componentes compartidos entre aplicaciones.',
    },
    {
      title: 'Arquitectura de frontend',
      description:
        'Microfrontends, design systems y decisiones de estructura que permiten crecer sin duplicar interfaz.',
    },
    {
      title: 'Backend e integraciones',
      description:
        'APIs REST, autenticación OAuth con proveedores externos, microservicios y mensajería asíncrona.',
    },
    {
      title: 'Infraestructura y despliegues',
      description:
        'Entornos con Docker Compose, despliegues en Google Cloud Platform y migraciones entre proveedores cloud.',
    },
  ],
  contact: [
    {
      id: 'email',
      label: 'Correo',
      value: 'joan.palacio@correounivalle.edu.co',
      href: 'mailto:joan.palacio@correounivalle.edu.co',
      status: 'available',
    },
    {
      id: 'phone',
      label: 'Teléfono',
      value: '+57 318 896 3462',
      href: 'tel:+573188963462',
      status: 'available',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/420josep',
      href: 'https://github.com/420josep',
      status: 'available',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'Perfil disponible',
      href: null,
      status: 'pending',
    },
    {
      id: 'location',
      label: 'Ubicación',
      value: 'Cali, Colombia',
      href: null,
      status: 'available',
    },
  ],
  education: [
    {
      id: 'univalle-tecnologia',
      qualification: 'Tecnólogo en Sistemas de Información',
      institution: 'Universidad del Valle',
      period: { start: '2019-01', end: '2022-12', precision: 'approximate', note: 'El CV indica los años 2019–2022 sin precisar meses.' },
      location: 'Cali, Colombia',
    },
    {
      id: 'univalle-ingenieria',
      qualification: 'Ingeniería de Sistemas',
      institution: 'Universidad del Valle',
      period: { start: '2011-01', end: '2014-12', precision: 'approximate', note: 'El CV indica los años 2011–2014 sin precisar meses.' },
      location: 'Cali, Colombia',
      note: 'Siete semestres completados.',
    },
  ],
  certifications: [
    { id: 'claude-code-in-action', name: 'Claude Code in Action', issuer: 'Anthropic', verificationUrl: null },
    {
      id: 'react-avanzado',
      name: 'React Avanzado: Fullstack Next.js, Apollo, MongoDB y GraphQL',
      issuer: 'Udemy',
      verificationUrl: null,
    },
    { id: 'css-hackerrank', name: 'CSS Skills Certification', issuer: 'HackerRank', verificationUrl: null },
  ],
  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'B1 — Intermedio', note: 'En progreso hacia B2.' },
  ],
};
