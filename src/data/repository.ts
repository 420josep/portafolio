import type {
  Job,
  JobRecord,
  Profile,
  Project,
  ProjectRecord,
  ResolvedUsage,
  Technology,
  TechnologyCategory,
  TechnologyCategoryRecord,
  TechnologyRecord,
  YearMonth,
} from '@/types';
import { resolvePeriod } from '@/utils/experience';
import { sortProjectsByRecency } from '@/utils/project-order';

import { JOBS } from './source/jobs';
import { DATA_AS_OF } from './source/meta';
import { PROFILE } from './source/profile';
import { PROJECTS } from './source/projects';
import { TECHNOLOGY_CATEGORIES } from './source/technology-categories';
import { TECHNOLOGIES } from './source/technologies';
import { validatePortfolioPayload } from './validate';

/**
 * The data exactly as it is authored, and exactly as a service would send it:
 * plain records, string ids, JSON-serializable throughout.
 */
export interface PortfolioPayload {
  readonly asOf: YearMonth;
  readonly technologyCategories: readonly TechnologyCategoryRecord[];
  readonly technologies: readonly TechnologyRecord[];
  readonly jobs: readonly JobRecord[];
  readonly projects: readonly ProjectRecord[];
  readonly profile: Profile;
}

/** The payload with every cross-reference resolved, ready for the engine. */
export interface PortfolioData {
  readonly asOf: YearMonth;
  readonly technologyCategories: readonly TechnologyCategory[];
  readonly technologies: readonly Technology[];
  readonly jobs: readonly Job[];
  /** Flattened declared use, which is the engine's only input. */
  readonly usage: readonly ResolvedUsage[];
  /** Every project, most recent first. */
  readonly projects: readonly Project[];
  readonly featuredProjects: readonly Project[];
  /** Client and employer work, which is what the project showcase lists. */
  readonly commercialProjects: readonly Project[];
  readonly profile: Profile;
}

/** The authored payload. Replaced by a `fetch` response the day this is a service. */
export const PORTFOLIO_PAYLOAD: PortfolioPayload = {
  asOf: DATA_AS_OF,
  technologyCategories: TECHNOLOGY_CATEGORIES,
  technologies: TECHNOLOGIES,
  jobs: JOBS,
  projects: PROJECTS,
  profile: PROFILE,
};

function derivePeriod(record: ProjectRecord, job: Job | undefined) {
  if (record.period) {
    return record.period;
  }

  if (!job) {
    throw new Error(`Project "${record.id}" has neither a period nor a job to inherit one from.`);
  }

  // The dates are real, but attributing the whole role to one project is not:
  // that is what `approximate` records, and why the engine merges intervals.
  return {
    ...job.period,
    precision: 'approximate',
    note: `Derived from my role at ${job.company}; the CV does not date individual projects.`,
  } as const;
}

/**
 * Flattens declared use into the records the engine measures.
 *
 * Roles are the measurement spine: they carry exact dates and the months I
 * declare against them. Work outside a role — non-commercial projects — has no
 * usage to declare, so its whole period counts, marked as an estimate.
 */
function resolveUsage(
  jobs: readonly Job[],
  projects: readonly Project[],
  asOf: YearMonth,
): readonly ResolvedUsage[] {
  const usage: ResolvedUsage[] = [];

  for (const job of jobs) {
    const jobProjects = projects.filter((project) => project.jobId === job.id);

    for (const record of job.technologyUsage) {
      const period = record.period ?? job.period;

      usage.push({
        technologyId: record.technologyId,
        jobId: job.id,
        projectIds: jobProjects
          .filter(
            (project) =>
              project.technologies.includes(record.technologyId) ||
              (project.supportingTechnologies ?? []).includes(record.technologyId),
          )
          .map((project) => project.id),
        role: record.role,
        months: record.months,
        window: resolvePeriod(period, asOf),
        monthsSource: record.monthsSource,
        precision: period.precision,
        note: record.note,
      });
    }
  }

  for (const project of projects) {
    if (project.jobId !== undefined) {
      continue;
    }

    const window = resolvePeriod(project.period, asOf);

    if (project.technologyUsage) {
      for (const record of project.technologyUsage) {
        usage.push({
          technologyId: record.technologyId,
          jobId: null,
          projectIds: [project.id],
          role: record.role,
          months: record.months,
          window: record.period ? resolvePeriod(record.period, asOf) : window,
          monthsSource: record.monthsSource,
          precision: (record.period ?? project.period).precision,
          note: record.note,
        });
      }

      continue;
    }

    // Nothing declared: count the whole period and say it is an estimate.
    const months = window.end - window.start + 1;

    for (const [role, ids] of [
      ['primary', project.technologies],
      ['supporting', project.supportingTechnologies ?? []],
    ] as const) {
      for (const technologyId of ids) {
        usage.push({
          technologyId,
          jobId: null,
          projectIds: [project.id],
          role,
          months,
          window,
          monthsSource: 'estimated',
          precision: project.period.precision,
        });
      }
    }
  }

  return usage;
}

/**
 * Resolves the payload into the shape the app consumes. Pure, so the module
 * path and a future `fetch` path share everything but the transport.
 */
export function resolvePortfolioData(payload: PortfolioPayload): PortfolioData {
  const projectIdsByJob = new Map<string, string[]>();

  for (const project of payload.projects) {
    if (project.jobId === undefined) {
      continue;
    }

    const ids = projectIdsByJob.get(project.jobId) ?? [];

    ids.push(project.id);
    projectIdsByJob.set(project.jobId, ids);
  }

  const jobs: readonly Job[] = payload.jobs.map((job) => ({
    ...job,
    projectIds: projectIdsByJob.get(job.id) ?? [],
  }));

  const jobsById = new Map(jobs.map((job) => [job.id, job]));

  const projects = sortProjectsByRecency(
    payload.projects.map((record): Project => {
      const job = record.jobId === undefined ? undefined : jobsById.get(record.jobId);

      return {
        ...record,
        company: record.companyLabel ?? job?.company ?? '',
        period: derivePeriod(record, job),
      };
    }),
    {
      // Keeps each employer's work together instead of interleaving it.
      roleStarts: new Map(jobs.map((job) => [job.id, job.period.start])),
    },
  );

  return {
    asOf: payload.asOf,
    technologyCategories: payload.technologyCategories,
    technologies: payload.technologies,
    jobs,
    usage: resolveUsage(jobs, projects, payload.asOf),
    projects,
    featuredProjects: projects.filter((project) => project.featured),
    commercialProjects: projects.filter((project) => project.context !== 'non-commercial'),
    profile: payload.profile,
  };
}

let cached: PortfolioData | undefined;

/**
 * The single entry point to the portfolio data. Everything else reads from
 * here, so turning the modules into a service call touches this file only.
 */
export function loadPortfolioData(): PortfolioData {
  if (!cached) {
    if (import.meta.env.DEV) {
      const issues = validatePortfolioPayload(PORTFOLIO_PAYLOAD);

      if (issues.length > 0) {
        console.error('[portfolio] invalid data', issues);
      }
    }

    cached = resolvePortfolioData(PORTFOLIO_PAYLOAD);
  }

  return cached;
}
