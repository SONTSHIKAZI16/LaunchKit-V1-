import { headers } from 'next/headers'
import { auth } from '@/lib/auth'
import { getUserLaunches } from '@/lib/launch-data'
import { LaunchDashboard } from '@/components/launch-dashboard'
import { LaunchLanding } from '@/components/launch-landing'

export default async function HomePage() {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) return <LaunchLanding />

  const launches = await getUserLaunches(session.user.id)
  return (
    <LaunchDashboard
      launches={launches}
      userEmail={session.user.email}
      userName={session.user.name}
    />
  )
}
