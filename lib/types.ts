export type Profile = {
  id: string
  username: string
  display_name: string | null
  bio: string | null
  created_at: string
  updated_at: string
}

export type Post = {
  id: string
  user_id: string
  content: string
  created_at: string
}
