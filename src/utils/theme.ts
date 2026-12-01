export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'portfolio-theme';

/** Browser UI colour per theme, mirrored into the theme-color meta tag. */
export const THEME_COLORS: Record<Theme, string> = {
  light: '#f1ede4',
  dark: '#121617',
};

export function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark';
}

/**
 * Picks the starting theme: an explicit stored choice wins, otherwise the
 * system preference decides. Kept as a pure function so the rule is testable
 * without a DOM.
 */
export function resolveInitialTheme(stored: string | null, prefersDark: boolean): Theme {
  if (isTheme(stored)) {
    return stored;
  }

  return prefersDark ? 'dark' : 'light';
}

export function oppositeTheme(theme: Theme): Theme {
  return theme === 'dark' ? 'light' : 'dark';
}
