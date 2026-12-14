import type { HackathonReport } from '@/lib/hackathon-reports'
import { DayColumn } from '@/components/hackathon/hackathon-timetable'
import { ReportHeading } from '@/components/hackathon-report/report-heading'

export function ReportSchedule({ report }: { report: HackathonReport }) {
  return (
    <section className="py-20 md:py-28 px-6 md:px-10" style={{ backgroundColor: 'var(--cream)' }}>
      <div className="max-w-7xl mx-auto">
        <ReportHeading label="Timetable" title="2日間の流れ" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {report.schedule.map((d) => (
            <DayColumn key={d.day} day={d.day} items={d.items} dateLabel={d.dateLabel} />
          ))}
        </div>
      </div>
    </section>
  )
}
