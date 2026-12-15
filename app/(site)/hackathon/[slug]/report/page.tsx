import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ScrollRevealProvider } from '@/components/scroll-reveal-provider'
import { HackathonSponsors } from '@/components/hackathon/hackathon-sponsors'
import { ReportHero } from '@/components/hackathon-report/report-hero'
import { ReportOverview } from '@/components/hackathon-report/report-overview'
import { ReportSchedule } from '@/components/hackathon-report/report-schedule'
import { ReportGallery } from '@/components/hackathon-report/report-gallery'
import { ReportAward } from '@/components/hackathon-report/report-award'
import { ReportWorks } from '@/components/hackathon-report/report-works'
import { ReportSurvey } from '@/components/hackathon-report/report-survey'
import { ReportVoices } from '@/components/hackathon-report/report-voices'
import { ReportCta } from '@/components/hackathon-report/report-cta'
import { getHackathon } from '@/lib/cms'
import { getHackathonReport, getHackathonReportSlugs } from '@/lib/hackathon-reports'
import { pageMetadata } from '@/lib/site-metadata'

export const revalidate = 300

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getHackathonReportSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const report = getHackathonReport(slug)
  if (!report) return {}

  const { metaTitle: title, metaDescription: description, ogImage } = report

  return pageMetadata({
    title: `${title} | TechGuild`,
    ogTitle: title,
    description,
    path: `/hackathon/${slug}/report`,
    type: 'article',
    images: [ogImage],
  })
}

export default async function HackathonReportPage({ params }: Props) {
  const { slug } = await params
  const report = getHackathonReport(slug)
  const hackathon = await getHackathon(slug)
  if (!report || !hackathon) notFound()

  return (
    <ScrollRevealProvider>
      <ReportHero hackathon={hackathon} report={report} />
      <ReportOverview report={report} />
      <ReportSchedule report={report} />
      <ReportGallery report={report} />
      <ReportAward report={report} />
      <ReportWorks report={report} />
      <ReportSurvey report={report} />
      <ReportVoices report={report} />
      <HackathonSponsors
        hackathon={hackathon}
        heading={report.sponsorHeading}
        lead={report.sponsorLead}
      />
      <ReportCta hackathon={hackathon} report={report} />
    </ScrollRevealProvider>
  )
}
