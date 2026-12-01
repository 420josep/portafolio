import { useCallback, useEffect, useState } from 'react';

import {
  THEME_COLORS,
  THEME_STORAGE_KEY,
  isTheme,
  oppositeTheme,
  resolveInitialTheme,
  type Theme,
} from '@/utils/theme';

const DARK_QUERY = '(prefers-color-scheme: dark)';

function readStoredTheme(): string | null {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    // Private browsing can deny storage; the system preference still applies.
    return null;
  }
}

function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  document.head
    .querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    ?.setAttribute('content', THEME_COLORS[theme]);
}

export interface ThemeState {
  readonly theme: Theme;
  readonly toggle: () => void;
}

/**
 * Reads the theme the boot script already applied, keeps it in sync with the
 * document and persists an explicit choice. While the visitor has not chosen,
 * the site keeps following the system setting.
 */
export function useTheme(): ThemeState {
  const [theme, setTheme] = useState<Theme>(() => {
    const applied = document.documentElement.dataset.theme;

    return isTheme(applied)
      ? applied
      : resolveInitialTheme(readStoredTheme(), window.matchMedia(DARK_QUERY).matches);
  });

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const query = window.matchMedia(DARK_QUERY);

    const onChange = (event: MediaQueryListEvent): void => {
      if (isTheme(readStoredTheme())) {
        return;
      }

      setTheme(event.matches ? 'dark' : 'light');
    };

    query.addEventListener('change', onChange);

    return () => {
      query.removeEventListener('change', onChange);
    };
  }, []);

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next = oppositeTheme(current);

      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Not being able to persist is not a reason to block the change.
      }

      return next;
    });
  }, []);

  return { theme, toggle };
}
