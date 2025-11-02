export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-slate-600 flex flex-col md:flex-row items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} Campus Placement & Interview Experience Portal</p>
        <p>Built with Next.js, Tailwind CSS, and Recharts</p>
      </div>
    </footer>
  )
}

