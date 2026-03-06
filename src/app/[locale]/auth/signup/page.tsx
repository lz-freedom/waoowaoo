'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import Navbar from '@/components/Navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export default function SignUp() {
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const router = useRouter()
  const t = useTranslations('auth')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    if (password !== confirmPassword) {
      setError(t('passwordMismatch'))
      setLoading(false)
      return
    }

    if (password.length < 6) {
      setError(t('passwordTooShort'))
      setLoading(false)
      return
    }

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          password,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setSuccess(t('signupSuccess'))
        setTimeout(() => {
          router.push('/auth/signin')
        }, 2000)
      } else {
        setError(data.message || t('signupFailed'))
      }
    } catch {
      setError(t('signupError'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-[560px] px-4 py-14 sm:px-6">
        <Card className="border-border/90 bg-card/95">
          <CardContent className="p-8">
            <div className="mb-8 text-center">
              <span className="mb-3 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.18em] uppercase text-accent">
                <span className="text-[8px]">●</span>
                Create Account
              </span>
              <h1 className="mb-2 text-3xl font-semibold tracking-tight text-foreground">{t('createAccount')}</h1>
              <p className="font-mono text-[12px] text-muted-foreground">{t('joinPlatform')}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="mb-2 block font-mono text-[11px] tracking-widest uppercase text-secondary">
                  {t('phoneNumber')}
                </label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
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
                  placeholder={t('passwordMinPlaceholder')}
                />
              </div>

              <div>
                <label htmlFor="confirmPassword" className="mb-2 block font-mono text-[11px] tracking-widest uppercase text-secondary">
                  {t('confirmPassword')}
                </label>
                <Input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="h-11"
                  placeholder={t('confirmPasswordPlaceholder')}
                />
              </div>

              {error && (
                <div className="rounded-sm border border-destructive/40 bg-destructive/20 px-4 py-3 text-[12px] text-destructive-foreground">
                  {error}
                </div>
              )}

              {success && (
                <div className="rounded-sm border border-accent/[0.25] bg-accent/[0.12] px-4 py-3 text-[12px] text-accent">
                  {success}
                </div>
              )}

              <Button type="submit" disabled={loading} className="h-11 w-full font-semibold">
                {loading ? t('signupButtonLoading') : t('signupButton')}
              </Button>
            </form>

            <div className="mt-6 text-center font-mono text-[12px] text-muted-foreground">
              {t('hasAccount')}{' '}
              <Link href="/auth/signin" className="text-accent hover:underline">
                {t('signinNow')}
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
