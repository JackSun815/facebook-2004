'use client'

import { useTransition } from 'react'
import { toggleLike } from '@/app/feed/actions'

type Props = {
  postId: string
  count: number
  liked: boolean
  loggedIn: boolean
}

export default function LikeButton({ postId, count, liked, loggedIn }: Props) {
  const [pending, startTransition] = useTransition()

  function handleClick() {
    if (!loggedIn) return
    startTransition(async () => { await toggleLike(postId) })
  }

  return (
    <button
      onClick={handleClick}
      disabled={!loggedIn || pending}
      className={`flex items-center gap-1 text-sm transition-colors ${
        liked ? 'text-blue-600' : 'text-gray-400 hover:text-blue-500'
      } disabled:cursor-default`}
    >
      👍 {count}
    </button>
  )
}
