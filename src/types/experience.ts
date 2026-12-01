import type { Period } from './common';

export interface WorkExperience {
  readonly id: string;
  readonly company: string;
  readonly role: string;
  readonly period: Period;
  readonly location?: string;
  readonly highlights: readonly string[];
  /** Catalog projects attached to this role. */
  readonly projectIds: readonly string[];
}
