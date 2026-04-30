'use client'

import { useActionState } from 'react'
import { updateProfile } from './actions'
import type { Profile } from '@/lib/types'

export default function ProfileForm({ profile }: { profile: Profile }) {
  const [state, formAction, pending] = useActionState(updateProfile, null)

  const inputClass = "border border-cadre-border rounded-xl px-4 py-2.5 text-sm text-cadre-text bg-cadre-bg placeholder:text-cadre-muted focus:outline-none focus:border-cadre-text transition-colors w-full"
  const labelClass = "text-xs font-semibold text-cadre-muted uppercase tracking-wide"

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label className={labelClass}>Username</label>
        <input value={profile.username} disabled className={`${inputClass} opacity-40 cursor-not-allowed`} />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="display_name" className={labelClass}>Display name</label>
        <input
          id="display_name"
          name="display_name"
          type="text"
          defaultValue={profile.display_name ?? ''}
          placeholder="Your name"
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="bio" className={labelClass}>Bio</label>
        <textarea
          id="bio"
          name="bio"
          rows={3}
          defaultValue={profile.bio ?? ''}
          placeholder="A little about you"
          className={`${inputClass} resize-none`}
        />
      </div>

      {state?.error && (
        <p className="text-sm text-cadre-accent bg-red-50 border border-red-100 rounded-xl px-4 py-2.5">
          {state.error}
        </p>
      )}
      {state?.success && (
        <p className="text-sm text-green-700 bg-green-50 border border-green-100 rounded-xl px-4 py-2.5">
          Profile saved.
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="bg-cadre-text text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:opacity-80 disabled:opacity-40 transition-opacity self-start"
      >
        {pending ? 'Saving…' : 'Save profile'}
      </button>
    </form>
  )
}
