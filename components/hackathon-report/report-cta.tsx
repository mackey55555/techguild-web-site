import Link from 'next/link'
import type { Hackathon } from '@/lib/cms'
import type { HackathonReport } from '@/lib/hackathon-reports'
import { CONNPASS_GROUP_URL } from '@/lib/connpass'

export function ReportCta({
  hackathon,
  report,
}: {
  hackathon: Hackathon
  report: HackathonReport
}) {
  return (
    <section
      className="relative py-24 md:py-32 px-6 md:px-10 clip-diagonal-top text-center"
      style={{ backgroundColor: 'var(--forest)' }}
    >
      <div className="max-w-2xl mx-auto flex flex-col items-center gap-8">
        <p className="text-base md:text-lg leading-loose text-balance reveal" style={{ color: 'var(--cream)' }}>
          {report.closing}
        </p>
        <a
          href={CONNPASS_GROUP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold inline-flex items-center justify-center px-8 py-4 rounded-full border-[1.5px] text-base font-bold reveal"
        >
          connpassでイベントを見る
        </a>
        <Link
          href={`/hackathon/${hackathon.slug}`}
          className="text-sm underline underline-offset-4 reveal"
          style={{ color: 'var(--cream)' }}
        >
          イベントページに戻る
        </Link>
      </div>
    </section>
  )
}
