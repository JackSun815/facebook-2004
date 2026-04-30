import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { signOut } from '@/app/auth/actions'

export default async function Navbar() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <header className="bg-cadre-surface border-b border-cadre-border sticky top-0 z-20">
      <div className="mx-auto max-w-2xl px-4 h-14 flex items-center justify-between">
        <Link href="/" className="text-base font-bold tracking-tight text-cadre-text">
          Cadre
        </Link>

        <nav className="flex items-center gap-5 text-sm font-medium">
          <Link href="/" className="text-cadre-muted hover:text-cadre-text transition-colors">
            Feed
          </Link>
          {user ? (
            <>
              <Link href="/profile" className="text-cadre-muted hover:text-cadre-text transition-colors">
                Profile
              </Link>
              <Link
                href={`/users/${user.user_metadata?.username}`}
                className="text-cadre-muted hover:text-cadre-text transition-colors"
              >
                @{user.user_metadata?.username}
              </Link>
              <form action={signOut}>
                <button
                  type="submit"
                  className="bg-cadre-text text-white text-xs font-semibold px-4 py-1.5 rounded-full hover:opacity-80 transition-opacity"
                >
                  Logout
                </button>
              </form>
            </>
          ) : (
            <Link
              href="/login"
              className="bg-cadre-text text-white text-xs font-semibold px-4 py-1.5 rounded-full hover:opacity-80 transition-opacity"
            >
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}
