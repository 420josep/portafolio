import { isYearMonth, toMonthIndex } from '@/utils/year-month';

/**
 * Runtime validation for the portfolio payload.
 *
 * It exists because the data is authored to look like a service response: the
 * types use plain string ids, so `tsc` can no longer prove that a reference
 * resolves, and it never could prove the arithmetic rules (a period inside its
 * role, declared months inside their window).
 *
 * It returns issues and never throws. A validator that throws inside a render
 * turns a bad field into a blank page, which is worse than a wrong number.
 */
export interface ValidationIssue {
  /** Where the problem is, as a path into the payload. */
  readonly path: string;
  readonly code: string;
  readonly message: string;
}

interface Interval {
  readonly start: number;
  readonly end: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function readArray(value: unknown, key: string): readonly unknown[] {
  if (!isRecord(value)) {
    return [];
  }

  const field = value[key];

  return Array.isArray(field) ? field : [];
}

/** Resolves a period into month indexes, or returns null when it is malformed. */
function readInterval(
  value: unknown,
  path: string,
  asOf: string,
  issues: ValidationIssue[],
): Interval | null {
  if (!isRecord(value)) {
    issues.push({ path, code: 'period-missing', message: 'Period is missing or not an object.' });

    return null;
  }

  const { start, end, precision } = value;

  if (typeof start !== 'string' || !isYearMonth(start)) {
    issues.push({
      path: `${path}.start`,
      code: 'period-start-invalid',
      message: `Expected a YYYY-MM date, received ${JSON.stringify(start)}.`,
    });

    return null;
  }

  const resolvedEnd = end === 'present' ? asOf : end;

  if (typeof resolvedEnd !== 'string' || !isYearMonth(resolvedEnd)) {
    issues.push({
      path: `${path}.end`,
      code: 'period-end-invalid',
      message: `Expected a YYYY-MM date or "present", received ${JSON.stringify(end)}.`,
    });

    return null;
  }

  if (precision !== 'exact' && precision !== 'approximate') {
    issues.push({
      path: `${path}.precision`,
      code: 'period-precision-invalid',
      message: `Expected "exact" or "approximate", received ${JSON.stringify(precision)}.`,
    });
  }

  const interval = { start: toMonthIndex(start), end: toMonthIndex(resolvedEnd) };

  if (interval.end < interval.start) {
    issues.push({
      path,
      code: 'period-inverted',
      message: `Period ends (${resolvedEnd}) before it starts (${start}).`,
    });

    return null;
  }

  return interval;
}

function overlaps(a: Interval, b: Interval): boolean {
  return a.start <= b.end && b.start <= a.end;
}

function contains(outer: Interval, inner: Interval): boolean {
  return inner.start >= outer.start && inner.end <= outer.end;
}

/** Unique calendar months a set of windows covers, overlaps counted once. */
function mergedLength(intervals: readonly Interval[]): number {
  const sorted = [...intervals].sort((a, b) => a.start - b.start);
  let total = 0;
  let reach = -Infinity;

  for (const interval of sorted) {
    const from = Math.max(interval.start, reach + 1);

    if (interval.end >= from) {
      total += interval.end - from + 1;
      reach = interval.end;
    }
  }

  return total;
}

function checkUniqueIds(
  items: readonly unknown[],
  collection: string,
  issues: ValidationIssue[],
): Map<string, number> {
  const seen = new Map<string, number>();

  items.forEach((item, index) => {
    const id = isRecord(item) ? item['id'] : undefined;

    if (!isNonEmptyString(id)) {
      issues.push({
        path: `${collection}[${index}].id`,
        code: 'id-missing',
        message: 'Every record needs a non-empty string id.',
      });

      return;
    }

    if (seen.has(id)) {
      issues.push({
        path: `${collection}[${index}].id`,
        code: 'id-duplicated',
        message: `Id "${id}" is already used by ${collection}[${String(seen.get(id))}].`,
      });

      return;
    }

    seen.set(id, index);
  });

  return seen;
}

export function validatePortfolioPayload(value: unknown): readonly ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  if (!isRecord(value)) {
    return [{ path: '', code: 'payload-invalid', message: 'Payload is not an object.' }];
  }

