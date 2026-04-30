'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

type ActionState = { error: string } | null

export async function createPost(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const content = (formData.get('content') as string).trim()
  if (!content) return { error: 'Post cannot be empty.' }

  const { error } = await supabase
    .from('posts')
    .insert({ user_id: user.id, content })

  if (error) return { error: error.message }

  revalidatePath('/')
  revalidatePath(`/users/${user.user_metadata?.username}`)
  return null
}
