import { createClient } from '@/lib/supabase/server'
import PostComposer from '@/components/PostComposer'
import PostCard from '@/components/PostCard'

export default async function FeedPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: posts } = await supabase
    .from('posts')
    .select('*, profiles(username, display_name)')
    .order('created_at', { ascending: false })

  return (
    <div>
      <h1 className="text-xl font-semibold mb-6">Feed</h1>
      {user && <PostComposer />}
      {!posts?.length ? (
        <p className="text-sm text-gray-400">No posts yet. Be the first!</p>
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
