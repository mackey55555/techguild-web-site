import type { ReactNode } from 'react'
import { CONNPASS_GROUP_URL } from '@/lib/connpass'

// 回答は <details> の中に置き、閉じていても初期 HTML に含まれるようにする
const faqs: { question: string; answer: ReactNode }[] = [
  {
    question: 'どんな人が参加できますか？',
    answer:
      '岡山在住、または岡山に関わりのあるエンジニアや学生が対象です。Web、組み込み、インフラなどの分野や、会社員・フリーランスなどの立場は問いません。',
  },
  {
    question: '初心者や未経験でも参加できますか？',
    answer: 'はい。初学者からベテランまで歓迎しています。',
  },
  {
    question: '参加費はかかりますか？',
    answer:
      'イベントの参加費は基本無料です。懇親会は実費をご負担いただきます。金額は各イベントページでご確認ください。',
  },
  {
    question: '座談会では何をしますか？',
    answer: '技術や仕事、趣味の話などを自由に話します。決まった議題はありません。',
  },
  {
    question: '懇親会だけ、座談会だけの参加もできますか？',
    answer: 'はい、どちらか一方だけでも参加できます。',
  },
  {
    question: 'どこから申し込めますか？',
    answer: (
      <>
        <a
          href={CONNPASS_GROUP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 font-bold"
          style={{ color: 'var(--terra)' }}
        >
          connpass
        </a>
        のイベントページからお申し込みください。
      </>
    ),
  },
]

export function HomeFaq() {
  return (
    <section className="py-20 md:py-28 px-6 md:px-10" style={{ backgroundColor: '#ffffff' }}>
      <div className="max-w-4xl mx-auto">
        <p
          className="text-xs uppercase tracking-widest font-bold mb-4 reveal"
          style={{ color: 'var(--terra)', letterSpacing: '0.25em' }}
        >
          FAQ
        </p>
        <h2
          className="font-serif font-black leading-tight mb-10 reveal-clip"
          style={{ fontSize: 'clamp(26px, 4.5vw, 52px)', color: 'var(--forest)' }}
        >
          よくある質問
        </h2>

        <ul className="border-t-2" style={{ borderColor: 'var(--forest)' }}>
          {faqs.map((f) => (
            <li key={f.question} className="border-b-2 reveal" style={{ borderColor: 'var(--forest)' }}>
              <details className="group">
                <summary
                  className="flex items-center justify-between gap-4 cursor-pointer list-none py-5 font-bold text-base md:text-lg"
                  style={{ color: 'var(--forest)' }}
                >
                  {f.question}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--terra)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    aria-hidden="true"
                    className="shrink-0 transition-transform duration-200 group-open:rotate-45"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </summary>
                <p
                  className="pb-5 text-sm md:text-base leading-relaxed"
                  style={{ color: 'var(--forest)', opacity: 0.75 }}
                >
                  {f.answer}
                </p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
