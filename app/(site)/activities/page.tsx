import { ScrollRevealProvider } from '@/components/scroll-reveal-provider'
import { ActivitiesHero } from '@/components/activities/activities-hero'
import { ActivitiesHackathon } from '@/components/activities/activities-hackathon'
import { ActivitiesRoundtable } from '@/components/activities/activities-roundtable'
import { ActivitiesOther } from '@/components/activities/activities-other'
import { ActivitiesRecord } from '@/components/activities/activities-record'
import { ActivitiesNextEvent } from '@/components/activities/activities-next-event'
import { getEvents, getFeaturedHackathon } from '@/lib/cms'
import { getConnpassUpcomingEvents } from '@/lib/connpass'
import { pageMetadata } from '@/lib/site-metadata'

export const metadata = pageMetadata({
  title: '活動内容・イベント実績｜岡山のエンジニアコミュニティ TechGuild',
  description:
    '岡山で開催しているエンジニア座談会、ハッカソン、セミナー、野営会の内容と、2025年3月からの開催実績を紹介します。',
  path: '/activities',
})

export const revalidate = 300

export default async function ActivitiesPage() {
  const [events, connpassEvents, featuredHackathon] = await Promise.all([
    getEvents(),
    getConnpassUpcomingEvents(),
    getFeaturedHackathon(),
  ])

  return (
    <ScrollRevealProvider>
      <ActivitiesHero />
      <ActivitiesHackathon featured={featuredHackathon} />
      <ActivitiesRoundtable />
      <ActivitiesOther />
      <ActivitiesRecord events={events} />
      <ActivitiesNextEvent connpassEvents={connpassEvents} />
    </ScrollRevealProvider>
  )
}
