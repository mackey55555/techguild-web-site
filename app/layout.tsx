import type { Metadata } from 'next'
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SITE_NAME, SITE_URL } from '@/lib/site-metadata'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '700', '800', '900'],
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  weight: ['400', '500', '600', '700', '800'],
})

// canonical や OGP 画像を絶対URLに解決する基点は本番ドメインに固定する。
// canonical はページごとに設定し、ここには書かない（全ページに継承させないため）。
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'TechGuild — 学生と企業が、地域のITを一緒に育てる。',
  description:
    'TechGuildは、学生と企業が対等なパートナーとして共に学び、共につくるコミュニティです。ハッカソンや月次座談会・ディナーイベントを通じて、地域のIT人材育成を一緒に推進しています。',
  generator: 'v0.app',
  keywords: ['TechGuild', 'Tech Guild', 'コミュニティ', 'ハッカソン', '学生', '企業', 'IT', '共創', '地域'],
  openGraph: {
    title: 'TechGuild',
    description: '学生と企業が、地域のITを一緒に育てる。',
    siteName: SITE_NAME,
    locale: 'ja_JP',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja" data-scroll-behavior="smooth" className={`${playfair.variable} ${plusJakarta.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
