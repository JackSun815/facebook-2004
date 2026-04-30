import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { signOut } from '@/app/auth/actions'

export default async function Navbar() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-2xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold text-blue-600">
          Cadre
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/" className="text-gray-600 hover:text-gray-900">
            Feed
          </Link>
          {user ? (
            <>
              <Link href="/profile" className="text-gray-600 hover:text-gray-900">
                Profile
              </Link>
              <span className="text-gray-400">@{user.user_metadata?.username}</span>
              <form action={signOut}>
                <button type="submit" className="text-gray-600 hover:text-gray-900">
                  Logout
                </button>
              </form>
            </>
          ) : (
            <Link href="/login" className="text-gray-600 hover:text-gray-900">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
