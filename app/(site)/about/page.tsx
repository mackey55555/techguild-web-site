import { ScrollRevealProvider } from '@/components/scroll-reveal-provider'
import { AboutHero } from '@/components/about/about-hero'
import { AboutExistence } from '@/components/about/about-existence'
import { AboutMission } from '@/components/about/about-mission'
import { AboutVision } from '@/components/about/about-vision'
import { AboutValues } from '@/components/about/about-values'
import { AboutTimeline } from '@/components/about/about-timeline'
import { AboutOrganizer } from '@/components/about/about-organizer'
import { getRoadmap, getSiteStats, extractOrganizer } from '@/lib/cms'
import { pageMetadata } from '@/lib/site-metadata'

export const metadata = pageMetadata({
  title: 'TechGuildについて｜岡山のエンジニアコミュニティ',
  description:
    '岡山のエンジニアコミュニティ TechGuild の立ち上げの経緯、ミッション、ロードマップ、主催者を紹介します。',
  path: '/about',
})

export const revalidate = 86400

export default async function AboutPage() {
  const [roadmap, stats] = await Promise.all([
    getRoadmap(),
    getSiteStats(),
  ])
  const organizer = extractOrganizer(stats)

  return (
    <ScrollRevealProvider>
      <AboutHero />
      <AboutExistence />
      <AboutMission />
      <AboutVision />
      <AboutValues />
      <AboutTimeline milestones={roadmap} />
      <AboutOrganizer organizer={organizer} />
    </ScrollRevealProvider>
  )
}
