'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button, Card, Input } from '@/components/UI'
import { useAuth } from '@/context/AuthContext'

export default function AlumniRegister() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useAuth()
  const router = useRouter()

  const onSubmit = (e) => {
    e.preventDefault()
    login('alumni', name || 'Alumni')
    router.push('/alumni/dashboard')
  }

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-4">Alumni Register</h1>
      <Card className="p-6 space-y-4">
        <form onSubmit={onSubmit} className="space-y-4">
          <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} />
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button type="submit" className="w-full">
            Register
          </Button>
        </form>
        <p className="text-sm text-slate-600">
          Already have an account?{' '}
          <Link className="text-primary-600" href="/alumni/login">
            Login
          </Link>
        </p>
      </Card>
    </div>
  )
}

