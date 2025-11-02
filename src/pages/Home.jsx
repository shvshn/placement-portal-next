'use client'

import Link from 'next/link'
import { Button, Card } from '@/components/UI'

export default function Home() {
  return (
    <div>
      <section className="bg-gradient-to-b from-primary-50 to-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
                Campus Placement & Interview Experience Portal
              </h1>
              <p className="mt-4 text-slate-600">
                Share and explore real interview experiences, browse company details, and analyze
                placement trends across our campus.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/companies">
                  <Button>Browse Companies</Button>
                </Link>
                <Link href="/share">
                  <Button variant="outline">Share Experience</Button>
                </Link>
                <Link href="/stats">
                  <Button variant="outline">View Stats</Button>
                </Link>
              </div>
            </div>
            <Card className="p-6 md:p-8">
              <ul className="space-y-3 text-slate-700">
                <li>• Company insights: roles, CTC, eligibility, process</li>
                <li>• Student & alumni interview experiences</li>
                <li>• Placement analytics and trends</li>
                <li>• Alumni portal to contribute and mentor</li>
                <li>• Admin moderation and company management</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card className="p-5">
            <h3 className="font-medium">Top Companies</h3>
            <p className="text-sm text-slate-600 mt-1">See roles, packages, and criteria</p>
            <Link href="/companies" className="mt-3 inline-block text-primary-600">
              Explore →
            </Link>
          </Card>
          <Card className="p-5">
            <h3 className="font-medium">Share Your Experience</h3>
            <p className="text-sm text-slate-600 mt-1">Help peers with your insights</p>
            <Link href="/share" className="mt-3 inline-block text-primary-600">
              Contribute →
            </Link>
          </Card>
          <Card className="p-5">
            <h3 className="font-medium">Placement Stats</h3>
            <p className="text-sm text-slate-600 mt-1">Trends across branches and roles</p>
            <Link href="/stats" className="mt-3 inline-block text-primary-600">
              Analyze →
            </Link>
          </Card>
        </div>
      </section>
    </div>
  )
}

