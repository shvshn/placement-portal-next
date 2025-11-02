import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AdminDashboard from '@/pages/AdminDashboard'

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <AdminDashboard />
      </main>
      <Footer />
    </div>
  )
}

