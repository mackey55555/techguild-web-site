import type { HackathonReport } from '@/lib/hackathon-reports'
import { ReportHeading } from '@/components/hackathon-report/report-heading'

export function ReportOverview({ report }: { report: HackathonReport }) {
  return (
    <section className="py-20 md:py-28 px-6 md:px-10" style={{ backgroundColor: '#ffffff' }}>
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl space-y-5 mb-20">
          {report.lead.map((text) => (
            <p
              key={text}
              className="text-base md:text-lg leading-loose reveal"
              style={{ color: 'var(--forest)' }}
            >
              {text}
            </p>
          ))}
        </div>

        <ReportHeading label="Overview" title="開催概要" className="mb-10" />
        <table
          className="w-full text-left border-t-2 reveal"
          style={{ borderColor: 'var(--forest)', color: 'var(--forest)' }}
        >
          <tbody>
            {report.overview.map((row) => (
              <tr
                key={row.label}
                className="block md:table-row border-b py-4 md:py-0"
                style={{ borderColor: 'var(--border)' }}
              >
                <th
                  scope="row"
                  className="block md:table-cell md:w-48 md:py-5 md:pr-6 text-sm font-bold tracking-widest align-top"
                  style={{ color: 'var(--terra)' }}
                >
                  {row.label}
                </th>
                <td className="block md:table-cell mt-1 md:mt-0 md:py-5 text-base font-medium leading-relaxed">
                  {row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
