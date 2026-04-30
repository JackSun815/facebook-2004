import LoginForm from './LoginForm'

type Props = {
  searchParams: Promise<{ mode?: string }>
}

export default async function LoginPage({ searchParams }: Props) {
  const { mode } = await searchParams
  return <LoginForm mode={mode === 'signup' ? 'signup' : 'login'} />
}
