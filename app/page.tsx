import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import MenuSection from '@/components/MenuSection'
import GardenSection from '@/components/GardenSection'
import BookingSection from '@/components/BookingSection'
import LocationSection from '@/components/LocationSection'
import SocialSection from '@/components/SocialSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="grain">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <MenuSection />
      <GardenSection />
      <BookingSection />
      <LocationSection />
      <SocialSection />
      <Footer />
    </main>
  )
}
