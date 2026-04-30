'use client'

import { useActionState } from 'react'
import { signIn, signUp } from '@/app/auth/actions'
import Link from 'next/link'

type Props = { mode: 'login' | 'signup' }

export default function LoginForm({ mode }: Props) {
  const action = mode === 'signup' ? signUp : signIn
  const [state, formAction, pending] = useActionState(action, null)

  return (
    <div className="max-w-sm mx-auto mt-16 bg-white rounded-lg border border-gray-200 p-8">
      <h1 className="text-xl font-semibold mb-6">
        {mode === 'signup' ? 'Create account' : 'Sign in'}
      </h1>

      <form action={formAction} className="flex flex-col gap-4">
        {state?.error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
            {state.error}
          </p>
        )}
        <input
          name="username"
          type="text"
          placeholder="Username"
          required
          pattern="[a-zA-Z0-9_]+"
          title="Letters, numbers, and underscores only"
          autoComplete="username"
          className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          required
          minLength={6}
          className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={pending}
          className="bg-blue-600 text-white rounded px-4 py-2 text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
        >
          {pending ? 'Loading…' : mode === 'signup' ? 'Sign up' : 'Sign in'}
        </button>
      </form>

      <p className="mt-4 text-sm text-gray-500 text-center">
        {mode === 'signup' ? (
          <>Already have an account?{' '}
            <Link href="/login" className="text-blue-600 hover:underline">Sign in</Link>
          </>
        ) : (
          <>New here?{' '}
            <Link href="/login?mode=signup" className="text-blue-600 hover:underline">Create account</Link>
          </>
        )}
      </p>
    </div>
  )
}
