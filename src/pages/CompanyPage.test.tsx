import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderApp } from '@/test/render';

async function openCompany(slug: string, name: RegExp) {
  renderApp(`/work/${slug}`);

  return screen.findByRole('heading', { level: 1, name });
}

function projectNames(): string[] {
  return screen
    .getAllByRole('heading', { level: 3 })
    .map((heading) => heading.textContent?.trim() ?? '');
}

/**
 * A company page with the real CV data.
 *
 * What matters here is the order: the page exists to show one employer's work
 * from the most recent backwards, and the home page's ordering cannot do that
 * because every project of a role shares the role's start date.
 */
describe('company page', () => {
  it('lists an employer’s projects from the most recent to the oldest', async () => {
    await openCompany('dropi', /^Dropi$/);

    // Most recently worked on first, so the three jobs that ran until the role
    // ended lead, and the 2024 migration closes the page.
    expect(projectNames()).toEqual([
      'Dropi-stack',
      'Logistics microservices',
      'Service monitor',
      'Ecom Scanner',
      '@dropi/react-native-design-system',
      'Dropi web platform — logistics modules',
      'Carrier integration for returns',
      'Ecom-web',
      'Dropi App',
      'Estrellas MVP migration from AWS to Google Cloud Platform',
    ]);
  });

  it('states the role, the years and how much work there is', async () => {
    await openCompany('dropi', /^Dropi$/);

    expect(screen.getByText(/Fullstack & Mobile Developer, 2024 — 2026/)).toBeInTheDocument();
    expect(screen.getByText(/10 projects over 2 years 10 months/)).toBeInTheDocument();
  });

  it('keeps two roles at the same employer apart', async () => {
    await openCompany('freelance', /^Freelance$/);

    const roles = screen
      .getAllByRole('heading', { level: 2 })
      .map((heading) => heading.textContent?.trim());

    // Both stretches are Fullstack Developer, six years apart, so the count is
    // what proves they were not merged into one block.
    expect(roles.filter((role) => role === 'Fullstack Developer')).toHaveLength(2);
    expect(
      screen.getByText(/Fullstack Developer across 2 roles, 2026 — present, 2020/),
    ).toBeInTheDocument();
    expect(projectNames()).toEqual(['VAF Legal and AYH Grupo — independent evolution', 'TuVale']);
  });

  it('points every bar on the timeline at a project on the page', async () => {
    await openCompany('casapp', /^Casapp$/);

    const bars = screen.getAllByRole('link').filter((link) => {
      const href = link.getAttribute('href') ?? '';

      return href.startsWith('#project-');
    });

    expect(bars).toHaveLength(5);

    for (const bar of bars) {
      const id = (bar.getAttribute('href') ?? '').slice(1);

      expect(document.getElementById(id)).not.toBeNull();
    }
  });

  it('draws no timeline for a company with a single project', async () => {
    await openCompany('infodec', /^Infodec$/);

    expect(screen.queryByRole('navigation', { name: /projects by date/i })).toBeNull();
    expect(projectNames()).toEqual(['TResuelve']);
  });

  it('offers the other companies, since the menu does not', async () => {
    await openCompany('infodec', /^Infodec$/);

    const others = screen.getByRole('region', { name: 'Other companies' });

    expect(others).toBeInTheDocument();
    expect(others.textContent).toContain('Dropi');
    expect(others.textContent).not.toContain('Infodec');
  });

  it('answers an unknown company with the not-found page', async () => {
    renderApp('/work/nope');

    expect(await screen.findByRole('heading', { name: /does not exist/i })).toBeInTheDocument();
  });
});
