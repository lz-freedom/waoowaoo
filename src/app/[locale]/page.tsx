'use client'

import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import Navbar from '@/components/Navbar'
import { buttonVariants } from '@/components/ui/button'
import { AppIcon } from '@/components/ui/icons'
import { cn } from '@/lib/utils'

export default function Home() {
  const t = useTranslations('landing')
  const { data: session } = useSession()

  return (
    <div className="min-h-screen overflow-hidden bg-background font-sans selection:bg-primary/20">
      <div className="relative z-50">
        <Navbar />
      </div>

      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(1200px_620px_at_85%_-15%,rgba(255,92,0,0.14),transparent),radial-gradient(960px_520px_at_0%_100%,rgba(255,92,0,0.08),transparent)]" />
      </div>

      <main className="relative z-10 mx-auto w-full max-w-[1480px] px-4 pb-14 pt-8 sm:px-6 lg:px-8">
        <section className="grid min-h-[calc(100vh-8.5rem)] items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-10">
          <div className="space-y-7 text-left animate-slide-up" style={{ animationDuration: '0.8s' }}>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent/[0.12] px-3 py-1 font-mono text-[12px] tracking-[0.18em] uppercase text-accent">
              <span className="text-[8px]">●</span>
              AI VIDEO WORKSPACE
            </span>

            <h1 className="animate-fade-in text-4xl font-semibold leading-[1.06] tracking-[-0.04em] md:text-6xl xl:text-7xl" style={{ animationDelay: '0.2s' }}>
              <span className="block text-foreground">{t('title')}</span>
              <span className="brand-gradient-text">{t('subtitle')}</span>
            </h1>

            <div className="animate-fade-in pt-1" style={{ animationDelay: '0.45s' }}>
              <p className="max-w-2xl font-mono text-[15px] leading-relaxed text-secondary">
                统一项目、资产与工作台流程。保持 OpenFang 视觉语言的同时，强化可读性和编辑效率。
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1 animate-fade-in" style={{ animationDelay: '0.58s' }}>
              {session ? (
                <Link
                  href="/workspace"
                  className={cn(buttonVariants({ size: 'lg' }), 'rounded-sm px-7 tracking-wide')}
                >
                  <AppIcon name="monitor" className="h-4 w-4" />
                  {t('enterWorkspace')}
                </Link>
              ) : (
                <Link
                  href="/auth/signup"
                  className={cn(buttonVariants({ size: 'lg' }), 'rounded-sm px-7 tracking-wide')}
                >
                  <AppIcon name="plus" className="h-4 w-4" />
                  {t('getStarted')}
                </Link>
              )}
              <Link
                href="/workspace/asset-hub"
                className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'rounded-sm px-7 tracking-wide')}
              >
                <AppIcon name="folderHeart" className="h-4 w-4" />
                资产中心
              </Link>
            </div>

            <div className="grid gap-3 pt-1 sm:grid-cols-3">
              <div className="rounded-xl border border-border bg-card p-4">
                <p className="font-mono text-[11px] tracking-[0.12em] text-tertiary">PIPELINE</p>
                <p className="mt-2 text-[14px] font-medium text-foreground">Script → Storyboard → Video</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-4">
                <p className="font-mono text-[11px] tracking-[0.12em] text-tertiary">ASSETS</p>
                <p className="mt-2 text-[14px] font-medium text-foreground">Character / Location / Voice</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-4">
                <p className="font-mono text-[11px] tracking-[0.12em] text-tertiary">THEME</p>
                <p className="mt-2 text-[14px] font-medium text-foreground">Dark + Light / Persisted</p>
              </div>
            </div>
          </div>

          <div className="relative animate-scale-in" style={{ animationDuration: '0.95s' }}>
            <div className="absolute -left-8 -top-6 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />
            <div className="absolute -right-8 -bottom-8 h-52 w-52 rounded-full bg-accent/10 blur-3xl" />

            <div className="glow-card relative rounded-xl border border-border bg-card p-5">
              <div className="mb-4 flex items-center justify-between">
                <div className="font-mono text-[12px] tracking-[0.14em] text-tertiary">WORKSPACE STATUS</div>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" /> ONLINE
                </span>
              </div>

              <div className="space-y-3">
                <div className="rounded-lg border border-border bg-background/70 p-3">
                  <p className="text-xs text-tertiary">ACTIVE PROJECT</p>
                  <p className="mt-1 text-[14px] font-medium text-foreground">电影短片 · 第 12 集</p>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-lg border border-border bg-background/70 p-3">
                    <p className="text-[11px] text-tertiary">角色</p>
                    <p className="mt-1 text-[15px] font-semibold text-foreground">18</p>
                  </div>
                  <div className="rounded-lg border border-border bg-background/70 p-3">
                    <p className="text-[11px] text-tertiary">场景</p>
                    <p className="mt-1 text-[15px] font-semibold text-foreground">26</p>
                  </div>
                  <div className="rounded-lg border border-border bg-background/70 p-3">
                    <p className="text-[11px] text-tertiary">音色</p>
                    <p className="mt-1 text-[15px] font-semibold text-foreground">9</p>
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-background/70 p-3">
                  <p className="text-xs text-tertiary">LATEST ACTION</p>
                  <p className="mt-1 text-[14px] text-foreground">Storyboard 镜头与音色同步完成，等待视频批量生成。</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
