import { CONNPASS_GROUP_URL } from '@/lib/connpass'
import { SITE_NAME, SITE_URL } from '@/lib/site-metadata'

// 法人ではないため、法人格を示す項目（legalName など）は入れない
const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  alternateName: ['Tech Guild', 'テックギルド', '岡山エンジニアコミュニティ'],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/apple-icon.png`,
  description: '岡山のエンジニアコミュニティ。毎月のイベントやハッカソンを開催。',
  foundingDate: '2025-03',
  areaServed: { '@type': 'AdministrativeArea', name: '岡山県' },
  sameAs: [CONNPASS_GROUP_URL, 'https://x.com/Tech_Guild_SNS'],
}

export function OrganizationJsonLd() {
  return (
    <script
      type="application/ld+json"
      // 固定の値のみ。< を エスケープして </script> での途切れを防ぐ
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organization).replace(/</g, '\\u003c'),
      }}
    />
  )
}
