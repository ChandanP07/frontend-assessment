import { Suspense } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ServicesGrid } from "@/components/services-grid"
import { StatsSection } from "@/components/stats-section"
import { HowItWorks } from "@/components/how-it-works"
import { TestimonialsSection } from "@/components/testimonials-section"
import { FeaturesSection } from "@/components/features-section"
import { CTASection } from "@/components/cta-section"
import { FAQSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"

function PageSkeleton() {
  return <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white" />
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Suspense fallback={<PageSkeleton />}>
        <HeroSection />
        <StatsSection />
        <ServicesGrid />
        <HowItWorks />
        <TestimonialsSection />
        <FeaturesSection />
        <FAQSection />
        <CTASection />
      </Suspense>
      <Footer />
    </main>
  )
}
