import type { HackathonReport } from '@/lib/hackathon-reports'
import { ReportHeading } from '@/components/hackathon-report/report-heading'

export function ReportVoices({ report }: { report: HackathonReport }) {
  return (
    <section
      className="py-20 md:py-28 px-6 md:px-10 clip-diagonal-both"
      style={{ backgroundColor: 'var(--forest)' }}
    >
      <div className="max-w-7xl mx-auto py-4">
        <ReportHeading label="Voices" title="参加者の声" onDark />
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-10">
          {report.voices.map((voice) => (
            <li key={voice.quote} className="reveal">
              <figure className="pl-6 border-l-2" style={{ borderColor: 'var(--gold)' }}>
                <blockquote
                  className="text-base md:text-lg leading-loose"
                  style={{ color: 'var(--cream)' }}
                >
                  「{voice.quote}」
                </blockquote>
                <figcaption className="mt-3 text-sm font-bold" style={{ color: 'var(--gold)' }}>
                  {voice.role}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
