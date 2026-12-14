import Image from 'next/image'
import type { HackathonReport } from '@/lib/hackathon-reports'
import { ReportHeading } from '@/components/hackathon-report/report-heading'

export function ReportGallery({ report }: { report: HackathonReport }) {
  return (
    <section className="py-20 md:py-28 px-6 md:px-10" style={{ backgroundColor: '#ffffff' }}>
      <div className="max-w-7xl mx-auto">
        <ReportHeading label="Gallery" title="フォトギャラリー" />
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-8 md:gap-x-6">
          {report.gallery.map((photo) => (
            <li key={photo.src} className="reveal">
              <figure>
                <div
                  className="relative w-full aspect-[4/3] border-2 overflow-hidden"
                  style={{ borderColor: 'var(--forest)' }}
                >
                  {/* next/image は priority を付けない限り遅延読み込みになる */}
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-sm font-bold" style={{ color: 'var(--forest)' }}>
                  {photo.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
