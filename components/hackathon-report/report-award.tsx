import Image from 'next/image'
import type { HackathonReport } from '@/lib/hackathon-reports'

export function ReportAward({ report }: { report: HackathonReport }) {
  const { award } = report

  return (
    <section
      className="relative py-24 md:py-32 px-6 md:px-10 clip-diagonal-both"
      style={{ backgroundColor: 'var(--forest)' }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-7 reveal">
          <div
            className="relative w-full aspect-[4/3] border-2 overflow-hidden"
            style={{ borderColor: 'var(--gold)' }}
          >
            <Image
              src={award.photo.src}
              alt={award.photo.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 720px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-5" style={{ color: 'var(--cream)' }}>
          <p
            className="inline-block px-4 py-2 text-base font-bold tracking-widest mb-6 reveal"
            style={{ backgroundColor: 'var(--gold)', color: 'var(--forest)' }}
          >
            {award.label}
          </p>
          <p className="text-sm font-bold mb-2 reveal" style={{ color: 'var(--gold)' }}>
            {award.team}
          </p>
          <h2
            className="font-serif font-black leading-tight reveal-clip"
            style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}
          >
            {award.title}
          </h2>
          <p className="font-serif font-bold text-lg md:text-xl mt-4 reveal">{award.catchCopy}</p>
          <p className="text-base leading-relaxed mt-6 reveal" style={{ opacity: 0.85 }}>
            {award.description}
          </p>
          <p className="text-sm leading-relaxed mt-6 reveal">
            <span className="font-bold mr-3" style={{ color: 'var(--gold)' }}>
              使用技術
            </span>
            {award.tech.join(', ')}
          </p>
        </div>
      </div>
    </section>
  )
}
