import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AdminLogin from '@/pages/AdminLogin'

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <AdminLogin />
      </main>
      <Footer />
    </div>
  )
}

