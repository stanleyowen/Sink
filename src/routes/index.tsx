import { createFileRoute, redirect } from '@tanstack/react-router'

// Private instance: skip the marketing home page. The dashboard route checks the
// session and sends signed-out visitors on to /dashboard/login.
export const Route = createFileRoute('/')({
  ssr: false,
  beforeLoad: () => {
    throw redirect({ to: '/dashboard/links' })
  },
})
