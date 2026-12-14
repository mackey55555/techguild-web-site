import type { HackathonReport } from '@/lib/hackathon-reports'
import { ReportHeading } from '@/components/hackathon-report/report-heading'

function Count({ value, size }: { value: number; size: string }) {
  return (
    <span className="font-serif font-black leading-none" style={{ fontSize: size }}>
      {value}
      <span className="text-xl md:text-2xl ml-1">名</span>
    </span>
  )
}

export function ReportSurvey({ report }: { report: HackathonReport }) {
  const { survey } = report

  return (
    <section
      className="py-20 md:py-28 px-6 md:px-10"
      style={{ backgroundColor: '#ffffff', color: 'var(--forest)' }}
    >
      <div className="max-w-7xl mx-auto">
        <ReportHeading label="Survey" title="参加者アンケートより" className="mb-4" />
        <p className="text-sm mb-12 reveal" style={{ opacity: 0.7 }}>
          回答{survey.respondents}名
        </p>

        <dl className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          {survey.highlights.map((h) => (
            <div key={h.label} className="reveal pt-6 border-t-2" style={{ borderColor: 'var(--forest)' }}>
              <dt className="text-base font-bold mb-4">{h.label}</dt>
              <dd>
                <Count value={h.count} size="clamp(72px, 11vw, 128px)" />
                <p className="text-base leading-relaxed mt-4">{h.note}</p>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 pt-6 border-t-2 reveal" style={{ borderColor: 'var(--forest)' }}>
          <h3 className="text-base font-bold mb-6">{survey.gainsLabel}</h3>
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-10">
            {survey.gains.map((g) => (
              <div
                key={g.label}
                className="flex sm:flex-col-reverse items-center sm:items-start justify-between sm:justify-end gap-3"
              >
                <dt className="text-base leading-snug">{g.label}</dt>
                <dd className="shrink-0">
                  <Count value={g.count} size="clamp(44px, 6vw, 72px)" />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
