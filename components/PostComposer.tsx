'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import { useTransition, useState, useRef, useEffect } from 'react'
import { createPost } from '@/app/feed/actions'

const EMOJIS = ['😀','😂','❤️','👍','🎉','🔥','😊','🤔','👀','💯','✨','🙌','😅','🥹','😍','🤝','💪','🫡']

export default function PostComposer() {
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()
  const [showEmoji, setShowEmoji] = useState(false)
  const emojiRef = useRef<HTMLDivElement>(null)

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [StarterKit, Underline],
    editorProps: {
      attributes: { class: 'composer-editor' },
    },
  })

  // Close emoji picker on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (emojiRef.current && !emojiRef.current.contains(e.target as Node)) {
        setShowEmoji(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  function handleSubmit() {
    if (!editor) return
    const html = editor.getHTML()
    const text = html.replace(/<[^>]*>/g, '').trim()
    if (!text) { setError('Post cannot be empty.'); return }

    setError(null)
    const fd = new FormData()
    fd.append('content', html)

    startTransition(async () => {
      const result = await createPost(null, fd)
      if (result?.error) setError(result.error)
      else editor.commands.clearContent()
    })
  }

  function toolbar(label: string, action: () => void, active: boolean, className?: string) {
    return (
      <button
        type="button"
        onMouseDown={(e) => { e.preventDefault(); action() }}
        className={`w-7 h-7 rounded text-sm flex items-center justify-center transition-colors ${
          active ? 'bg-gray-200 text-gray-900' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
        } ${className ?? ''}`}
      >
        {label}
      </button>
    )
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg mb-6">
      {/* Toolbar */}
      <div className="flex items-center gap-0.5 px-3 pt-2 pb-2 border-b border-gray-100">
        {toolbar('B', () => editor?.chain().focus().toggleBold().run(), !!editor?.isActive('bold'), 'font-bold')}
        {toolbar('I', () => editor?.chain().focus().toggleItalic().run(), !!editor?.isActive('italic'), 'italic')}
        {toolbar('U', () => editor?.chain().focus().toggleUnderline().run(), !!editor?.isActive('underline'), 'underline')}

        <div className="w-px h-4 bg-gray-200 mx-1" />

        <div ref={emojiRef} className="relative">
          <button
            type="button"
            onMouseDown={(e) => { e.preventDefault(); setShowEmoji(v => !v) }}
            className="w-7 h-7 rounded text-base flex items-center justify-center text-gray-500 hover:bg-gray-100"
          >
            😊
          </button>
          {showEmoji && (
            <div className="absolute top-8 left-0 z-10 bg-white border border-gray-200 rounded-lg shadow-lg p-2 grid grid-cols-6 gap-0.5 w-44">
              {EMOJIS.map(emoji => (
                <button
                  key={emoji}
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault()
                    editor?.chain().focus().insertContent(emoji).run()
                    setShowEmoji(false)
                  }}
                  className="text-lg rounded p-1 hover:bg-gray-100 leading-none"
                >
                  {emoji}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Editor */}
      <div className="px-3 py-2.5">
        <EditorContent editor={editor} />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-3 pb-3">
        <span className="text-xs text-red-500">{error ?? ''}</span>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={pending}
          className="bg-blue-600 text-white rounded px-4 py-1.5 text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
        >
          {pending ? 'Posting…' : 'Post'}
        </button>
      </div>
    </div>
  )
}
