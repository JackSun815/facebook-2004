import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { avatarColor, avatarInitial } from '@/lib/utils'
import ProfileForm from './ProfileForm'

export default async function ProfilePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  if (!profile) redirect('/login')

  return (
    <div className="max-w-sm mx-auto">
      {/* Profile header */}
      <div className="flex items-center gap-4 mb-8">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold flex-shrink-0"
          style={{ backgroundColor: avatarColor(profile.username) }}
        >
          {avatarInitial(profile.username)}
        </div>
        <div>
          <p className="text-lg font-bold text-cadre-text">{profile.display_name ?? profile.username}</p>
          <p className="text-sm text-cadre-muted">@{profile.username}</p>
        </div>
      </div>

      <div className="bg-cadre-surface rounded-2xl border border-cadre-border p-6">
        <h2 className="text-sm font-semibold text-cadre-muted uppercase tracking-wide mb-5">Edit profile</h2>
        <ProfileForm profile={profile} />
      </div>
    </div>
  )
}
