import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AlumniRegister from '@/pages/AlumniRegister'

export default function AlumniRegisterPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <AlumniRegister />
      </main>
      <Footer />
    </div>
  )
}

