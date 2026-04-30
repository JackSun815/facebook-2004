'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

type ActionState = { error: string } | null

export async function createPost(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const content = formData.get('content') as string
  if (!content || !content.replace(/<[^>]*>/g, '').trim()) return { error: 'Post cannot be empty.' }

  const { error } = await supabase
    .from('posts')
    .insert({ user_id: user.id, content })

  if (error) return { error: error.message }

  revalidatePath('/', 'layout')
  return null
}

export async function toggleLike(postId: string): Promise<void> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return

  const { data: existing } = await supabase
    .from('likes')
    .select('post_id')
    .eq('user_id', user.id)
    .eq('post_id', postId)
    .single()

  if (existing) {
    await supabase.from('likes').delete().eq('user_id', user.id).eq('post_id', postId)
  } else {
    await supabase.from('likes').insert({ user_id: user.id, post_id: postId })
  }

  revalidatePath('/', 'layout')
}
