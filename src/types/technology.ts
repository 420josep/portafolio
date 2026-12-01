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
  /** Display order on the skills page. */
  readonly order: number;
}

/**
 * Technology identifiers. Declared explicitly so that projects can only
 * reference technologies that exist, and so that the technology registry is
 * necessarily exhaustive.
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
  | 'signnow'
  | 'scrum'
  | 'design-systems'
  | 'ai-assisted-development'
  | 'cross-platform-mobile'
  | 'api-integration';

/**
 * `project` means experience backed by dated projects.
 * `declared` means knowledge listed in the CV with no verifiable period.
 */
export type TechnologyEvidence = 'project' | 'declared';

export interface TechnologyDefinition {
  readonly name: string;
  readonly category: TechnologyCategoryId;
  /** Short note shown on the technology detail panel. */
  readonly note?: string;
}

/**
 * Level derived purely from data: months of experience and project count. No
 * level is ever assigned subjectively.
 */
export type ExperienceLevel = 'core' | 'advanced' | 'intermediate' | 'foundational' | 'declared';

export interface TechnologyExperience {
  readonly id: TechnologyId;
  readonly name: string;
  readonly category: TechnologyCategoryId;
  readonly evidence: TechnologyEvidence;
  /** Unique calendar months: merged intervals, with no double counting. */
  readonly calendarMonths: number;
  /** Calendar months where the technology was what the project was built with. */
  readonly primaryMonths: number;
  /** Calendar months covered only by secondary use. */
  readonly supportingMonths: number;
  /** Sum of months per project. Measures effort, not calendar time. */
  readonly effortMonths: number;
  readonly firstUse: YearMonth | null;
  readonly lastUse: YearMonth | null;
  /** Merged usage spans, used to draw the timeline with its real gaps. */
  readonly intervals: readonly MonthInterval[];
  readonly projectCount: number;
  readonly projectIds: readonly string[];
  /** Subset of `projectIds` where the use was secondary. */
  readonly supportingProjectIds: readonly string[];
  /** `approximate` when any attached period is approximate. */
  readonly precision: PeriodPrecision;
  readonly level: ExperienceLevel;
  readonly note?: string;
}

export interface TechnologyCategoryGroup {
  readonly category: TechnologyCategory;
  readonly technologies: readonly TechnologyExperience[];
  /** Highest primary month count in the group, used to scale the bars. */
  readonly maxCalendarMonths: number;
}

export interface ExperienceSummary {
  /** Unique calendar months covered by every project. */
  readonly totalCalendarMonths: number;
  readonly technologiesWithProjects: number;
  readonly declaredTechnologies: number;
  readonly projectCount: number;
  readonly firstRecordedMonth: YearMonth | null;
  readonly lastRecordedMonth: YearMonth | null;
  readonly hasApproximateData: boolean;
}
