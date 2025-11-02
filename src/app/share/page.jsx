import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ShareExperience from '@/pages/ShareExperience'

export default function ShareExperiencePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <ShareExperience />
      </main>
      <Footer />
    </div>
  )
}

