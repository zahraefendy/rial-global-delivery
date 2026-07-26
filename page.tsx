import { HeroSection } from '@/components/hero-section'
import { HowItWorks } from '@/components/how-it-works'
import { ShippingCalculator } from '@/components/shipping-calculator'
import { SiteHeader } from '@/components/site-header'

export default function Page() {
  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <main>
        <HeroSection />
        <ShippingCalculator />
        <HowItWorks />
      </main>
    </div>
  )
}
