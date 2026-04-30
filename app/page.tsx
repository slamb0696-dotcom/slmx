import { Hero } from '@/components/Hero'
import { Features } from '@/components/Features'
import { HowItWorks } from '@/components/HowItWorks'
import { Modules } from '@/components/Modules'
import { Testimonials } from '@/components/Testimonials'
import { CTASection } from '@/components/CTASection'

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <HowItWorks />
      <Modules />
      <Testimonials />
      <CTASection />
    </>
  )
}
