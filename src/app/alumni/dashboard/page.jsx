import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AlumniDashboard from '@/pages/AlumniDashboard'

export default function AlumniDashboardPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <AlumniDashboard />
      </main>
      <Footer />
    </div>
  )
}

