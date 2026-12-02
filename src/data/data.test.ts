import { describe, expect, it } from 'vitest';

import { currentYearMonth } from '@/utils';

import {
  COMMERCIAL_PROJECTS,
  JOBS,
  PORTFOLIO_PAYLOAD,
  PROJECTS,
  validatePortfolioPayload,
} from '.';
import { DATA_AS_OF } from './source/meta';

/**
 * Integrity of the real payload.
 *
 * What the pages show is asserted where it is shown, in the page tests. What is
 * left here is what no page can reveal: whether the data itself is coherent.
 */
describe('portfolio data', () => {
  /**
   * The payload is authored with plain string ids so it matches what a service
   * would send, which means the compiler cannot prove a reference resolves or
   * that declared months fit their window. This is the rule set that does.
   */
  it('satisfies every integrity rule', () => {
    expect(validatePortfolioPayload(PORTFOLIO_PAYLOAD)).toEqual([]);
  });

  it('would report a figure that does not fit the role it belongs to', () => {
    const broken = JSON.parse(JSON.stringify(PORTFOLIO_PAYLOAD)) as {
      jobs: { technologyUsage: { months: number }[] }[];
    };
    const usage = broken.jobs[0]?.technologyUsage[0];

    if (usage) {
      usage.months = 500;
    }

    const issues = validatePortfolioPayload(broken);

    expect(issues.map((issue) => issue.code)).toContain('usage-months-exceed-window');
    expect(issues[0]?.path).toBe('jobs[0].technologyUsage[0].months');
  });

  it('stays JSON-serializable, which is what a service would send', () => {
    expect(JSON.parse(JSON.stringify(PORTFOLIO_PAYLOAD))).toEqual(PORTFOLIO_PAYLOAD);
  });

  /**
   * Every fact is declared once. A project names its role and inherits its
   * dates, so the reverse link is derived and cannot drift out of step.
   */
  it('attaches every commercial project to exactly one role', () => {
    const referenced = JOBS.flatMap((job) => job.projectIds);

    expect(new Set(referenced).size).toBe(referenced.length);
    expect([...referenced].sort()).toEqual([...COMMERCIAL_PROJECTS.map((p) => p.id)].sort());
  });

  it('keeps non-commercial work out of the showcase but inside the catalog', () => {
    const ownWork = PROJECTS.filter((project) => project.context === 'non-commercial');

    expect(ownWork.length).toBeGreaterThan(0);
    // It appears in the showcase, but never counts as professional time.
    expect(COMMERCIAL_PROJECTS.length).toBe(PROJECTS.length - ownWork.length);
    expect(ownWork.every((project) => project.jobId === undefined)).toBe(true);
  });

  it('records the gap whenever a project stack is unknown', () => {
    for (const project of PROJECTS) {
      if (project.technologies.length === 0) {
        expect(project.pending?.length ?? 0).toBeGreaterThan(0);
      }
    }
  });

  /**
   * Open-ended periods resolve against this month rather than the clock, so the
   * site does not change its figures on its own. It is only valid while it
   * covers the data and has actually passed.
   */
  it('is confirmed up to a month that covers the data and has already passed', () => {
    const ends = [...JOBS, ...PROJECTS]
      .map((item) => (item.period.end === 'present' ? DATA_AS_OF : item.period.end))
      .sort();

    expect(DATA_AS_OF >= (ends.at(-1) ?? DATA_AS_OF)).toBe(true);
    expect(DATA_AS_OF <= currentYearMonth()).toBe(true);
  });
});
