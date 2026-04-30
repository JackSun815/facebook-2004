'use client'

import { useActionState, useRef, useEffect } from 'react'
import { createPost } from '@/app/feed/actions'

export default function PostComposer() {
  const [state, formAction, pending] = useActionState(createPost, null)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state === null && !pending) formRef.current?.reset()
  }, [state, pending])

  return (
    <form ref={formRef} action={formAction} className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
      <textarea
        name="content"
        rows={3}
        placeholder="What's on your mind?"
        required
        className="w-full text-sm border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
      />
      {state?.error && (
        <p className="text-sm text-red-600 mt-2">{state.error}</p>
      )}
      <div className="flex justify-end mt-2">
        <button
          type="submit"
          disabled={pending}
          className="bg-blue-600 text-white rounded px-4 py-1.5 text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
        >
          {pending ? 'Posting…' : 'Post'}
        </button>
      </div>
    </form>
  )
}
