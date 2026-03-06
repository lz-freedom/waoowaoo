'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useSession } from 'next-auth/react'
import { useTranslations } from 'next-intl'
import LanguageSwitcher from './LanguageSwitcher'
import ThemeToggle from './ThemeToggle'
import { AppIcon } from '@/components/ui/icons'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function Navbar() {
  const { data: session } = useSession()
  const t = useTranslations('nav')
  const tc = useTranslations('common')
  const navLinkClass =
    'hidden h-9 items-center gap-1.5 rounded-sm border border-border/40 px-3 font-mono text-[14px] text-secondary transition-colors hover:border-accent/35 hover:bg-accent/[0.06] hover:text-foreground md:inline-flex'
  const authLinkClass =
    'hidden h-9 items-center gap-1.5 rounded-sm border border-border/40 px-3 font-mono text-[14px] text-secondary transition-colors hover:border-accent/35 hover:bg-accent/[0.06] hover:text-foreground sm:inline-flex'

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-[color:var(--bg-primary)]/95 backdrop-blur-sm">
      <div className="mx-auto w-full max-w-[1480px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link href={session ? '/workspace' : '/'} className="group flex items-center gap-2">
              <Image
                src="/logo-small.png"
                alt={tc('appName')}
                width={30}
                height={30}
                priority
                className="object-contain opacity-85 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span className="font-mono text-[16px] font-semibold tracking-tight text-secondary transition-colors group-hover:text-foreground">
                iVibe<span className="text-accent">Movie</span>
              </span>
            </Link>
            <Badge variant="tag" className="hidden sm:inline-flex">
              {tc('betaVersion')}
            </Badge>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {session ? (
              <>
                <Link
                  href="/workspace"
                  className={authLinkClass}
                >
                  <AppIcon name="monitor" className="h-4 w-4" />
                  {t('workspace')}
                </Link>
                <Link
                  href="/workspace/asset-hub"
                  className={navLinkClass}
                >
                  <AppIcon name="folderHeart" className="h-4 w-4" />
                  {t('assetHub')}
                </Link>
                <Link
                  href="/profile"
                  className={navLinkClass}
                  title={t('profile')}
                >
                  <AppIcon name="userRoundCog" className="h-4 w-4" />
                  {t('profile')}
                </Link>
                <ThemeToggle />
                <LanguageSwitcher />
              </>
            ) : (
              <>
                <ThemeToggle />
                <Link
                  href="/auth/signin"
                  className={authLinkClass}
                >
                  <AppIcon name="user" className="h-4 w-4" />
                  {t('signin')}
                </Link>
                <Button size="default" asChild>
                  <Link href="/auth/signup" className="text-[14px]">
                    <AppIcon name="plus" className="h-4 w-4" />
                    {t('signup')}
                  </Link>
                </Button>
                <LanguageSwitcher />
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
