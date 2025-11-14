import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { FeaturedProducts } from '@/components/featured-products'
import { GlitchBanner } from '@/components/glitch-banner'
import { NewArrivals } from '@/components/new-arrivals'
import { SpecialCollection } from '@/components/special-collection'
import { Footer } from '@/components/footer'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <FeaturedProducts />
        <GlitchBanner />
        <NewArrivals />
        <SpecialCollection />
      </main>
      <Footer />
    </div>
  )
}
