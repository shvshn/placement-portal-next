import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Companies from '@/pages/Companies'

export default function CompaniesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Companies />
      </main>
      <Footer />
    </div>
  )
}

