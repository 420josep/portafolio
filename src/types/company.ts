import type { Job } from './experience';
import type { Project } from './project';

/**
 * One role at a company, with the work done during it.
 *
 * A company is not the same thing as a role: I was freelance in 2020 and again
 * from 2026, which is one company name and two unrelated stretches of work.
 * Keeping the roles apart is what stops the page from drawing a single span
 * across the six years in between.
 */
export interface CompanyRole {
  readonly job: Job;
  /** This role's projects, most recently worked on first. */
  readonly projects: readonly Project[];
}

/**
 * Every role held at one company, derived from the jobs rather than authored.
 * Companies with no projects are not represented: there would be no page.
 */
export interface Company {
  /** URL segment, derived from the name. */
  readonly slug: string;
  readonly name: string;
  /** Most recent role first. */
  readonly roles: readonly CompanyRole[];
  readonly projectCount: number;
}
