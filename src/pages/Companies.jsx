'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import SearchBar from '@/components/SearchBar'
import { Card } from '@/components/UI'
import { fetchCompanies } from '@/services/api'

export default function Companies() {
  const [companies, setCompanies] = useState([])
  const [query, setQuery] = useState('')
  const [role, setRole] = useState('')
  const [minCtc, setMinCtc] = useState('')

  useEffect(() => {
    fetchCompanies().then(setCompanies)
  }, [])

  const filtered = useMemo(() => {
    return companies.filter((c) => {
      const matchesName = c.name.toLowerCase().includes(query.toLowerCase())
      const matchesRole = role
        ? c.roles.some((r) => r.toLowerCase().includes(role.toLowerCase()))
        : true
      const matchesCtc = minCtc ? Number(c.ctc) >= Number(minCtc) : true
      return matchesName && matchesRole && matchesCtc
    })
  }, [companies, query, role, minCtc])

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">Companies</h1>

      <div className="grid md:grid-cols-3 gap-3 mb-6">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search by company name"
        />
        <input
          className="input"
          placeholder="Filter by role (e.g., SDE)"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />
        <input
          className="input"
          placeholder="Min CTC (LPA)"
          value={minCtc}
          onChange={(e) => setMinCtc(e.target.value)}
        />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((c) => (
          <Link key={c.id} href={`/companies/${c.id}`}>
            <Card className="p-5 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3">
                <img
                  src={c.logo}
                  alt="logo"
                  className="h-10 w-10 rounded"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
                <div>
                  <h3 className="font-semibold">{c.name}</h3>
                  <p className="text-sm text-slate-600">
                    CTC: {c.ctc} LPA • Roles: {c.roles.join(', ')}
                  </p>
                </div>
              </div>
              <p className="text-sm text-slate-600 mt-3">
                <span className="font-medium">Eligibility:</span> {c.eligibility}
              </p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}

