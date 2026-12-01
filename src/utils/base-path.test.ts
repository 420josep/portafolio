import { afterEach, describe, expect, it, vi } from 'vitest';

import { withBase } from './base-path';

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('withBase', () => {
  it('keeps paths untouched when the site is served from the domain root', () => {
    vi.stubEnv('BASE_URL', '/');

    expect(withBase('/#contact')).toBe('/#contact');
    expect(withBase('/')).toBe('/');
  });

  it('prefixes the repository segment on GitHub project pages', () => {
    vi.stubEnv('BASE_URL', '/portafolio/');

    expect(withBase('/#contact')).toBe('/portafolio/#contact');
    expect(withBase('/#projects')).toBe('/portafolio/#projects');
    expect(withBase('/')).toBe('/portafolio/');
  });

  it('accepts a base without a trailing slash and a path without a leading one', () => {
    vi.stubEnv('BASE_URL', '/portafolio');

    expect(withBase('#about')).toBe('/portafolio/#about');
  });
});
