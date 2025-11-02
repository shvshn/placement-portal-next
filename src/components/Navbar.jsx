'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const pathname = usePathname()

  const linkClass = (path) =>
    `px-3 py-2 rounded-lg text-sm font-medium ${
      pathname === path
        ? 'bg-primary-600 text-white'
        : 'text-slate-700 hover:bg-slate-100'
    }`

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-lg bg-primary-600 text-white grid place-items-center font-bold">
              CP
            </div>
            <span className="font-semibold text-slate-800">Campus Placement Portal</span>
          </Link>
          <nav className="hidden md:flex items-center gap-2">
            <Link href="/" className={linkClass('/')}>
              Home
            </Link>
            <Link href="/companies" className={linkClass('/companies')}>
              Companies
            </Link>
            <Link href="/share" className={linkClass('/share')}>
              Share Experience
            </Link>
            <Link href="/stats" className={linkClass('/stats')}>
              Stats
            </Link>
            <Link href="/alumni/login" className={linkClass('/alumni/login')}>
              Alumni
            </Link>
            <Link href="/admin/login" className={linkClass('/admin/login')}>
              Admin
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}

