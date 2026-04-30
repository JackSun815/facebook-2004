type Props = {
  params: Promise<{ username: string }>
}

export default async function UserProfilePage({ params }: Props) {
  const { username } = await params

  return (
    <div>
      <h1 className="text-xl font-semibold mb-6">@{username}</h1>
      <p className="text-gray-500 text-sm">Public profile coming in Phase 4.</p>
    </div>
  )
}
