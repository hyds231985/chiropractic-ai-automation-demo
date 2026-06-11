import Navbar from '@/components/marketing/Navbar'
import HeroSection from '@/components/marketing/HeroSection'
import StatsBar from '@/components/marketing/StatsBar'
import BenefitsSection from '@/components/marketing/BenefitsSection'
import HowItWorksSection from '@/components/marketing/HowItWorksSection'
import ROICalculator from '@/components/marketing/ROICalculator'
import TestimonialsSection from '@/components/marketing/TestimonialsSection'
import FinalCTASection from '@/components/marketing/FinalCTASection'
import Footer from '@/components/marketing/Footer'

export const metadata = {
  title: 'ChiroAI — AI Automation for Chiropractic Clinics',
  description:
    'Capture every lead, recover missed calls, automate reviews and reports. The AI suite built for chiropractors.',
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <StatsBar />
      <BenefitsSection />
      <HowItWorksSection />
      <ROICalculator />
      <TestimonialsSection />
      <FinalCTASection />
      <Footer />
    </div>
  )
}
