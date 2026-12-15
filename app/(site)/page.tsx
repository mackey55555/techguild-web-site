import { ScrollRevealProvider } from '@/components/scroll-reveal-provider'
import { HomeHero } from '@/components/home/home-hero'
import { HomeHackathonBanner } from '@/components/home/home-hackathon-banner'
import { HomeNextEvent } from '@/components/home/home-next-event'
import { HomeMVV } from '@/components/home/home-mvv'
import { HomeActivities } from '@/components/home/home-activities'
import { HomeTrackRecord } from '@/components/home/home-track-record'
import { HomeCommunityFeel } from '@/components/home/home-community-feel'
import { HomeDualCta } from '@/components/home/home-dual-cta'
import { HomeFaq } from '@/components/home/home-faq'
import { OrganizationJsonLd } from '@/components/home/organization-json-ld'
import { getSiteStats, getActivitySummary, getFeaturedHackathon } from '@/lib/cms'
import { getConnpassUpcomingEvents } from '@/lib/connpass'
import { pageMetadata } from '@/lib/site-metadata'

export const metadata = pageMetadata({
  title: 'TechGuild｜岡山のエンジニアコミュニティ（座談会・ハッカソン）',
  description:
    'TechGuild（テックギルド）は、岡山のエンジニアコミュニティです。毎月のイベントやハッカソンを開催。現役エンジニアから学生、初学者まで、技術や仕事の話を気軽にできる場です。',
  path: '/',
})

export const revalidate = 3600

export default async function HomePage() {
  const [stats, summary, connpassEvents, featuredHackathon] = await Promise.all([
    getSiteStats(),
    getActivitySummary(),
    getConnpassUpcomingEvents(),
    getFeaturedHackathon(),
  ])

  return (
    <ScrollRevealProvider>
      <OrganizationJsonLd />
      <HomeHero />
      <HomeHackathonBanner hackathon={featuredHackathon} />
      <HomeNextEvent events={connpassEvents} />
      <HomeMVV />
      <HomeActivities eventCount={summary.eventCount} />
      <HomeTrackRecord
        participantCount={stats.participantCount}
        eventCount={summary.eventCount}
        periodLabel={summary.periodLabel}
        tagline={stats.tagline}
      />
      <HomeCommunityFeel />
      <HomeFaq />
      <HomeDualCta />
    </ScrollRevealProvider>
  )
}
