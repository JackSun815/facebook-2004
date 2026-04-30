export const dynamic = 'force-dynamic'

import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { fetchPostsWithLikes } from '@/lib/queries'
import { avatarColor, avatarInitial } from '@/lib/utils'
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
      {/* Profile header */}
      <div className="flex items-center gap-5 mb-10">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold flex-shrink-0"
          style={{ backgroundColor: avatarColor(profile.username) }}
        >
          {avatarInitial(profile.username)}
        </div>
        <div>
          <h1 className="text-2xl font-bold text-cadre-text leading-tight">
            {profile.display_name ?? `@${profile.username}`}
          </h1>
          <p className="text-sm text-cadre-muted mt-0.5">@{profile.username}</p>
          {profile.bio && (
            <p className="text-sm text-cadre-text mt-2 max-w-sm">{profile.bio}</p>
          )}
        </div>
      </div>

      {/* Posts */}
      {!posts.length ? (
        <p className="text-sm text-cadre-muted text-center py-12">No posts yet.</p>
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
