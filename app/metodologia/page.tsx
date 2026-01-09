import { MethodologyHero } from "@/components/methodology-hero"
import { MethodologyDetails } from "@/components/methodology-details"
import { CTASection } from "@/components/cta-section"

export default function MethodologyPage() {
  return (
    <main className="min-h-screen">
      <MethodologyHero />
      <MethodologyDetails />
      <CTASection />
    </main>
  )
}
