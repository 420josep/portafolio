import type { Period } from './common';
import type { TechnologyUsageRecord } from './experience';

export type ProjectKind = 'mobile' | 'web' | 'library' | 'infrastructure' | 'integration';

/**
 * `non-commercial` marks work done outside a client or employer: my own
 * projects and anything built to learn. It still counts towards technology
 * experience, because the practice is real, but it is kept out of the project
 * showcase so nothing reads as a commercial product when it is not.
 */
export type ProjectContext = 'commercial' | 'non-commercial';

export type ProjectLinkKind = 'store' | 'repository' | 'package' | 'site';

export interface ProjectLink {
  readonly label: string;
  readonly href: string;
  readonly kind: ProjectLinkKind;
}

/**
 * Quantitative figure taken literally from the CV. Never estimated or rounded.
 *
 * `downloads` and `count` carry a number so totals can be derived instead of
 * being summed by hand somewhere else; `text` is for figures that are not a
 * quantity, such as "Company mobile team".
 */
export type ProjectMetricKind = 'downloads' | 'count' | 'text';

export interface ProjectMetric {
  readonly label: string;
  readonly kind: ProjectMetricKind;
  /** Required unless `kind` is `text`. A published floor, so `5000` reads `5K+`. */
  readonly amount?: number;
  /** True when the published figure is a floor (`5K+` rather than exactly 5000). */
  readonly approximate?: boolean;
  /** Required when `kind` is `text`. */
  readonly text?: string;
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

/**
 * Project as authored. `jobId` is the single edge between a project and the
 * role it belongs to: the period and the company label are resolved from the
 * job, so employer dates are declared exactly once.
 */
export interface ProjectRecord {
  readonly id: string;
  readonly name: string;
  /** Role this project belongs to. Absent only for non-commercial work. */
  readonly jobId?: string;
  /** Overrides the job's company name when the project needs a richer label. */
  readonly companyLabel?: string;
  readonly kind: ProjectKind;
  /** Defaults to `commercial` when omitted. */
  readonly context?: ProjectContext;
  /** Narrower than the job's period. Inherits the job's period when omitted. */
  readonly period?: Period;
  readonly summary: string;
  /** Problem the project solves, as described in the CV. */
  readonly problem: string;
  /** My own contributions. */
  readonly contribution: readonly string[];
  /** Technologies the project was actually built with. */
  readonly technologies: readonly string[];
  /**
   * Technologies touched in a secondary capacity: specific fixes, maintenance
   * of an existing module or a one-off integration. They still count as real
   * usage, but they do not describe what the project was built with.
   */
  readonly supportingTechnologies?: readonly string[];
  readonly metrics: readonly ProjectMetric[];
  readonly links: readonly ProjectLink[];
  readonly featured: boolean;
  readonly visual: ProjectVisual;
  /**
   * Declared use for work with no role behind it. A project belonging to a job
   * takes its figures from that job instead, so this is only read when
   * `jobId` is absent; without it, the project's whole period is counted and
   * marked as an estimate.
   */
  readonly technologyUsage?: readonly TechnologyUsageRecord[];
  /** Information still to be confirmed or completed. */
  readonly pending?: readonly string[];
}

/**
 * Project with its job-derived fields filled in. This is what every component
 * receives, which is why `company` and `period` are not optional here.
 */
export interface Project extends ProjectRecord {
  readonly company: string;
  readonly period: Period;
}
