import { fireEvent, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderApp, statValue, technologyRow } from '@/test/render';

async function openSkills() {
  renderApp('/skills');

  return screen.findByRole('heading', { name: /months declared per role/i });
}

/**
 * The skills page with the real CV data.
 *
 * The case that matters is Angular: it was listed in six roles, so the page
 * used to credit it the whole 85 months those roles span, when the real work
 * was a module here and there. Everything here reads what a visitor reads.
 */
describe('skills page', () => {
  it('reports time employed from the roles, not from the technologies', async () => {
    await openSkills();

    // Aug 2015 – Dec 2026 across every role. Adding up the per-technology
    // months would give a far larger number, which is exactly why it is not
    // how this figure is produced.
    expect(statValue('Time employed')).toBe('9 years 6 months');
    expect(statValue('Documented range')).toBe('Aug 2015 — Dec 2026');
    expect(statValue('Declared knowledge')).toBe('3');
  });

  it('shows a technology used occasionally as a few months inside a wide window', async () => {
    await openSkills();

    const row = technologyRow('Angular');
    const bar = within(row).getByRole('img');

    // 39 declared months inside the 90 its seven roles span.
    expect(bar).toHaveAttribute(
      'aria-label',
      '3 years 3 months of declared use within a 7 years 6 months window',
    );
    expect(row.textContent).toContain('3 years 3 months');
  });

  it('shows a technology used daily as continuous work', async () => {
    await openSkills();

    // Used throughout the one role it belongs to, so there is no window to
    // report separately: the declared months and the window are the same.
    const row = technologyRow('PostgreSQL');

    expect(within(row).getByRole('img')).toHaveAttribute(
      'aria-label',
      '2 years 4 months of declared use',
    );
  });

  it('never claims more months than the window a technology sits in', async () => {
    await openSkills();

    const labels = screen
      .getAllByRole('img')
      .map((node) => node.getAttribute('aria-label') ?? '')
      .filter((label) => label.includes('within a'));

    expect(labels.length).toBeGreaterThan(0);

    for (const label of labels) {
      const [used, window] = label.split(' within a ');
      const months = (value: string) => {
        const years = /(\d+) year/.exec(value)?.[1] ?? '0';
        const rest = /(\d+) month/.exec(value)?.[1] ?? '0';

        return Number(years) * 12 + Number(rest);
      };

      expect(months(used ?? '')).toBeLessThanOrEqual(months(window ?? ''));
    }
  });

  it('separates the window from the use in the timeline', async () => {
    await openSkills();

    const heading = screen.getByRole('heading', { name: /when each technology was in use/i });
    const section = heading.closest('section');
    const labels = [...(section?.querySelectorAll('[role="img"]') ?? [])].map(
      (node) => node.getAttribute('aria-label') ?? '',
    );

    // Every technology with recorded use gets a row: nothing is cut off.
    expect(labels.length).toBeGreaterThan(30);
    // A range containing gaps is never described as one continuous stretch.
    expect(labels.some((label) => label.includes('separate periods between'))).toBe(true);
    expect(labels.find((label) => label.startsWith('Laravel'))).toBe(
      'Laravel: 4 years 7 months of declared use across 4 separate periods between Aug 2015 — Oct 2026.',
    );
  });

  it('keeps knowledge it never used commercially out of the measured figures', async () => {
    await openSkills();

    const row = technologyRow('GraphQL');

    expect(row.textContent).toContain('No commercial use recorded');
    expect(row.textContent).toContain('Declared');
    expect(within(row).queryByRole('img')).toBeNull();
  });

  it('marks the figures that are still estimates', async () => {
    await openSkills();

    // Its Casapp and Victorum months were never stated, so the figure is
    // seeded rather than declared and has to say so.
    const row = technologyRow('Angular');

    expect(row.textContent).toContain('estimated');
    expect(screen.getByText(/usage figures are still estimates/i)).toBeInTheDocument();
  });

  it('opens a technology to show where the months come from', async () => {
    await openSkills();

    const row = technologyRow('Angular');

    fireEvent.click(within(row).getByRole('button'));

    const detail = row.querySelector('[id]:not([hidden])');

    expect(row.textContent).toContain('Aug 2015 — Oct 2026');
    expect(row.textContent).toContain('TResuelve');
    expect(row.textContent).toContain('Xplod stores retail application');
    // Supporting work is named as such rather than counted as the main stack.
    expect(row.textContent).toContain('supporting');
    expect(detail).not.toBeNull();
  });

  it('filters the list by search term', async () => {
    await openSkills();

    fireEvent.change(screen.getByLabelText(/search technology/i), {
      target: { value: 'postgres' },
    });

    expect(screen.getByText((_, node) => node?.textContent === '1 result')).toBeInTheDocument();
    expect(technologyRow('PostgreSQL')).toBeInTheDocument();
    expect(() => technologyRow('Angular')).toThrow();
  });

  it('drops declared knowledge when the visitor asks for measured use only', async () => {
    await openSkills();

    expect(technologyRow('GraphQL')).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText(/include declared knowledge/i));

    expect(() => technologyRow('GraphQL')).toThrow();
    expect(technologyRow('React Native')).toBeInTheDocument();
  });

  it('filters the list by category', async () => {
    await openSkills();

    fireEvent.click(screen.getByRole('button', { name: 'Databases and messaging' }));

    expect(technologyRow('PostgreSQL')).toBeInTheDocument();
    expect(() => technologyRow('React Native')).toThrow();
  });
});
