import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import PostCard from '@/components/PostCard'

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

  const { data: posts } = await supabase
    .from('posts')
    .select('*, profiles(username, display_name)')
    .eq('user_id', profile.id)
    .order('created_at', { ascending: false })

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

      {!posts?.length ? (
        <p className="text-sm text-gray-400">No posts yet.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post as any} />
          ))}
        </div>
      )}
    </div>
  )
}
