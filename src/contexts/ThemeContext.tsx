'use client'

import { createContext, useContext, useMemo, useState, useEffect, useCallback } from 'react'
import { THEME_STORAGE_KEY, resolveThemeMode, toggleThemeMode } from '@/lib/theme/mode'
import type { ThemeMode } from '@/types/theme'

interface ThemeContextValue {
  theme: ThemeMode
  setTheme: (theme: ThemeMode) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function applyThemeToDocument(theme: ThemeMode) {
  document.documentElement.setAttribute('data-theme', theme)
  document.documentElement.style.colorScheme = theme
}

function readStoredTheme(): ThemeMode | null {
  const stored = localStorage.getItem(THEME_STORAGE_KEY)
  return stored === 'dark' || stored === 'light' ? stored : null
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>('dark')

  useEffect(() => {
    const storedTheme = readStoredTheme()
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const resolved = resolveThemeMode({ storedTheme, prefersDark, fallback: 'dark' })
    setThemeState(resolved)
    applyThemeToDocument(resolved)
  }, [])

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    setThemeState(nextTheme)
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme)
    applyThemeToDocument(nextTheme)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(toggleThemeMode(theme))
  }, [theme, setTheme])

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, setTheme, toggleTheme }),
    [theme, setTheme, toggleTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}
