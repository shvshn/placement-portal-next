import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CompanyDetail from '@/pages/CompanyDetail'

export default function CompanyDetailPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <CompanyDetail />
      </main>
      <Footer />
    </div>
  )
}