  const asOf = value['asOf'];

  if (typeof asOf !== 'string' || !isYearMonth(asOf)) {
    return [
      {
        path: 'asOf',
        code: 'as-of-invalid',
        message: `Expected a YYYY-MM date, received ${JSON.stringify(asOf)}.`,
      },
    ];
  }

  const categories = readArray(value, 'technologyCategories');
  const technologies = readArray(value, 'technologies');
  const jobs = readArray(value, 'jobs');
  const projects = readArray(value, 'projects');

  const categoryIds = checkUniqueIds(categories, 'technologyCategories', issues);
  const technologyIds = checkUniqueIds(technologies, 'technologies', issues);
  const jobIds = checkUniqueIds(jobs, 'jobs', issues);

  checkUniqueIds(projects, 'projects', issues);

  const orders = new Set<number>();

  categories.forEach((category, index) => {
    const order = isRecord(category) ? category['order'] : undefined;

    if (typeof order !== 'number' || !Number.isInteger(order)) {
      issues.push({
        path: `technologyCategories[${index}].order`,
        code: 'order-invalid',
        message: 'Category order must be an integer.',
      });

      return;
    }

    if (orders.has(order)) {
      issues.push({
        path: `technologyCategories[${index}].order`,
        code: 'order-duplicated',
        message: `Order ${String(order)} is already taken, so the display order is ambiguous.`,
      });
    }

    orders.add(order);
  });

  technologies.forEach((technology, index) => {
    const categoryId = isRecord(technology) ? technology['categoryId'] : undefined;

    if (typeof categoryId !== 'string' || !categoryIds.has(categoryId)) {
      issues.push({
        path: `technologies[${index}].categoryId`,
        code: 'category-unknown',
        message: `No category with id ${JSON.stringify(categoryId)}.`,
      });
    }

    if (!isNonEmptyString(isRecord(technology) ? technology['name'] : undefined)) {
      issues.push({
        path: `technologies[${index}].name`,
        code: 'name-missing',
        message: 'Every technology needs a display name.',
      });
    }
  });

  const jobIntervals = new Map<string, Interval>();
  const declaredByTechnology = new Map<string, number>();
  const windowsByTechnology = new Map<string, Interval[]>();

