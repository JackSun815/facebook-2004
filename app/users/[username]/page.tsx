export const dynamic = 'force-dynamic'

import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { fetchPostsWithLikes } from '@/lib/queries'
import PostCard from '@/components/PostCard'

type Props = {
  params: Promise<{ username: string }>
}

export default async function UserProfilePage({ params }: Props) {
  const { username } = await params
  const supabase = await createClient()

  const [{ data: profile }, { data: { user } }] = await Promise.all([
    supabase.from('profiles').select('*').eq('username', username).single(),
    supabase.auth.getUser(),
  ])

  if (!profile) notFound()

  const posts = await fetchPostsWithLikes(supabase, { user_id: profile.id })

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-xl font-semibold">
          {profile.display_name ?? `@${profile.username}`}
        </h1>
        <p className="text-sm text-gray-500">@{profile.username}</p>
        {profile.bio && (
          <p className="mt-2 text-sm text-gray-700">{profile.bio}</p>
        )}
      </div>

      {!posts.length ? (
        <p className="text-sm text-gray-400">No posts yet.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} userId={user?.id} />
          ))}
        </div>
      )}
    </div>
  )
}
