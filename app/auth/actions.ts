'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

type ActionState = { error: string } | null

// Supabase Auth requires an email; derive one from username so it stays internal.
const toEmail = (username: string) => `${username}@cadre.app`

export async function signIn(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const username = (formData.get('username') as string).trim().toLowerCase()
  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword({
    email: toEmail(username),
    password: formData.get('password') as string,
  })
  if (error) return { error: 'Invalid username or password.' }
  redirect('/')
}

export async function signUp(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const username = (formData.get('username') as string).trim().toLowerCase()
  const supabase = await createClient()
  const { data, error } = await supabase.auth.signUp({
    email: toEmail(username),
    password: formData.get('password') as string,
    options: { data: { username } },
  })
  if (error) return { error: error.message }
  if (!data.session) return { error: 'Email confirmation is enabled — disable it in your Supabase dashboard under Auth > Providers > Email.' }
  redirect('/')
}

export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}