  jobs.forEach((job, index) => {
    if (!isRecord(job)) {
      return;
    }

    const interval = readInterval(job['period'], `jobs[${index}].period`, asOf, issues);

    if (interval && isNonEmptyString(job['id'])) {
      jobIntervals.set(job['id'], interval);
    }

    if (!isNonEmptyString(job['company']) || !isNonEmptyString(job['role'])) {
      issues.push({
        path: `jobs[${index}]`,
        code: 'job-incomplete',
        message: 'Every job needs a company and a role.',
      });
    }

    if (readArray(job, 'highlights').length === 0) {
      issues.push({
        path: `jobs[${index}].highlights`,
        code: 'job-highlights-missing',
        message: 'Every job needs at least one highlight.',
      });
    }

    const jobInterval = interval;
    /*
     * Windows already claimed by each technology inside this role. A technology
     * may hold several records when each one dates itself and they do not
     * overlap — four months of React on one product and one on another are two
     * facts, not a duplicate. An undated record claims the whole role, so there
     * can only ever be one of those.
     */
    const claimedByTechnology = new Map<string, Interval[]>();
    const undatedTechnologies = new Set<string>();

    readArray(job, 'technologyUsage').forEach((record, position) => {
      const path = `jobs[${index}].technologyUsage[${String(position)}]`;

      if (!isRecord(record)) {
        issues.push({ path, code: 'usage-invalid', message: 'Usage must be an object.' });

        return;
      }

      const technologyId = record['technologyId'];

      if (typeof technologyId !== 'string' || !technologyIds.has(technologyId)) {
        issues.push({
          path: `${path}.technologyId`,
          code: 'technology-unknown',
          message: `No technology with id ${JSON.stringify(technologyId)}.`,
        });

        return;
      }

      const role = record['role'];

      if (role !== 'primary' && role !== 'supporting') {
        issues.push({
          path: `${path}.role`,
          code: 'usage-role-invalid',
          message: `Expected "primary" or "supporting", received ${JSON.stringify(role)}.`,
        });
      }

      const source = record['monthsSource'];

      if (source !== 'declared' && source !== 'estimated') {
        issues.push({
          path: `${path}.monthsSource`,
          code: 'usage-source-invalid',
          message: `Expected "declared" or "estimated", received ${JSON.stringify(source)}.`,
        });
      }

      /*
       * The window a figure is measured against: its own period when it states
       * one, otherwise the whole role. This is the rule that makes declared
       * months defensible — 40 months cannot be claimed inside a 34-month role.
       */
      let window = jobInterval;
      const dated = record['period'] !== undefined;

      if (dated) {
        const own = readInterval(record['period'], `${path}.period`, asOf, issues);

        if (own && jobInterval && !contains(jobInterval, own)) {
          issues.push({
            path: `${path}.period`,
            code: 'usage-outside-job',
            message: 'A usage period must sit inside the period of its role.',
          });
        }

        window = own ?? jobInterval;
      }

      const claimed = claimedByTechnology.get(technologyId) ?? [];

      if (!dated && (undatedTechnologies.has(technologyId) || claimed.length > 0)) {
        issues.push({
          path: `${path}.technologyId`,
          code: 'usage-duplicated',
          message: `"${technologyId}" already has a record in this role; an undated one must be the only one.`,
        });
      } else if (dated && undatedTechnologies.has(technologyId)) {
        issues.push({
          path: `${path}.technologyId`,
          code: 'usage-duplicated',
          message: `"${technologyId}" already claims the whole role, so it cannot also claim a period of it.`,
        });
      } else if (window && claimed.some((other) => overlaps(other, window))) {
        issues.push({
          path: `${path}.period`,
          code: 'usage-periods-overlap',
          message: `Two records for "${technologyId}" cover the same months of this role.`,
        });
      }

      if (dated) {
        if (window) {
          claimedByTechnology.set(technologyId, [...claimed, window]);
        }
      } else {
        undatedTechnologies.add(technologyId);
      }

      const months = record['months'];

      if (typeof months !== 'number' || !Number.isInteger(months) || months < 1) {
        issues.push({
          path: `${path}.months`,
          code: 'usage-months-invalid',
          message: `Declared months must be an integer of at least 1, received ${JSON.stringify(months)}.`,
        });

        return;
      }

      if (window && months > window.end - window.start + 1) {
        issues.push({
          path: `${path}.months`,
          code: 'usage-months-exceed-window',
          message: `${String(months)} declared months do not fit in a window of ${String(window.end - window.start + 1)}.`,
        });
      }

      const total = (declaredByTechnology.get(technologyId) ?? 0) + months;

      declaredByTechnology.set(technologyId, total);

      if (window) {
        windowsByTechnology.set(technologyId, [
          ...(windowsByTechnology.get(technologyId) ?? []),
          window,
        ]);
      }
    });
  });

  for (const [technologyId, total] of declaredByTechnology) {
    const windows = windowsByTechnology.get(technologyId) ?? [];
    const available = mergedLength(windows);

    if (total > available) {
      issues.push({
        path: `technologies[${technologyId}]`,
        code: 'usage-total-exceeds-calendar',
        message: `${String(total)} declared months across roles exceed the ${String(available)} calendar months those roles cover.`,
      });
    }
  }

