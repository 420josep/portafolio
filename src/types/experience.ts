import type { Period } from './common';

export interface WorkExperience {
  readonly id: string;
  readonly company: string;
  readonly role: string;
  readonly period: Period;
  readonly location?: string;
  readonly highlights: readonly string[];
  /** Proyectos del catálogo asociados a este puesto. */
  readonly projectIds: readonly string[];
}
