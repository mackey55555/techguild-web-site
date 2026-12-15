import { ScrollRevealProvider } from '@/components/scroll-reveal-provider'
import { CompaniesHero } from '@/components/companies/companies-hero'
import { CompaniesCoCreate } from '@/components/companies/companies-co-create'
import { CompaniesWhyNow } from '@/components/companies/companies-why-now'
import { CompaniesInvolvement } from '@/components/companies/companies-involvement'
import { CompaniesWhoFits } from '@/components/companies/companies-who-fits'
import { CompaniesCta } from '@/components/companies/companies-cta'
import { pageMetadata } from '@/lib/site-metadata'

export const metadata = pageMetadata({
  title: '企業の方へ｜岡山のエンジニアコミュニティ TechGuild',
  description:
    '岡山の学生・エンジニアと接点を持ちたい企業へ。ハッカソンへの協賛、座談会への社員参加など、TechGuild との関わり方を紹介します。',
  path: '/companies',
})

export default function CompaniesPage() {
  return (
    <ScrollRevealProvider>
      <CompaniesHero />
      <CompaniesCoCreate />
      <CompaniesWhyNow />
      <CompaniesInvolvement />
      <CompaniesWhoFits />
      <CompaniesCta />
    </ScrollRevealProvider>
  )
}
