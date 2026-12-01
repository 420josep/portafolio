import type { Period } from './common';
import type { TechnologyId } from './technology';

export type ProjectKind = 'mobile' | 'web' | 'library' | 'infrastructure' | 'integration';

/**
 * `academic` marks work done outside a client or employer. It still counts
 * towards technology experience, but it is kept out of the project showcase so
 * nothing reads as a commercial product when it is not.
 */
export type ProjectContext = 'commercial' | 'academic';

export type ProjectLinkKind = 'store' | 'repository' | 'package' | 'site';

export interface ProjectLink {
  readonly label: string;
  readonly href: string;
  readonly kind: ProjectLinkKind;
}

/** Quantitative figure taken literally from the CV. Never estimated or rounded. */
export interface ProjectMetric {
  readonly label: string;
  readonly value: string;
}

/**
 * Visual composition for the project. The portfolio uses no fake screenshots:
 * each project is represented by a typographic composition built with CSS.
 */
export interface ProjectVisual {
  readonly tone: 'petrol' | 'olive' | 'clay' | 'ink';
  readonly monogram: string;
  readonly caption: string;
}

export interface Project {
  readonly id: string;
  readonly name: string;
  /** Company or context the work was done in. */
  readonly company: string;
  readonly kind: ProjectKind;
  /** Defaults to `commercial` when omitted. */
  readonly context?: ProjectContext;
  readonly period: Period;
  readonly summary: string;
  /** Problem the project solves, as described in the CV. */
  readonly problem: string;
  /** My own contributions. */
  readonly contribution: readonly string[];
  /** Technologies the project was actually built with. */
  readonly technologies: readonly TechnologyId[];
  /**
   * Technologies touched in a secondary capacity: specific fixes, maintenance
   * of an existing module or a one-off integration. They still count as real
   * usage, but they do not describe what the project was built with.
   */
  readonly supportingTechnologies?: readonly TechnologyId[];
  readonly metrics: readonly ProjectMetric[];
  readonly links: readonly ProjectLink[];
  readonly featured: boolean;
  readonly visual: ProjectVisual;
  /** Information still to be confirmed or completed. */
  readonly pending?: readonly string[];
}
