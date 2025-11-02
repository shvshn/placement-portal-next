'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button, Card } from '@/components/UI'
import { useAuth } from '@/context/AuthContext'

export default function AlumniDashboard() {
  const { user, logout } = useAuth()
  const router = useRouter()

  const onLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Welcome{user?.name ? `, ${user.name}` : ''}</h1>
        <Button onClick={onLogout} variant="outline">
          Logout
        </Button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <Card className="p-5">
          <h3 className="font-semibold">Contribute Experience</h3>
          <p className="text-slate-600 text-sm mt-1">Help students by sharing your interview journey.</p>
          <Link href="/share" className="inline-block mt-3 text-primary-600">
            Share now →
          </Link>
        </Card>
        <Card className="p-5">
          <h3 className="font-semibold">Mentor Students</h3>
          <p className="text-slate-600 text-sm mt-1">Offer resume reviews or mock interviews.</p>
          <span className="inline-block mt-3 text-slate-500">Coming soon</span>
        </Card>
      </div>
    </div>
  )
}

