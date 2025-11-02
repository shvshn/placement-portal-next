'use client'

import { useRouter } from 'next/navigation'
import { Button, Card } from '@/components/UI'
import { useAuth } from '@/context/AuthContext'

const pendingPosts = [
  {
    id: 101,
    company: 'TCS',
    author: 'Anonymous',
    title: 'OA + Tech + HR',
    snippet: 'Focus on aptitude and basics...',
  },
  {
    id: 102,
    company: 'Amazon',
    author: 'Priya',
    title: 'Bar Raiser Round',
    snippet: 'LP questions were emphasized...',
  },
]

export default function AdminDashboard() {
  const { user, logout } = useAuth()
  const router = useRouter()

  const onLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          Admin Panel{user?.name ? ` — ${user.name}` : ''}
        </h1>
        <Button onClick={onLogout} variant="outline">
          Logout
        </Button>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="p-5">
          <h3 className="font-semibold">Manage Companies</h3>
          <p className="text-sm text-slate-600 mt-1">Add, edit, or remove companies.</p>
          <span className="inline-block mt-3 text-slate-500">Coming soon</span>
        </Card>
        <Card className="p-5 md:col-span-2">
          <h3 className="font-semibold mb-3">Pending Experiences</h3>
          <div className="space-y-3">
            {pendingPosts.map((p) => (
              <div key={p.id} className="border rounded-lg p-3 flex items-center justify-between">
                <div>
                  <p className="font-medium">
                    {p.company} • {p.title}
                  </p>
                  <p className="text-sm text-slate-600">
                    by {p.author} — {p.snippet}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button className="btn-primary px-3 py-1 rounded-lg">Approve</button>
                  <button className="btn-outline px-3 py-1 rounded-lg">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}

