import Link from 'next/link'
import type { Post, Profile } from '@/lib/types'

type Props = {
  post: Post & { profiles: Pick<Profile, 'username' | 'display_name'> }
}

export default function PostCard({ post }: Props) {
  const { profiles: author } = post
  const name = author.display_name ?? `@${author.username}`
  const ts = new Date(post.created_at).toLocaleString()

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <div className="flex items-baseline gap-2 mb-2">
        <Link
          href={`/users/${author.username}`}
          className="text-sm font-semibold hover:underline"
        >
          {name}
        </Link>
        <span className="text-xs text-gray-400">@{author.username}</span>
        <span className="text-xs text-gray-300 ml-auto">{ts}</span>
      </div>
      <p className="text-sm text-gray-800 whitespace-pre-wrap">{post.content}</p>
    </div>
  )
}
