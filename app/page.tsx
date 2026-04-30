export const dynamic = 'force-dynamic'

import { createClient } from '@/lib/supabase/server'
import { fetchPostsWithLikes } from '@/lib/queries'
import PostComposer from '@/components/PostComposer'
import PostCard from '@/components/PostCard'

export default async function FeedPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const posts = await fetchPostsWithLikes(supabase)

  return (
    <div>
      <h1 className="text-xl font-semibold mb-6">Feed</h1>
      {user && <PostComposer />}
      {!posts.length ? (
        <p className="text-sm text-gray-400">No posts yet. Be the first!</p>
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
