'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Card, Button } from '@/components/UI'
import { fetchCompanyById, fetchExperiencesByCompany } from '@/services/api'

export default function CompanyDetail() {
  const params = useParams()
  const companyId = params?.companyId
  const [company, setCompany] = useState(null)
  const [experiences, setExperiences] = useState([])

  useEffect(() => {
    if (companyId) {
      fetchCompanyById(companyId).then(setCompany)
      fetchExperiencesByCompany(companyId).then(setExperiences)
    }
  }, [companyId])

  if (!company) return <div className="max-w-6xl mx-auto px-4 py-8">Loading...</div>

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center gap-4">
        <img
          src={company.logo}
          alt="logo"
          className="h-12 w-12 rounded"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
        <div>
          <h1 className="text-2xl font-bold">{company.name}</h1>
          <p className="text-slate-600">{company.description}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="p-5">
          <h3 className="font-semibold">Roles Offered</h3>
          <p className="text-slate-600 text-sm mt-2">{company.roles.join(', ')}</p>
        </Card>
        <Card className="p-5">
          <h3 className="font-semibold">CTC</h3>
          <p className="text-slate-600 text-sm mt-2">{company.ctc} LPA</p>
        </Card>
        <Card className="p-5">
          <h3 className="font-semibold">Eligibility</h3>
          <p className="text-slate-600 text-sm mt-2">{company.eligibility}</p>
        </Card>
      </div>

      <Card className="p-5">
        <h3 className="font-semibold">Application Process</h3>
        <p className="text-slate-600 text-sm mt-2">
          {company.process || 'Online Assessment → Technical Interviews → HR'}
        </p>
      </Card>

      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Interview Experiences</h2>
        <Link href="/share">
          <Button>Share Your Experience</Button>
        </Link>
      </div>
      <div className="grid gap-3">
        {experiences.map((e) => (
          <Card key={e.id} className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">
                  {e.name} • {e.year}
                </p>
                <p className="text-sm text-slate-600">
                  Role: {e.role} • Difficulty: {e.difficulty}/5
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-700 mt-2">
              <span className="font-medium">Rounds:</span> {e.rounds}
            </p>
            <p className="text-sm text-slate-700 mt-2">
              <span className="font-medium">Tips:</span> {e.tips}
            </p>
          </Card>
        ))}
        {experiences.length === 0 && (
          <p className="text-slate-600">No experiences yet. Be the first to share!</p>
        )}
      </div>
    </div>
  )
}

