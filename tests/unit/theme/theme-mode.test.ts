import { describe, expect, it } from 'vitest'
import { isThemeMode, resolveSystemTheme, resolveThemeMode, toggleThemeMode } from '@/lib/theme/mode'

describe('theme mode utilities', () => {
  it('should identify valid theme mode values', () => {
    expect(isThemeMode('dark')).toBe(true)
    expect(isThemeMode('light')).toBe(true)
    expect(isThemeMode('system')).toBe(false)
    expect(isThemeMode(null)).toBe(false)
  })

  it('should resolve theme from system preference', () => {
    expect(resolveSystemTheme(true)).toBe('dark')
    expect(resolveSystemTheme(false)).toBe('light')
  })

  it('should toggle theme mode deterministically', () => {
    expect(toggleThemeMode('dark')).toBe('light')
    expect(toggleThemeMode('light')).toBe('dark')
  })

  it('should prioritize stored theme when valid', () => {
    expect(resolveThemeMode({ storedTheme: 'dark', prefersDark: false })).toBe('dark')
    expect(resolveThemeMode({ storedTheme: 'light', prefersDark: true })).toBe('light')
  })

  it('should fallback to system preference when stored theme invalid', () => {
    expect(resolveThemeMode({ storedTheme: 'invalid', prefersDark: true })).toBe('dark')
    expect(resolveThemeMode({ storedTheme: 123, prefersDark: false })).toBe('light')
  })

  it('should use explicit fallback when system preference unavailable', () => {
    expect(resolveThemeMode({ storedTheme: 'unknown', prefersDark: null, fallback: 'light' })).toBe('light')
    expect(resolveThemeMode({ storedTheme: null, prefersDark: null, fallback: 'dark' })).toBe('dark')
  })
})
