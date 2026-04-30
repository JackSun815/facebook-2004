import Link from 'next/link'
import type { PostWithMeta } from '@/lib/types'
import LikeButton from './LikeButton'

type Props = {
  post: PostWithMeta
  userId?: string
}

export default function PostCard({ post, userId }: Props) {
  const { profiles: author } = post
  const name = author.display_name ?? `@${author.username}`
  const ts = new Date(post.created_at).toLocaleString()
  const count = post.likes.length
  const liked = !!userId && post.likes.some((l) => l.user_id === userId)

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <div className="flex items-baseline gap-2 mb-2">
        <Link href={`/users/${author.username}`} className="text-sm font-semibold hover:underline">
          {name}
        </Link>
        <span className="text-xs text-gray-400">@{author.username}</span>
        <span className="text-xs text-gray-300 ml-auto">{ts}</span>
      </div>
      <div className="post-content mb-3" dangerouslySetInnerHTML={{ __html: post.content }} />
      <LikeButton postId={post.id} count={count} liked={liked} loggedIn={!!userId} />
    </div>
  )
}
