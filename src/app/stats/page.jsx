import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Stats from '@/pages/Stats'

export default function StatsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Stats />
      </main>
      <Footer />
    </div>
  )
}

