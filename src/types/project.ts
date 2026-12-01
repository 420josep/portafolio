import type { Period } from './common';
import type { TechnologyId } from './technology';

export type ProjectKind = 'mobile' | 'web' | 'library' | 'infrastructure' | 'integration';

export type ProjectLinkKind = 'store' | 'repository' | 'package' | 'site';

export interface ProjectLink {
  readonly label: string;
  readonly href: string;
  readonly kind: ProjectLinkKind;
}

/** Dato cuantitativo tomado literalmente del CV. Nunca se estima ni se redondea. */
export interface ProjectMetric {
  readonly label: string;
  readonly value: string;
}

/**
 * Composición visual del proyecto. El portafolio no usa capturas falsas: cada
 * proyecto se representa con una composición tipográfica generada con CSS.
 */
export interface ProjectVisual {
  readonly tone: 'petrol' | 'olive' | 'clay' | 'ink';
  readonly monogram: string;
  readonly caption: string;
}

export interface Project {
  readonly id: string;
  readonly name: string;
  /** Empresa o contexto en el que se desarrolló. */
  readonly company: string;
  readonly kind: ProjectKind;
  readonly period: Period;
  readonly summary: string;
  /** Problema que resuelve el proyecto, según lo descrito en el CV. */
  readonly problem: string;
  /** Aportaciones propias, en primera persona implícita. */
  readonly contribution: readonly string[];
  readonly technologies: readonly TechnologyId[];
  readonly metrics: readonly ProjectMetric[];
  readonly links: readonly ProjectLink[];
  readonly featured: boolean;
  readonly visual: ProjectVisual;
  /** Información pendiente de confirmar o completar. */
  readonly pending?: readonly string[];
}
