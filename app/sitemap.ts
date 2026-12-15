import type { MetadataRoute } from 'next'
import { getHackathons } from '@/lib/cms'
import { getHackathonReportSlugs } from '@/lib/hackathon-reports'
import { SITE_URL } from '@/lib/site-metadata'

// lastModified は正確な更新日が取れないため入れない（ビルド日時で代用しない）
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = ['/', '/about', '/activities', '/hackathon', '/students', '/companies']
  const hackathons = await getHackathons()
  const hackathonPaths = hackathons.map((h) => `/hackathon/${h.slug}`)
  const reportSlugs = new Set(getHackathonReportSlugs())
  const reportPaths = hackathons
    .filter((h) => reportSlugs.has(h.slug))
    .map((h) => `/hackathon/${h.slug}/report`)

  return [...staticPaths, ...hackathonPaths, ...reportPaths].map((path) => ({
    url: `${SITE_URL}${path}`,
  }))
}
