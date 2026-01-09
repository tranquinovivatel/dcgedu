import { AboutHero } from "@/components/about-hero"
import { AboutMission } from "@/components/about-mission"
import { AboutTeam } from "@/components/about-team"
import { PartnersSection } from "@/components/partners-section"
import { CTASection } from "@/components/cta-section"

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <AboutHero />
      <AboutMission />
      <AboutTeam />
      <PartnersSection />
      <CTASection />
    </main>
  )
}
