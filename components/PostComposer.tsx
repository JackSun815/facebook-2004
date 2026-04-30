'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import { useTransition, useState, useRef, useEffect } from 'react'
import { createPost } from '@/app/feed/actions'
import { avatarColor, avatarInitial } from '@/lib/utils'

const EMOJIS = ['😀','😂','❤️','👍','🎉','🔥','😊','🤔','👀','💯','✨','🙌','😅','🥹','😍','🤝','💪','🫡']

type Props = { username: string }

export default function PostComposer({ username }: Props) {
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()
  const [showEmoji, setShowEmoji] = useState(false)
  const emojiRef = useRef<HTMLDivElement>(null)

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [StarterKit, Underline],
    editorProps: { attributes: { class: 'composer-editor' } },
  })

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (emojiRef.current && !emojiRef.current.contains(e.target as Node))
        setShowEmoji(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  function handleSubmit() {
    if (!editor) return
    const html = editor.getHTML()
    if (!html.replace(/<[^>]*>/g, '').trim()) { setError('Post cannot be empty.'); return }
    setError(null)
    const fd = new FormData()
    fd.append('content', html)
    startTransition(async () => {
      const result = await createPost(null, fd)
      if (result?.error) setError(result.error)
      else editor.commands.clearContent()
    })
  }

  function ToolBtn({ label, action, active, className }: { label: string; action: () => void; active: boolean; className?: string }) {
    return (
      <button
        type="button"
        onMouseDown={(e) => { e.preventDefault(); action() }}
        className={`w-7 h-7 rounded-lg text-sm flex items-center justify-center transition-colors ${
          active
            ? 'bg-cadre-border text-cadre-text'
            : 'text-cadre-muted hover:bg-cadre-border hover:text-cadre-text'
        } ${className ?? ''}`}
      >
        {label}
      </button>
    )
  }

  return (
    <div className="bg-cadre-surface rounded-2xl border border-cadre-border p-4 mb-6">
      <div className="flex gap-3">
        {/* Avatar */}
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5"
          style={{ backgroundColor: avatarColor(username) }}
        >
          {avatarInitial(username)}
        </div>

        {/* Editor */}
        <div className="flex-1 min-w-0">
          <EditorContent editor={editor} />
        </div>
      </div>

      {/* Footer row */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-cadre-border">
        {/* Formatting toolbar */}
        <div className="flex items-center gap-0.5">
          <ToolBtn label="B" action={() => editor?.chain().focus().toggleBold().run()} active={!!editor?.isActive('bold')} className="font-bold" />
          <ToolBtn label="I" action={() => editor?.chain().focus().toggleItalic().run()} active={!!editor?.isActive('italic')} className="italic" />
          <ToolBtn label="U" action={() => editor?.chain().focus().toggleUnderline().run()} active={!!editor?.isActive('underline')} className="underline" />

          <div className="w-px h-4 bg-cadre-border mx-1" />

          <div ref={emojiRef} className="relative">
            <button
              type="button"
              onMouseDown={(e) => { e.preventDefault(); setShowEmoji(v => !v) }}
              className="w-7 h-7 rounded-lg text-base flex items-center justify-center text-cadre-muted hover:bg-cadre-border transition-colors"
            >
              😊
            </button>
            {showEmoji && (
              <div className="absolute bottom-9 left-0 z-10 bg-cadre-surface border border-cadre-border rounded-xl shadow-lg p-2 grid grid-cols-6 gap-0.5 w-44">
                {EMOJIS.map(emoji => (
                  <button
                    key={emoji}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault()
                      editor?.chain().focus().insertContent(emoji).run()
                      setShowEmoji(false)
                    }}
                    className="text-lg rounded-lg p-1 hover:bg-cadre-border leading-none"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {error && <span className="text-xs text-cadre-accent">{error}</span>}
          <button
            type="button"
            onClick={handleSubmit}
            disabled={pending}
            className="bg-cadre-text text-white text-sm font-semibold px-5 py-1.5 rounded-full hover:opacity-80 disabled:opacity-40 transition-opacity"
          >
            {pending ? 'Posting…' : 'Post'}
          </button>
        </div>
      </div>
    </div>
  )
}
