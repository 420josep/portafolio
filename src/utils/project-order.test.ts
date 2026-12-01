import { describe, expect, it } from 'vitest';

import type { Period, Project } from '@/types';

import { sortProjectsByRecency } from './project-order';

const project = (id: string, start: string, end: string): Project => ({
  id,
  name: id,
  company: 'Fixture',
  kind: 'web',
  period: { start, end, precision: 'exact' } as Period,
  summary: 'Test summary.',
  problem: 'Test problem.',
  contribution: [],
  technologies: [],
  metrics: [],
  links: [],
  featured: false,
  visual: { tone: 'ink', monogram: 'FX', caption: 'Fixture' },
});

describe('sortProjectsByRecency', () => {
  it('puts the most recently finished project first', () => {
    const sorted = sortProjectsByRecency([
      project('old', '2015-08', '2015-12'),
      project('recent', '2024-01', '2026-10'),
      project('middle', '2021-11', '2023-07'),
    ]);

    expect(sorted.map((item) => item.id)).toEqual(['recent', 'middle', 'old']);
  });

  it('breaks a tie on the end date with the start date', () => {
    const sorted = sortProjectsByRecency([
      project('shorter', '2024-06', '2024-12'),
      project('longer', '2023-01', '2024-12'),
    ]);

    expect(sorted.map((item) => item.id)).toEqual(['shorter', 'longer']);
  });

  it('resolves an open period against the reference month', () => {
    const open = project('open', '2026-01', '2026-01');
    const sorted = sortProjectsByRecency(
      [project('closed', '2020-01', '2026-11'), { ...open, period: { ...open.period, end: 'present' } }],
      '2026-12',
    );

    expect(sorted[0]?.id).toBe('open');
  });

  it('does not mutate the input', () => {
    const input = [project('a', '2015-01', '2015-06'), project('b', '2024-01', '2024-06')];
    sortProjectsByRecency(input);

    expect(input[0]?.id).toBe('a');
  });
});
