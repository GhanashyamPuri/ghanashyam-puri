import HeroSection from "../components/hero/HeroSection"
import Footer from "../components/layout/Footer"
import Navbar from "../components/layout/Navbar"

function Index() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
      </main>

      <Footer />
    </div>
  )
}

export default Index