'use client'

import { useTranslations } from 'next-intl'
import { useTheme } from '@/contexts/ThemeContext'
import { Button } from '@/components/ui/button'
import { AppIcon } from '@/components/ui/icons'

export default function ThemeToggle() {
  const t = useTranslations('common')
  const { theme, toggleTheme } = useTheme()

  const isDark = theme === 'dark'

  return (
    <Button
      type="button"
      variant="outline"
      size="default"
      onClick={toggleTheme}
      title={isDark ? t('theme.switchToLight') : t('theme.switchToDark')}
      aria-label={isDark ? t('theme.switchToLight') : t('theme.switchToDark')}
      className="h-9 min-w-[5.75rem] gap-2 rounded-sm border-border bg-card px-3 font-mono text-[13px] text-foreground hover:border-accent/40 hover:bg-accent/[0.06] hover:text-accent"
    >
      <AppIcon name={isDark ? 'sun' : 'moon'} className="h-4 w-4" />
      <span>{isDark ? t('theme.dark') : t('theme.light')}</span>
    </Button>
  )
}
