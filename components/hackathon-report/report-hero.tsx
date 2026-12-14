import Image from 'next/image'
import type { Hackathon } from '@/lib/cms'
import type { HackathonReport } from '@/lib/hackathon-reports'

export function ReportHero({
  hackathon,
  report,
}: {
  hackathon: Hackathon
  report: HackathonReport
}) {
  return (
    <section
      className="relative pt-28 md:pt-32 pb-16 md:pb-24 px-6 md:px-10 overflow-hidden"
      style={{ backgroundColor: 'var(--cream)' }}
    >
      <span
        aria-hidden="true"
        className="hidden md:block select-none absolute"
        style={{
          fontFamily: 'var(--font-playfair)',
          fontWeight: 900,
          fontSize: 'clamp(80px, 18vw, 240px)',
          color: 'var(--forest)',
          opacity: 0.04,
          bottom: '4%',
          left: '-2%',
          lineHeight: 1,
          letterSpacing: '-0.04em',
          whiteSpace: 'nowrap',
        }}
      >
        REPORT
      </span>

      <div className="max-w-7xl mx-auto relative grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
        <div className="md:col-span-7">
          <p
            className="text-xs uppercase tracking-widest font-bold mb-6 reveal"
            style={{ color: 'var(--terra)', letterSpacing: '0.25em' }}
          >
            Hackathon Report
          </p>

          <h1 className="font-serif font-black leading-tight reveal" style={{ color: 'var(--forest)' }}>
            <span className="block" style={{ fontSize: 'clamp(30px, 5vw, 62px)' }}>
              {hackathon.title}
            </span>
            {hackathon.subtitle && (
              <span
                className="block font-bold mt-3"
                style={{ fontSize: 'clamp(17px, 2.6vw, 30px)', color: 'var(--terra)' }}
              >
                {hackathon.subtitle}
              </span>
            )}
          </h1>

          <div className="h-1 w-24 my-8 reveal" style={{ backgroundColor: 'var(--gold)' }} />

          <p
            className="stamp-border px-4 py-2 text-base md:text-lg font-bold tracking-widest reveal"
            style={{ backgroundColor: 'var(--gold)', color: 'var(--forest)' }}
          >
            開催レポート
          </p>

          <p
            className="mt-6 text-base md:text-lg font-bold leading-relaxed reveal"
            style={{ color: 'var(--forest)' }}
          >
            {report.dateVenueLabel.date}
            <br />
            {report.dateVenueLabel.venue}
          </p>
        </div>

        <div className="md:col-span-5 reveal">
          <div
            className="relative w-full aspect-[4/5] border-2 overflow-hidden"
            style={{ borderColor: 'var(--forest)', boxShadow: '8px 8px 0 var(--gold)' }}
          >
            <Image
              src={report.heroPhoto.src}
              alt={report.heroPhoto.alt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 500px"
              className="object-cover object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
