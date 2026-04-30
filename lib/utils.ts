const AVATAR_COLORS = ['#E05A4F', '#4A7BE0', '#45A068', '#9B59B6', '#E0913A']

export function avatarColor(username: string): string {
  let hash = 0
  for (const c of username) hash = hash * 31 + c.charCodeAt(0)
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]
}

export function avatarInitial(username: string): string {
  return username[0]?.toUpperCase() ?? '?'
}
