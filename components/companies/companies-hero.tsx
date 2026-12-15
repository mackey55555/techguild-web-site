export function CompaniesHero() {
  return (
    <section
      className="relative pt-32 pb-20 px-6 md:px-10 overflow-hidden"
      style={{ backgroundColor: 'var(--cream)' }}
    >
      <div className="max-w-7xl mx-auto">
        <p
          className="text-xs uppercase tracking-widest font-bold mb-6 reveal"
          style={{ color: 'var(--terra)', letterSpacing: '0.25em' }}
        >
          For Companies
        </p>
        <h1
          className="font-serif font-black leading-tight text-balance reveal"
          style={{
            fontSize: 'clamp(28px, 6.5vw, 80px)',
            color: 'var(--forest)',
          }}
        >
          地域の次世代<br />エンジニアを、<br />
          <span style={{ color: 'var(--terra)' }}>一緒に育てませんか。</span>
        </h1>
        <p
          className="mt-8 max-w-2xl text-base md:text-lg leading-relaxed font-medium reveal"
          style={{ color: 'var(--forest)', opacity: 0.8 }}
        >
          TechGuildは、岡山のエンジニアと学生が集まるコミュニティです。ハッカソンへの協賛や座談会への参加を通じて、岡山で学ぶ学生や働くエンジニアと直接つながれます。
        </p>
      </div>
    </section>
  )
}
