import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

import '@testing-library/jest-dom/vitest';

/*
 * Browser APIs jsdom does not ship but the page mounts against. Without them
 * the layout throws before a single assertion runs, so these are the minimum
 * needed to render the real pages rather than a stripped-down version.
 */

if (!window.matchMedia) {
  window.matchMedia = (query: string): MediaQueryList =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      addListener: () => undefined,
      removeListener: () => undefined,
      dispatchEvent: () => false,
    }) as unknown as MediaQueryList;
}

// Reveal-on-scroll animations observe their own elements. Reporting everything
// as visible is what a test wants: the content is asserted, not the animation.
class TestIntersectionObserver implements IntersectionObserver {
  readonly root = null;
  readonly rootMargin = '';
  readonly thresholds: readonly number[] = [];
  readonly callback: IntersectionObserverCallback;

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback;
  }

  observe(target: Element): void {
    this.callback([{ isIntersecting: true, target } as unknown as IntersectionObserverEntry], this);
  }

  unobserve(): void {}
  disconnect(): void {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

window.IntersectionObserver ??= TestIntersectionObserver as unknown as typeof IntersectionObserver;

// jsdom has no layout, so scrolling is a no-op rather than an error.
window.scrollTo = () => undefined;

/*
 * Without `globals: true` in the Vitest config, Testing Library does not
 * register its own cleanup, so each render would stack on the previous DOM and
 * every query would find duplicates.
 */
afterEach(() => {
  cleanup();
});
