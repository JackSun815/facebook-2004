import Link from 'next/link'
import type { PostWithMeta } from '@/lib/types'
import { avatarColor, avatarInitial } from '@/lib/utils'
import LikeButton from './LikeButton'

type Props = {
  post: PostWithMeta
  userId?: string
}

export default function PostCard({ post, userId }: Props) {
  const { profiles: author } = post
  const name = author.display_name ?? author.username
  const count = post.likes.length
  const liked = !!userId && post.likes.some((l) => l.user_id === userId)

  const date = new Date(post.created_at)
  const ts = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) +
    ' · ' + date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })

  return (
    <article className="bg-cadre-surface rounded-2xl border border-cadre-border p-6">
      <div className="flex items-start gap-3 mb-3">
        {/* Avatar */}
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
          style={{ backgroundColor: avatarColor(author.username) }}
        >
          {avatarInitial(author.username)}
        </div>

        {/* Author + time */}
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2 flex-wrap">
            <Link
              href={`/users/${author.username}`}
              className="text-sm font-semibold text-cadre-text hover:underline"
            >
              {name}
            </Link>
            <span className="text-xs text-cadre-muted">@{author.username}</span>
            <span className="text-xs text-cadre-muted ml-auto">{ts}</span>
          </div>
        </div>
      </div>

      <div className="post-content pl-12 mb-4" dangerouslySetInnerHTML={{ __html: post.content }} />

      <div className="pl-12">
        <LikeButton postId={post.id} count={count} liked={liked} loggedIn={!!userId} />
      </div>
    </article>
  )
}
