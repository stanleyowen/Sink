import { createFileRoute } from '@tanstack/react-router'

import { LoginCard } from '@/components/login/LoginCard'

export const Route = createFileRoute('/dashboard/login')({
  ssr: false,
  component: LoginPage,
})

function LoginPage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center overflow-x-hidden p-4">
      <LoginCard />
    </main>
  )
}
