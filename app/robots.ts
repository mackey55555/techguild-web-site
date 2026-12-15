import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site-metadata'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // CMS（Keystatic）の管理画面と API は検索に載せない
      disallow: ['/keystatic', '/api/'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
