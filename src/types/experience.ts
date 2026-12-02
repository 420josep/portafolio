import type { MonthInterval, Period, PeriodPrecision } from './common';

/**
 * `primary` is what the work was actually built with; `supporting` is a module
 * maintained, a fix made or a one-off integration. Both are real use, but a
 * technology touched occasionally over years must not outrank a daily one.
 */
export type UsageRole = 'primary' | 'supporting';

/**
 * `declared` means I stated the figure myself; `estimated` means it was seeded
 * from the role's length and is still waiting to be confirmed. The distinction
 * is published, so a number never looks more certain than it is.
 */
export type MonthsSource = 'declared' | 'estimated';

/**
 * How much a technology was actually used inside a role.
 *
 * `months` is the magnitude and the role's period is the window: being employed
 * somewhere for two years does not mean two years of every tool on the stack.
 * A `period` narrower than the role's can be declared when the dates are known,
 * which is what lets the timeline stop guessing.
 */
export interface TechnologyUsageRecord {
  readonly technologyId: string;
  /** Months of real use. A positive integer, never longer than its window. */
  readonly months: number;
  readonly role: UsageRole;
  readonly monthsSource: MonthsSource;
  /** Narrower than the owner's period, when the dates are known. */
  readonly period?: Period;
  readonly note?: string;
}

export interface JobRecord {
  readonly id: string;
  readonly company: string;
  readonly role: string;
  readonly period: Period;
  readonly location?: string;
  readonly highlights: readonly string[];
  /** Declared use of each technology during this role. */
  readonly technologyUsage: readonly TechnologyUsageRecord[];
}

/**
 * Job with its derived fields filled in. `projectIds` is computed from each
 * project's `jobId`, so the link between a role and its projects is declared
 * in one direction only.
 */
export interface Job extends JobRecord {
  readonly projectIds: readonly string[];
}

/**
 * One declared use with its magnitude and its window kept apart. This is what
 * the experience engine consumes, and the only thing it consumes.
 */
export interface ResolvedUsage {
  readonly technologyId: string;
  /** `null` for work outside a role, such as non-commercial projects. */
  readonly jobId: string | null;
  /** Projects of that role whose stack includes the technology. */
  readonly projectIds: readonly string[];
  readonly role: UsageRole;
  /** How much: declared months of use. */
  readonly months: number;
  /** When: the dates the use is bounded by, not filled by. */
  readonly window: MonthInterval;
  readonly monthsSource: MonthsSource;
  readonly precision: PeriodPrecision;
  readonly note?: string;
}
