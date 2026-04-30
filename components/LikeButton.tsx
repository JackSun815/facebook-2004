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
      className={`flex items-center gap-1.5 text-sm font-medium transition-colors disabled:cursor-default ${
        liked
          ? 'text-cadre-accent'
          : 'text-cadre-muted hover:text-cadre-accent'
      }`}
    >
      <span>👍</span>
      <span>{count > 0 ? count : ''}</span>
    </button>
  )
}
