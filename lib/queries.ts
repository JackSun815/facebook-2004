import type { SupabaseClient } from '@supabase/supabase-js'
import type { PostWithMeta } from './types'

export async function fetchPostsWithLikes(
  supabase: SupabaseClient,
  filter?: { user_id: string }
): Promise<PostWithMeta[]> {
  let query = supabase
    .from('posts')
    .select('*, profiles!posts_user_id_fkey(username, display_name)')
    .order('created_at', { ascending: false })

  if (filter?.user_id) query = query.eq('user_id', filter.user_id)

  const { data: rawPosts, error } = await query
  if (error) console.error('fetchPostsWithLikes:', error.message)
  if (!rawPosts?.length) return []

  const postIds = rawPosts.map((p) => p.id)
  const { data: likes } = await supabase
    .from('likes')
    .select('post_id, user_id')
    .in('post_id', postIds)

  return rawPosts.map((post) => ({
    ...post,
    profiles: post.profiles as PostWithMeta['profiles'],
    likes: (likes ?? []).filter((l) => l.post_id === post.id),
  }))
}
