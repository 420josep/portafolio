import type { MonthInterval, PeriodPrecision, YearMonth } from './common';

export type TechnologyCategoryId =
  | 'languages'
  | 'frontend'
  | 'frameworks'
  | 'backend'
  | 'databases'
  | 'devops'
  | 'tools'
  | 'practices';

export interface TechnologyCategory {
  readonly id: TechnologyCategoryId;
  readonly label: string;
  readonly description: string;
  /** Orden de aparición en la página de skills. */
  readonly order: number;
}

/**
 * Identificadores de tecnología. Se declaran de forma explícita para que los
 * proyectos solo puedan referenciar tecnologías existentes y para que el
 * registro de tecnologías sea obligatoriamente exhaustivo.
 */
export type TechnologyId =
  | 'typescript'
  | 'javascript'
  | 'php'
  | 'go'
  | 'html5'
  | 'css3'
  | 'microfrontends'
  | 'frontend-architecture'
  | 'react'
  | 'react-native'
  | 'expo'
  | 'nextjs'
  | 'angular'
  | 'express'
  | 'laravel'
  | 'apollo-server'
  | 'apollo-client'
  | 'nodejs'
  | 'rest-apis'
  | 'graphql'
  | 'microservices'
  | 'oauth'
  | 'mongodb'
  | 'mysql'
  | 'postgresql'
  | 'redis'
  | 'rabbitmq'
  | 'gcp'
  | 'aws'
  | 'docker'
  | 'docker-compose'
  | 'cicd'
  | 'git'
  | 'claude-code'
  | 'npm'
  | 'google-play'
  | 'scrum'
  | 'design-systems'
  | 'ai-assisted-development'
  | 'cross-platform-mobile'
  | 'api-integration';

/**
 * `project` indica experiencia respaldada por proyectos con fechas.
 * `declared` indica conocimiento declarado en el CV sin periodo verificable.
 */
export type TechnologyEvidence = 'project' | 'declared';

export interface TechnologyDefinition {
  readonly name: string;
  readonly category: TechnologyCategoryId;
  /** Nota corta visible en la ficha de la tecnología. */
  readonly note?: string;
}

/**
 * Nivel derivado exclusivamente de datos: meses de experiencia y número de
 * proyectos. No existe ningún nivel asignado de forma subjetiva.
 */
export type ExperienceLevel = 'core' | 'advanced' | 'intermediate' | 'foundational' | 'declared';

export interface TechnologyExperience {
  readonly id: TechnologyId;
  readonly name: string;
  readonly category: TechnologyCategoryId;
  readonly evidence: TechnologyEvidence;
  /** Meses de calendario únicos: unión de intervalos, sin duplicar solapamientos. */
  readonly calendarMonths: number;
  /** Suma de meses por proyecto. Mide esfuerzo acumulado, no tiempo de calendario. */
  readonly effortMonths: number;
  readonly firstUse: YearMonth | null;
  readonly lastUse: YearMonth | null;
  /** Tramos de uso ya unidos, para dibujar la evolución con sus huecos reales. */
  readonly intervals: readonly MonthInterval[];
  readonly projectCount: number;
  readonly projectIds: readonly string[];
  /** `approximate` si algún periodo asociado es aproximado. */
  readonly precision: PeriodPrecision;
  readonly level: ExperienceLevel;
  readonly note?: string;
}

export interface TechnologyCategoryGroup {
  readonly category: TechnologyCategory;
  readonly technologies: readonly TechnologyExperience[];
  /** Mayor número de meses del grupo, usado para escalar las barras. */
  readonly maxCalendarMonths: number;
}

export interface ExperienceSummary {
  /** Meses de calendario únicos cubiertos por todos los proyectos. */
  readonly totalCalendarMonths: number;
  readonly technologiesWithProjects: number;
  readonly declaredTechnologies: number;
  readonly projectCount: number;
  readonly firstRecordedMonth: YearMonth | null;
  readonly lastRecordedMonth: YearMonth | null;
  readonly hasApproximateData: boolean;
}
