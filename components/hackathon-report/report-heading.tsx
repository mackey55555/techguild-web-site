// レポート各セクション共通の見出し（英字ラベル＋明朝の見出し）
export function ReportHeading({
  label,
  title,
  onDark = false,
  className = 'mb-12',
}: {
  label: string
  title: string
  onDark?: boolean
  className?: string
}) {
  return (
    <div className={className}>
      <p
        className="text-xs uppercase tracking-widest font-bold mb-4 reveal"
        style={{ color: onDark ? 'var(--gold)' : 'var(--terra)', letterSpacing: '0.25em' }}
      >
        {label}
      </p>
      <h2
        className="font-serif font-black leading-tight reveal-clip"
        style={{
          fontSize: 'clamp(26px, 4.5vw, 52px)',
          color: onDark ? 'var(--cream)' : 'var(--forest)',
        }}
      >
        {title}
      </h2>
    </div>
  )
}
