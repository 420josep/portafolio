import { describe, expect, it } from 'vitest';

import { isTheme, oppositeTheme, resolveInitialTheme } from './theme';

describe('isTheme', () => {
  it('accepts only the two supported themes', () => {
    expect(isTheme('light')).toBe(true);
    expect(isTheme('dark')).toBe(true);
    expect(isTheme('sepia')).toBe(false);
    expect(isTheme(null)).toBe(false);
  });
});

describe('resolveInitialTheme', () => {
  it('prefers an explicit stored choice over the system setting', () => {
    expect(resolveInitialTheme('light', true)).toBe('light');
    expect(resolveInitialTheme('dark', false)).toBe('dark');
  });

  it('falls back to the system setting with no stored choice', () => {
    expect(resolveInitialTheme(null, true)).toBe('dark');
    expect(resolveInitialTheme(null, false)).toBe('light');
  });

  it('ignores a corrupted stored value', () => {
    expect(resolveInitialTheme('nonsense', true)).toBe('dark');
    expect(resolveInitialTheme('', false)).toBe('light');
  });
});

describe('oppositeTheme', () => {
  it('flips the theme', () => {
    expect(oppositeTheme('light')).toBe('dark');
    expect(oppositeTheme('dark')).toBe('light');
  });
});
