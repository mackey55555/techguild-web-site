import type { Metadata } from 'next'

// canonical・sitemap・構造化データの基点。プレビューやローカルでも本番のURLを指す。
export const SITE_URL = 'https://techguild.jp'
export const SITE_NAME = 'TechGuild'

// app/opengraph-image.png / twitter-image.png（サイト共通の画像）。
// ページ側で openGraph を設定するとファイルの画像が引き継がれないため、明示して指定する。
const DEFAULT_IMAGE_ALT = 'TechGuild — 学生と企業が、地域のITを一緒に育てる。'
const DEFAULT_OG_IMAGES = [
  { url: '/opengraph-image.png', width: 1200, height: 630, alt: DEFAULT_IMAGE_ALT },
]
const DEFAULT_TWITTER_IMAGES = [
  { url: '/twitter-image.png', width: 1200, height: 630, alt: DEFAULT_IMAGE_ALT },
]

type PageMetadataInput = {
  title: string
  description: string
  // サイト内のパス（例: '/about'）。canonical と og:url に使う
  path: string
  // og:title / twitter:title。省略時は title と同じ
  ogTitle?: string
  // 省略時はサイト共通の OGP 画像を使う
  images?: string[]
  type?: 'website' | 'article'
}

// Next.js は子ページで openGraph / twitter を定義すると親の設定を丸ごと置き換えるため、
// site_name・locale・type などの共通項目はここで毎回まとめて指定する。
export function pageMetadata({
  title,
  description,
  path,
  ogTitle = title,
  images,
  type = 'website',
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: ogTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: 'ja_JP',
      type,
      images: images ?? DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
      images: images ?? DEFAULT_TWITTER_IMAGES,
    },
  }
}
