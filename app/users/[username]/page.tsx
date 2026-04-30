import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'

type Props = {
  params: Promise<{ username: string }>
}

export default async function UserProfilePage({ params }: Props) {
  const { username } = await params
  const supabase = await createClient()

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('username', username)
    .single()

  if (!profile) notFound()

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-semibold">
          {profile.display_name ?? `@${profile.username}`}
        </h1>
        <p className="text-sm text-gray-500">@{profile.username}</p>
        {profile.bio && (
          <p className="mt-2 text-sm text-gray-700">{profile.bio}</p>
        )}
      </div>
      <p className="text-sm text-gray-400">Posts coming in Phase 5.</p>
    </div>
  )
}
