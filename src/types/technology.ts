import type { MonthInterval, PeriodPrecision, YearMonth } from './common';
import type { MonthsSource, UsageRole } from './experience';

/**
 * Ids are plain strings across the types: this is the shape a service payload
 * has. Authoring safety comes from the `as const satisfies` declarations in
 * `src/data/source`, which derive their own literal unions from the data
 * itself, so no identifier list is ever maintained by hand.
 */
export interface TechnologyCategoryRecord {
  readonly id: string;
  readonly label: string;
  readonly description: string;
  /** Display order on the skills page. */
  readonly order: number;
}

export interface TechnologyRecord {
  readonly id: string;
  readonly name: string;
  readonly categoryId: string;
  /** Short note shown on the technology detail panel. */
  readonly note?: string;
}

/** Resolved category, identical in shape to its record. */
export type TechnologyCategory = TechnologyCategoryRecord;

/** Resolved technology, identical in shape to its record. */
export type Technology = TechnologyRecord;

/**
 * `usage` means experience backed by declared months inside a dated role.
 * `declared` means knowledge listed in the CV with no recorded use.
 */
export type TechnologyEvidence = 'usage' | 'declared';

/**
 * Level derived from the data: declared months of primary use and how many
 * roles back them. No level is ever assigned subjectively.
 */
export type ExperienceLevel = 'core' | 'advanced' | 'intermediate' | 'foundational' | 'declared';

/**
 * One window a technology was in use in, with the months declared inside it.
 *
 * The window is the only part with dates behind it. `activeMonths` says how
 * much of that window was real use, which is why `intensity` exists: a wide
 * window with few months must not be drawn as continuous work.
 */
export interface UsageSpan {
  readonly interval: MonthInterval;
  /** Declared months inside this window. Never longer than the window. */
  readonly activeMonths: number;
  readonly role: UsageRole;
  /** `activeMonths` over the window's length, 0 to 1. */
  readonly intensity: number;
  readonly monthsSource: MonthsSource;
}

export interface TechnologyExperience {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly evidence: TechnologyEvidence;
  /** The headline magnitude: declared months of real use. */
  readonly activeMonths: number;
  /** Declared months where the technology was what the work was built with. */
  readonly primaryMonths: number;
  /** Declared months of secondary use only. */
  readonly supportingMonths: number;
  /**
   * Calendar months between first and last use, gaps excluded. This is a
   * window, not a magnitude: it is always at least `activeMonths`.
   */
  readonly spanMonths: number;
  readonly firstUse: YearMonth | null;
  readonly lastUse: YearMonth | null;
  /** Merged windows, used to draw the timeline with its real gaps. */
  readonly spans: readonly UsageSpan[];
  readonly projectCount: number;
  readonly projectIds: readonly string[];
  /** Subset of `projectIds` where the use was secondary. */
  readonly supportingProjectIds: readonly string[];
  /** How many roles declare this technology. Feeds the level. */
  readonly jobCount: number;
  /** `approximate` when any attached window is approximate. */
  readonly precision: PeriodPrecision;
  /** True while any contributing figure is still an estimate. */
  readonly hasEstimatedMonths: boolean;
  readonly level: ExperienceLevel;
  readonly note?: string;
}

export interface TechnologyCategoryGroup {
  readonly category: TechnologyCategory;
  readonly technologies: readonly TechnologyExperience[];
}

export interface ExperienceSummary {
  /** Merged role periods: the one figure that means "time employed". */
  readonly totalCalendarMonths: number;
  readonly jobCount: number;
  readonly technologiesWithUsage: number;
  readonly declaredTechnologies: number;
  readonly projectCount: number;
  readonly firstRecordedMonth: YearMonth | null;
  readonly lastRecordedMonth: YearMonth | null;
  readonly hasApproximateData: boolean;
  /** Usage figures still waiting to be confirmed. */
  readonly estimatedUsageCount: number;
  /** Month the data was last confirmed against the CV. */
  readonly asOf: YearMonth;
}
