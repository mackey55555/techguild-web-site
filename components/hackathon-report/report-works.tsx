import type { HackathonReport } from '@/lib/hackathon-reports'
import { ReportHeading } from '@/components/hackathon-report/report-heading'

export function ReportWorks({ report }: { report: HackathonReport }) {
  return (
    <section className="py-20 md:py-28 px-6 md:px-10" style={{ backgroundColor: 'var(--cream)' }}>
      <div className="max-w-7xl mx-auto">
        <ReportHeading label="Works" title="作品紹介" />
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {report.works.map((work) => (
            <li
              key={work.team}
              className="reveal flex flex-col p-6 md:p-8 border-2"
              style={{
                borderColor: 'var(--forest)',
                backgroundColor: '#ffffff',
                color: 'var(--forest)',
              }}
            >
              <p className="text-sm font-bold mb-2" style={{ color: 'var(--terra)' }}>
                {work.team}
              </p>
              <h3 className="font-serif font-black text-2xl md:text-3xl leading-snug">{work.title}</h3>
              <p className="text-base font-bold leading-relaxed mt-3">{work.catchCopy}</p>
              <p className="text-base leading-relaxed mt-4 mb-6" style={{ opacity: 0.8 }}>
                {work.description}
              </p>
              <p
                className="mt-auto pt-4 border-t text-sm leading-relaxed"
                style={{ borderColor: 'var(--border)' }}
              >
                <span className="font-bold mr-3">使用技術</span>
                {work.tech.join(', ')}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
