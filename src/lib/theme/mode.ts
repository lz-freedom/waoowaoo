import type { ThemeMode } from '@/types/theme'

export const THEME_STORAGE_KEY = 'ivibemovie-theme-mode'

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === 'dark' || value === 'light'
}

export function resolveSystemTheme(prefersDark: boolean): ThemeMode {
  return prefersDark ? 'dark' : 'light'
}

export function toggleThemeMode(theme: ThemeMode): ThemeMode {
  return theme === 'dark' ? 'light' : 'dark'
}

export function resolveThemeMode(params: {
  storedTheme: unknown
  prefersDark: boolean | null
  fallback?: ThemeMode
}): ThemeMode {
  const { storedTheme, prefersDark, fallback = 'dark' } = params
  if (isThemeMode(storedTheme)) {
    return storedTheme
  }
  if (prefersDark === true || prefersDark === false) {
    return resolveSystemTheme(prefersDark)
  }
  return fallback
}
