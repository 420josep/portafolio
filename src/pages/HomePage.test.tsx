import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { COMMERCIAL_PROJECTS, JOBS, PROFILE, TECHNOLOGIES } from '@/data';
import { renderApp, statValue } from '@/test/render';

/**
 * The home page with the real CV data, read the way a visitor reads it.
 *
 * These assertions are the published claims: if a figure here is wrong, the
 * portfolio is lying to whoever is looking at it.
 */
describe('home page', () => {
  it('opens with the headline figures of the real CV', async () => {
    renderApp('/');

    await screen.findByRole('heading', { level: 1 });

    // Aug 2015 – Dec 2026 across every role, overlaps counted once.
    expect(statValue('Recorded experience')).toBe('9 years 6 months');
    expect(statValue('Documented projects')).toBe(String(COMMERCIAL_PROJECTS.length));
    expect(statValue('Teams and clients')).toBe(String(JOBS.length));
    // The five published Google Play figures added up, kept as a floor.
    expect(statValue('Combined app downloads')).toBe('175K+');
  });

  it('shows the published apps with the download figures their stores state', async () => {
    renderApp('/');

    const scanner = await screen.findByRole('heading', { name: 'Ecom Scanner' });
    const card = scanner.closest('article') ?? scanner.parentElement;

    expect(card).not.toBeNull();
    expect(card?.textContent).toContain('5K+ downloads');

    const dropi = screen.getByRole('heading', { name: 'Dropi App' });

    expect((dropi.closest('article') ?? dropi.parentElement)?.textContent).toContain(
      '100K+ downloads',
    );
  });

  it('ranks the primary stack by the months actually declared', async () => {
    renderApp('/');

    const heading = await screen.findByRole('heading', { name: 'Primary stack' });
    const section = heading.closest('section');

    expect(section).not.toBeNull();

    const names = [...(section?.querySelectorAll('li') ?? [])].map(
      (row) => row.querySelector('span:nth-of-type(2)')?.textContent?.trim() ?? '',
    );

    expect(names[0]).toBe('React Native');
    /*
     * Angular is the case the ranking exists for: it appears in seven roles and
     * spans more calendar than anything else on this list, but it was only ever
     * a module at a time, so declared months put it behind the tools that were
     * the day-to-day work.
     */
    for (const daily of ['React Native', 'TypeScript', 'JavaScript (ES6+)', 'Laravel']) {
      expect(names.indexOf(daily)).toBeLessThan(names.indexOf('Angular'));
    }

    // Next.js is counted inside React; React Native stays its own entry.
    expect(names).toContain('React (React/Next.js)');
    expect(names).not.toContain('Next.js');
    expect(names.indexOf('React (React/Next.js)')).not.toBe(names.indexOf('React Native'));

    // PHP never appeared on its own: the framework was always Laravel.
    expect(names).not.toContain('PHP');

    // The databases belong on a fullstack list.
    expect(names).toContain('PostgreSQL');
    expect(names).toContain('MongoDB');
    expect(names).toContain('MySQL');
    // The primary stack is tools and languages. Practices keep their own
    // section rather than competing with what they were practised with.
    const practices = TECHNOLOGIES.filter(
      (technology) => technology.categoryId === 'practices',
    ).map((technology) => technology.name);

    expect(practices.length).toBeGreaterThan(0);

    for (const practice of practices) {
      expect(names).not.toContain(practice);
    }
  });

  it('lists every role with the dates the CV states', async () => {
    renderApp('/');

    const heading = await screen.findByRole('heading', { name: /experience/i });
    const section = heading.closest('section');
    const text = section?.textContent ?? '';

    for (const job of JOBS) {
      expect(text).toContain(job.company);
      expect(text).toContain(job.role);
    }

    expect(text).toContain('Jan 2024');
    expect(text).toContain('Oct 2026');
  });

  it('publishes a Person schema built from the measured stack', async () => {
    renderApp('/');

    await screen.findByRole('heading', { level: 1 });

    const script = document.getElementById('person-structured-data');
    const payload = JSON.parse(script?.textContent ?? '{}') as {
      name?: string;
      knowsAbout?: string[];
    };

    expect(payload.name).toBe(PROFILE.name);
    expect(payload.knowsAbout).toHaveLength(8);
    expect(payload.knowsAbout).toContain('React Native');
  });

  it('navigates to the skills page from the header', async () => {
    renderApp('/');

    await screen.findByRole('heading', { level: 1 });

    const link = screen
      .getAllByRole('link')
      .find((node) => node.getAttribute('href')?.endsWith('/skills') ?? false);

    expect(link).toBeDefined();

    fireEvent.click(link as HTMLElement);

    // The skills page is a lazy chunk, so give the import room under load.
    expect(
      await screen.findByRole('heading', { name: /months declared per role/i }, { timeout: 5000 }),
    ).toBeInTheDocument();
  });
});
