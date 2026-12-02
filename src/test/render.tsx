import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router';

import { AppRoutes } from '@/App';

/**
 * Mounts the real application at a route, with its real data: same route tree,
 * same layout, same lazy pages. Tests then read what a visitor reads.
 *
 * Pages load lazily, so always await something from the page itself
 * (`await screen.findBy…`) before asserting.
 */
export function renderApp(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

/** Text of a stat tile, found by the label next to it. */
export function statValue(label: string): string {
  const term = [...document.querySelectorAll('dt')].find(
    (node) => node.textContent?.trim() === label,
  );

  return term?.nextElementSibling?.textContent?.trim() ?? '';
}

/** The skills table row for a technology, by its visible name. */
export function technologyRow(name: string): HTMLElement {
  const row = [...document.querySelectorAll('li')].find((node) =>
    [...node.querySelectorAll('span')].some((span) => span.textContent?.trim() === name),
  );

  if (!row) {
    throw new Error(`No skills row for "${name}".`);
  }

  return row;
}
