'use client'

import { useState } from 'react'
import { Input, Select, TextArea, Button, Card } from '@/components/UI'
import { submitExperience } from '@/services/api'

export default function ShareExperience() {
  const [form, setForm] = useState({
    name: '',
    year: '',
    company: '',
    role: '',
    rounds: '',
    tips: '',
    difficulty: '3',
    anonymous: false,
  })
  const [status, setStatus] = useState('')

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('Submitting...')
    await submitExperience(form)
    setStatus('Submitted! Thank you for contributing.')
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">Share Interview Experience</h1>
      <Card className="p-6">
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <Input
              label="Name"
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              placeholder="Your name"
            />
            <Input
              label="Year"
              value={form.year}
              onChange={(e) => update('year', e.target.value)}
              placeholder="2025"
            />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <Input
              label="Company"
              value={form.company}
              onChange={(e) => update('company', e.target.value)}
              placeholder="e.g., Google"
            />
            <Input
              label="Role"
              value={form.role}
              onChange={(e) => update('role', e.target.value)}
              placeholder="e.g., SWE"
            />
          </div>
          <TextArea
            label="Round Details"
            value={form.rounds}
            onChange={(e) => update('rounds', e.target.value)}
            placeholder="Round-wise breakdown"
          />
          <TextArea
            label="Tips"
            value={form.tips}
            onChange={(e) => update('tips', e.target.value)}
            placeholder="What helped, what to focus on"
          />
          <Select
            label="Difficulty"
            value={form.difficulty}
            onChange={(e) => update('difficulty', e.target.value)}
          >
            <option value="1">1 - Very Easy</option>
            <option value="2">2 - Easy</option>
            <option value="3">3 - Medium</option>
            <option value="4">4 - Hard</option>
            <option value="5">5 - Very Hard</option>
          </Select>
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={form.anonymous}
              onChange={(e) => update('anonymous', e.target.checked)}
            />
            Post anonymously
          </label>
          <div className="flex gap-3">
            <Button type="submit">Submit</Button>
            {status && <span className="text-slate-600 text-sm self-center">{status}</span>}
          </div>
        </form>
      </Card>
    </div>
  )
}

