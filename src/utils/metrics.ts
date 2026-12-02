import type { Project, ProjectMetric } from '@/types';

import { formatApproximateCount } from './format';

export interface DownloadTotal {
  readonly total: number;
  /** True when any contributing figure is a published floor, so the sum is one too. */
  readonly approximate: boolean;
  readonly projectCount: number;
}

function downloadMetricOf(project: Project): ProjectMetric | undefined {
  return project.metrics.find((metric) => metric.kind === 'downloads');
}

/**
 * Combined download count across the catalog.
 *
 * Store listings publish floors ("10K+"), so adding them yields a lower bound,
 * never an exact figure. The `+` is carried through for exactly that reason.
 */
export function sumDownloads(projects: readonly Project[]): DownloadTotal {
  let total = 0;
  let approximate = false;
  let projectCount = 0;

  for (const project of projects) {
    const metric = downloadMetricOf(project);

    if (!metric?.amount) {
      continue;
    }

    total += metric.amount;
    approximate = approximate || metric.approximate === true;
    projectCount += 1;
  }

  return { total, approximate, projectCount };
}

export function formatDownloadTotal(projects: readonly Project[]): string {
  const { total, approximate } = sumDownloads(projects);

  return formatApproximateCount(total, approximate);
}

/** Per-app breakdown behind the combined figure, highest first. */
export function describeDownloads(projects: readonly Project[]): string {
  return projects
    .flatMap((project) => {
      const metric = downloadMetricOf(project);

      return metric?.amount ? [{ name: project.name, metric, amount: metric.amount }] : [];
    })
    .sort((a, b) => b.amount - a.amount || a.name.localeCompare(b.name, 'en'))
    .map(
      (entry) => `${entry.name} ${formatApproximateCount(entry.amount, entry.metric.approximate)}`,
    )
    .join(', ');
}
