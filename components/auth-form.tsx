'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { FormEvent, useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Brand } from '@/components/brand'
import { authClient } from '@/lib/auth-client'

type AuthFormProps = { mode: 'sign-in' | 'sign-up' }

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const [error, setError] = useState('')
  const isSignUp = mode === 'sign-up'

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') ?? '').trim()
    const password = String(formData.get('password') ?? '')
    const name = String(formData.get('name') ?? '').trim()
    setError('')

    startTransition(async () => {
      try {
        const result = isSignUp
          ? await authClient.signUp.email({ email, password, name })
          : await authClient.signIn.email({ email, password })

        if (result.error) {
          setError(isSignUp
            ? 'We could not create your account with those details. Check them and try again.'
            : 'Those sign-in details did not match. Check them and try again.')
          return
        }

        router.replace('/')
        router.refresh()
      } catch {
        setError('We could not reach Mthiya LaunchKit right now. Please try again.')
      }
    })
  }

  return (
    <div className="auth-shell">
      <main className="auth-main">
        <Brand />
        <div className="auth-card-wrap">
          <section aria-labelledby="auth-title" className="auth-card">
            <span className="eyebrow"><span aria-hidden="true" className="eyebrow-dot" /> Your launch workspace</span>
            <h1 id="auth-title">{isSignUp ? 'Start with a clear plan.' : 'Welcome back.'}</h1>
            <p>{isSignUp ? 'Create your account and turn your launch into a set of next steps.' : 'Pick up where your launch plan left off.'}</p>

            <form className="auth-form" onSubmit={handleSubmit}>
              {isSignUp && (
                <div className="form-field">
                  <label htmlFor="name">Your name</label>
                  <input autoComplete="name" id="name" maxLength={80} name="name" placeholder="Alex Morgan" required />
                </div>
              )}
              <div className="form-field">
                <label htmlFor="email">Email address</label>
                <input autoComplete="email" id="email" maxLength={254} name="email" placeholder="you@example.com" required type="email" />
              </div>
              <div className="form-field">
                <label htmlFor="password">Password</label>
                <input autoComplete={isSignUp ? 'new-password' : 'current-password'} id="password" maxLength={128} minLength={8} name="password" placeholder="At least 8 characters" required type="password" />
              </div>
              <p aria-live="polite" className="form-message" role="status">{error}</p>
              <Button className="auth-submit" disabled={pending} size="lg" type="submit">
                {pending ? 'One moment…' : isSignUp ? 'Create your account' : 'Sign in'}
              </Button>
            </form>

            <p className="auth-switch">
              {isSignUp ? 'Already have an account? ' : 'New to Mthiya LaunchKit? '}
              <Link href={isSignUp ? '/sign-in' : '/sign-up'}>{isSignUp ? 'Sign in' : 'Create an account'}</Link>
            </p>
          </section>
        </div>
      </main>
      <aside aria-label="About Mthiya LaunchKit" className="auth-story">
        <div>
          <span className="eyebrow"><span aria-hidden="true" className="eyebrow-dot" /> Keep the big picture close</span>
          <h2>Make room for the work that matters.</h2>
          <p>One home for the milestones, details, and small wins that turn a good idea into a launch.</p>
        </div>
        <p className="auth-story-quote">A plan is not a promise to do everything. It is a way to see what matters next.</p>
      </aside>
    </div>
  )
}