  projects.forEach((project, index) => {
    if (!isRecord(project)) {
      return;
    }

    const path = `projects[${index}]`;
    const jobId = project['jobId'];
    const hasJob = typeof jobId === 'string';

    if (hasJob && !jobIds.has(jobId)) {
      issues.push({
        path: `${path}.jobId`,
        code: 'job-unknown',
        message: `No job with id ${JSON.stringify(jobId)}.`,
      });
    }

    if (!hasJob && project['period'] === undefined) {
      issues.push({
        path,
        code: 'project-undated',
        message: 'A project needs a jobId to inherit dates from, or a period of its own.',
      });
    }

    if (project['period'] !== undefined) {
      const own = readInterval(project['period'], `${path}.period`, asOf, issues);
      const jobInterval = hasJob ? jobIntervals.get(jobId) : undefined;

      if (own && jobInterval && !contains(jobInterval, own)) {
        issues.push({
          path: `${path}.period`,
          code: 'project-outside-job',
          message: 'A project period must sit inside the period of the role it belongs to.',
        });
      }
    }

    const primary = readArray(project, 'technologies');
    const supporting = readArray(project, 'supportingTechnologies');

    for (const [key, list] of [
      ['technologies', primary],
      ['supportingTechnologies', supporting],
    ] as const) {
      list.forEach((id, position) => {
        if (typeof id !== 'string' || !technologyIds.has(id)) {
          issues.push({
            path: `${path}.${key}[${String(position)}]`,
            code: 'technology-unknown',
            message: `No technology with id ${JSON.stringify(id)}.`,
          });
        }
      });
    }

    const both = supporting.filter((id) => primary.includes(id));

    if (both.length > 0) {
      issues.push({
        path: `${path}.supportingTechnologies`,
        code: 'technology-primary-and-supporting',
        message: `Listed as primary and supporting at once: ${both.join(', ')}.`,
      });
    }

    if (primary.length === 0 && readArray(project, 'pending').length === 0) {
      issues.push({
        path: `${path}.pending`,
        code: 'stack-gap-unrecorded',
        message: 'A project with no known stack must record the gap in `pending`.',
      });
    }

    for (const key of ['summary', 'problem'] as const) {
      if (!isNonEmptyString(project[key])) {
        issues.push({
          path: `${path}.${key}`,
          code: 'description-missing',
          message: `Every project needs a ${key}.`,
        });
      }
    }

    if (readArray(project, 'contribution').length === 0) {
      issues.push({
        path: `${path}.contribution`,
        code: 'contribution-missing',
        message: 'Every project needs at least one contribution.',
      });
    }

    readArray(project, 'metrics').forEach((metric, position) => {
      const metricPath = `${path}.metrics[${String(position)}]`;

      if (!isRecord(metric) || !isNonEmptyString(metric['label'])) {
        issues.push({
          path: metricPath,
          code: 'metric-invalid',
          message: 'Every metric needs a label.',
        });

        return;
      }

      const kind = metric['kind'];

      if (kind !== 'downloads' && kind !== 'count' && kind !== 'text') {
        issues.push({
          path: `${metricPath}.kind`,
          code: 'metric-kind-invalid',
          message: `Expected "downloads", "count" or "text", received ${JSON.stringify(kind)}.`,
        });

        return;
      }

      if (kind === 'text') {
        if (!isNonEmptyString(metric['text'])) {
          issues.push({
            path: `${metricPath}.text`,
            code: 'metric-text-missing',
            message: 'A text metric needs its `text`.',
          });
        }

        return;
      }

      const amount = metric['amount'];

      if (typeof amount !== 'number' || !Number.isInteger(amount) || amount <= 0) {
        issues.push({
          path: `${metricPath}.amount`,
          code: 'metric-amount-invalid',
          message: `A ${kind} metric needs a positive integer amount.`,
        });
      }
    });
  });

  return issues;
}
