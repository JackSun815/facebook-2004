export const dynamic = 'force-dynamic'

import { createClient } from '@/lib/supabase/server'
import { fetchPostsWithLikes } from '@/lib/queries'
import PostComposer from '@/components/PostComposer'
import PostCard from '@/components/PostCard'

export default async function FeedPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const posts = await fetchPostsWithLikes(supabase)
  const username = user?.user_metadata?.username as string | undefined

  return (
    <div>
      {user && username && <PostComposer username={username} />}
      {!posts.length ? (
        <p className="text-sm text-cadre-muted text-center py-12">No posts yet. Be the first!</p>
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
