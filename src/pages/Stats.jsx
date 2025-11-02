'use client'

import { Card } from '@/components/UI'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  Legend,
} from 'recharts'

const ctcTrend = [
  { year: '2021', avg: 7.2 },
  { year: '2022', avg: 8.4 },
  { year: '2023', avg: 9.1 },
  { year: '2024', avg: 10.2 },
  { year: '2025', avg: 11.4 },
]

const branchWise = [
  { branch: 'CSE', count: 120 },
  { branch: 'ECE', count: 90 },
  { branch: 'ME', count: 60 },
  { branch: 'EE', count: 55 },
  { branch: 'CE', count: 40 },
]

export default function Stats() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <h1 className="text-2xl font-bold">Placement Stats</h1>

      <Card className="p-5">
        <h3 className="font-semibold mb-3">Average CTC Trend</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={ctcTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis unit=" LPA" />
              <Tooltip />
              <Line type="monotone" dataKey="avg" stroke="#2563eb" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="p-5">
        <h3 className="font-semibold mb-3">Branch-wise Offers</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={branchWise}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="branch" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#60a5fa" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  )
}

