import { pageMetadata } from '@/lib/site-metadata'
import { ScrollRevealProvider } from '@/components/scroll-reveal-provider'
import { StudentsHero } from '@/components/students/students-hero'
import { StudentsWhyJoin } from '@/components/students/students-why-join'
import { StudentsWhoFits } from '@/components/students/students-who-fits'
import { StudentsVoices } from '@/components/students/students-voices'
import { StudentsCta } from '@/components/students/students-cta'
import { getStudentVoices } from '@/lib/cms'
import { getConnpassUpcomingEvents } from '@/lib/connpass'

export const revalidate = 3600

export const metadata = pageMetadata({
  title: '学生の方へ｜岡山のITコミュニティ TechGuild',
  description:
    '岡山でプログラミングや開発を実践したい学生へ。現役エンジニアと一緒に、ハッカソンや座談会に参加できます。未経験でも歓迎です。',
  path: '/students',
})

export default async function StudentsPage() {
  const [voices, connpassEvents] = await Promise.all([
    getStudentVoices(),
    getConnpassUpcomingEvents(),
  ])

  return (
    <ScrollRevealProvider>
      <StudentsHero />
      <StudentsWhyJoin />
      <StudentsWhoFits />
      <StudentsVoices voices={voices} />
      <StudentsCta connpassEvents={connpassEvents} />
    </ScrollRevealProvider>
  )
}
