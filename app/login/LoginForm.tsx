'use client'

import { useActionState } from 'react'
import { signIn, signUp } from '@/app/auth/actions'
import Link from 'next/link'

type Props = { mode: 'login' | 'signup' }

export default function LoginForm({ mode }: Props) {
  const action = mode === 'signup' ? signUp : signIn
  const [state, formAction, pending] = useActionState(action, null)

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center">
      <div className="w-full max-w-sm">
        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-cadre-text">
            {mode === 'signup' ? 'Create an account' : 'Welcome back'}
          </h1>
          <p className="mt-2 text-sm text-cadre-muted">
            {mode === 'signup' ? 'Join Cadre today' : 'Sign in to your account'}
          </p>
        </div>

        {/* Card */}
        <div className="bg-cadre-surface rounded-2xl border border-cadre-border p-8">
          <form action={formAction} className="flex flex-col gap-4">
            {state?.error && (
              <p className="text-sm text-cadre-accent bg-red-50 border border-red-100 rounded-xl px-4 py-2.5">
                {state.error}
              </p>
            )}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-cadre-muted uppercase tracking-wide">
                Username
              </label>
              <input
                name="username"
                type="text"
                placeholder="yourname"
                required
                pattern="[a-zA-Z0-9_]+"
                title="Letters, numbers, and underscores only"
                autoComplete="username"
                className="border border-cadre-border rounded-xl px-4 py-2.5 text-sm text-cadre-text bg-cadre-bg placeholder:text-cadre-muted focus:outline-none focus:border-cadre-text transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-cadre-muted uppercase tracking-wide">
                Password
              </label>
              <input
                name="password"
                type="password"
                placeholder="••••••••"
                required
                minLength={6}
                className="border border-cadre-border rounded-xl px-4 py-2.5 text-sm text-cadre-text bg-cadre-bg placeholder:text-cadre-muted focus:outline-none focus:border-cadre-text transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={pending}
              className="mt-2 bg-cadre-text text-white font-semibold py-2.5 rounded-full hover:opacity-80 disabled:opacity-40 transition-opacity text-sm"
            >
              {pending ? 'Loading…' : mode === 'signup' ? 'Create account' : 'Sign in'}
            </button>
          </form>
        </div>

        {/* Toggle */}
        <p className="mt-5 text-center text-sm text-cadre-muted">
          {mode === 'signup' ? (
            <>Already have an account?{' '}
              <Link href="/login" className="font-semibold text-cadre-text hover:underline">Sign in</Link>
            </>
          ) : (
            <>New here?{' '}
              <Link href="/login?mode=signup" className="font-semibold text-cadre-text hover:underline">Create account</Link>
            </>
          )}
        </p>
      </div>
    </div>
  )
}
