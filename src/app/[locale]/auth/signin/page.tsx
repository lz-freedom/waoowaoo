'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import Navbar from '@/components/Navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export default function SignIn() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()
  const t = useTranslations('auth')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const result = await signIn('credentials', {
        username,
        password,
        redirect: false,
      })

      if (result?.error) {
        setError(t('loginFailed'))
      } else {
        router.push('/')
        router.refresh()
      }
    } catch {
      setError(t('loginError'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-[520px] px-4 py-14 sm:px-6">
        <Card className="border-border/90 bg-card/95">
          <CardContent className="p-8">
            <div className="mb-8 text-center">
              <span className="mb-3 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.18em] uppercase text-accent">
                <span className="text-[8px]">●</span>
                Account Access
              </span>
              <h1 className="mb-2 text-3xl font-semibold tracking-tight text-foreground">{t('welcomeBack')}</h1>
              <p className="font-mono text-[12px] text-muted-foreground">{t('loginTo')}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="username" className="mb-2 block font-mono text-[11px] tracking-widest uppercase text-secondary">
                  {t('phoneNumber')}
                </label>
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="h-11"
                  placeholder={t('phoneNumberPlaceholder')}
                />
              </div>

              <div>
                <label htmlFor="password" className="mb-2 block font-mono text-[11px] tracking-widest uppercase text-secondary">
                  {t('password')}
                </label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-11"
                  placeholder={t('passwordPlaceholder')}
                />
              </div>

              {error && (
                <div className="rounded-sm border border-destructive/40 bg-destructive/20 px-4 py-3 text-[12px] text-destructive-foreground">
                  {error}
                </div>
              )}

              <Button type="submit" disabled={loading} className="h-11 w-full font-semibold">
                {loading ? t('loginButtonLoading') : t('loginButton')}
              </Button>
            </form>

            <div className="mt-6 text-center font-mono text-[12px] text-muted-foreground">
              {t('noAccount')}{' '}
              <Link href="/auth/signup" className="text-accent hover:underline">
                {t('signupNow')}
              </Link>
            </div>

            <div className="mt-5 text-center">
              <Link href="/" className="font-mono text-[11px] text-muted-foreground hover:text-foreground">
                {t('backToHome')}
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
