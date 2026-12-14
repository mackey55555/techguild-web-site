import type { TimetableItem } from '@/lib/cms'

// ハッカソンの開催レポート（/hackathon/{slug}/report）の原稿。
// 日程・協賛企業などイベント側にある情報は content/hackathons/ を参照し、ここには持たない。
// 次回以降は HACKATHON_REPORTS に slug をキーとして1件追加すればページが増える。

export type ReportPhoto = {
  src: string
  alt: string
  caption: string
}

export type ReportWork = {
  team: string
  title: string
  catchCopy: string
  description: string
  tech: string[]
}

export type HackathonReport = {
  metaTitle: string
  metaDescription: string
  ogImage: string
  dateVenueLabel: { date: string; venue: string }
  heroPhoto: { src: string; alt: string }
  lead: string[]
  overview: { label: string; value: string }[]
  schedule: { day: TimetableItem['day']; dateLabel: string; items: TimetableItem[] }[]
  gallery: ReportPhoto[]
  award: ReportWork & { label: string; photo: { src: string; alt: string } }
  works: ReportWork[]
  survey: {
    respondents: number
    highlights: { label: string; count: number; note: string }[]
    gainsLabel: string
    gains: { label: string; count: number }[]
  }
  voices: { quote: string; role: '学生' | '社会人' }[]
  sponsorHeading: string
  sponsorLead: string
  closing: string
}

const PHOTO_DIR = '/images/reports/hackathon-2026'

const HACKATHON_REPORTS: Record<string, HackathonReport> = {
  '2026-shibukawa': {
    metaTitle: 'TechGuild ハッカソン 2026 開催レポート',
    metaDescription:
      '2026年10月17〜18日、岡山県渋川青年の家で1泊2日の合宿型ハッカソンを開催。学生と社会人20名・5チームが「ITの力を使って渋川を盛り上げる」をテーマに開発しました。',
    ogImage: `${PHOTO_DIR}/group.jpg`,
    dateVenueLabel: {
      date: '2026年10月17日（土）〜18日（日）',
      venue: '岡山県渋川青年の家',
    },
    heroPhoto: {
      src: `${PHOTO_DIR}/beach.jpg`,
      alt: '渋川の砂浜へ向かって歩く参加者の後ろ姿',
    },
    lead: [
      '2026年10月17日（土）〜18日（日）、岡山県渋川青年の家で、TechGuild初の合宿型ハッカソンを開催しました。',
      'テーマは「ITの力を使って渋川を盛り上げる」。学生と社会人20名が5チームに分かれ、1泊2日で企画から開発、発表までを行いました。',
      '協賛企業の皆さまのご支援により、参加費無料・食事付きで開催することができました。',
    ],
    overview: [
      { label: '日程', value: '2026年10月17日（土）〜18日（日）1泊2日' },
      { label: '会場', value: '岡山県渋川青年の家（玉野市）' },
      { label: 'テーマ', value: 'ITの力を使って渋川を盛り上げる' },
      { label: '参加者', value: '20名（学生9名・社会人11名）／5チーム' },
      {
        label: '審査員',
        value:
          '安原 賢一 様（一般社団法人渋川マリンアクティビティ協会 代表理事）、協賛企業の皆さま、TechGuild 代表',
      },
      { label: '主催', value: '岡山エンジニアコミュニティ TechGuild' },
    ],
    schedule: [
      {
        day: 'day1',
        dateLabel: '10/17（土）',
        items: [
          { day: 'day1', time: '9:00', title: '受付・施設オリエンテーション' },
          { day: 'day1', time: '9:50', title: '開会・テーマ発表・協賛企業紹介' },
          { day: 'day1', time: '10:25', title: 'チーム発表・アイスブレイク' },
          { day: 'day1', time: '10:40', title: 'アイデアソン' },
          { day: 'day1', time: '11:40', title: '開発スタート' },
          { day: 'day1', time: '17:30', title: '夕食' },
          {
            day: 'day1',
            time: '18:30',
            title: '開発（夜の部）',
            note: '夜は体育館でチームを越えて交流',
          },
        ],
      },
      {
        day: 'day2',
        dateLabel: '10/18（日）',
        items: [
          { day: 'day2', time: '7:00', title: '朝食' },
          { day: 'day2', time: '9:00', title: '開発・発表準備' },
          { day: 'day2', time: '12:00', title: '開発終了・昼食' },
          { day: 'day2', time: '13:00', title: '成果発表', note: '各チーム7分＋質疑' },
          { day: 'day2', time: '14:10', title: '結果発表・表彰' },
          { day: 'day2', time: '14:20', title: '審査員講評・協賛企業紹介' },
          { day: 'day2', time: '15:00', title: '閉会式' },
        ],
      },
    ],
    gallery: [
      {
        src: `${PHOTO_DIR}/dev.jpg`,
        alt: 'チームごとに机を囲んで開発を進める参加者',
        caption: '開発の様子',
      },
      {
        src: `${PHOTO_DIR}/ideathon.jpg`,
        alt: '模造紙に付箋を貼りながらアイデアを出し合うチーム',
        caption: 'アイデアソン',
      },
      {
        src: `${PHOTO_DIR}/presentation-emo.jpg`,
        alt: 'スクリーンの前で「Re:海学」を発表するチームEmo',
        caption: '成果発表',
      },
      {
        src: `${PHOTO_DIR}/presentation-team430.jpg`,
        alt: 'スクリーンの前でノートPCを手に発表するteam430の参加者',
        caption: '成果発表',
      },
      {
        src: `${PHOTO_DIR}/meal.jpg`,
        alt: '食堂のテーブルを囲んで食事をする参加者',
        caption: '食堂での食事',
      },
      {
        src: `${PHOTO_DIR}/group.jpg`,
        alt: '参加者・審査員・運営の集合写真',
        caption: '集合写真',
      },
    ],
    award: {
      label: '最優秀賞',
      team: 'チームA　OOTA4',
      title: '渋川からの挑戦状',
      catchCopy: '渋川への「最初の一歩」',
      description:
        '浜辺に置いたQRコードを読み取ると3Dの宝箱が開く、親子連れ・謎解きファン向けの謎解きWebアプリ。5つ集めると達成状がもらえ、記念写真マップも残せる。',
      tech: ['React / TypeScript', 'Unity', 'Supabase', 'Google Maps', 'Claude'],
      photo: {
        src: `${PHOTO_DIR}/award-oota4.jpg`,
        alt: '最優秀賞の賞状を持つチームOOTA4の表彰写真',
      },
    },
    works: [
      {
        team: 'チームB　team430',
        title: 'DatePlanner',
        catchCopy: '渋川の海と夕日を味方に、最高のデートをAIがプロデュース',
        description:
          '渋川・玉野でのデートプランを分刻みでAIが作成し、地図で表示。ほかの人のプランも見られる。',
        tech: ['Next.js', 'React', 'Tailwind', 'Leaflet', 'Gemini', 'Supabase', 'Vercel'],
      },
      {
        team: 'チームC　カメに懸賞金',
        title: 'たまりんマップ',
        catchCopy: 'たまのじゃない、いつでもたまらんマップ',
        description:
          '協会やお店が自分で情報を更新できる、目的別に重ねて見られる地域マップ。閲覧はログイン不要、期間限定のスポットは自動で非表示に。',
        tech: [
          'Vite',
          'Hono',
          'Drizzle',
          'Better Auth',
          'Cloudflare Workers / D1 / R2',
          'Google Maps',
        ],
      },
      {
        team: 'チームD　ニコニコ岩',
        title: '渋川砂まみれ',
        catchCopy: '「まーぜーて！」を大人でも',
        description:
          '浜辺でビーチスポーツの仲間を見つけるマッチングアプリ。遊び方動画やイベント告知も。安原様へのインタビューを行い、紹介動画も制作。',
        tech: ['Next.js', 'Hono', 'Supabase', 'Vercel', 'Veo 3.1', 'ElevenLabs'],
      },
      {
        team: 'チームE　Emo',
        title: 'Re:海学',
        catchCopy: '渋川青年の家で同窓会 〜あの時の思い出をもう一度〜',
        description:
          '海事研修で渋川を訪れた人向けに、同窓会イベントの開催・招待やスタンプラリーができるアプリ。',
        tech: ['React Native / Expo', 'Supabase'],
      },
    ],
    survey: {
      respondents: 14,
      highlights: [
        {
          label: '全体の満足度',
          count: 14,
          note: '回答者14名全員が5段階中「5（大満足）」',
        },
        {
          label: '来年も参加したい',
          count: 11,
          note: '14名中11名が「参加したい」「たぶん参加する」',
        },
      ],
      gainsLabel: '得られたもの（複数回答）',
      gains: [
        { label: '人とのつながり', count: 13 },
        { label: '地域（渋川・玉野）への理解', count: 11 },
        { label: 'チーム開発の経験', count: 10 },
      ],
    },
    // 原文のまま掲載する（表記の修正をしない）
    voices: [
      {
        quote:
          '普段交わることのない他社のエンジニアとの技術的交流や、エンジニア志望の大学生の雰囲気感・温度感を感じることができたのも大きな収穫でした',
        role: '社会人',
      },
      {
        quote:
          'チーム内の社会人の方から、私が使用したことのない技術や実社会での開発の進め方などを学ぶことができて良かったです',
        role: '学生',
      },
      {
        quote:
          '学生から社会人までが泊まり込みで関係づくりをできる機会は非常に珍しいと思うので、それだけでも貴重な経験ができたと感じました',
        role: '社会人',
      },
      {
        quote:
          '今回は1泊2日でみんなと共有する時間が多く、チームの仲を深めることができた。（中略）開発にしっかり関与できてすごく楽しかった',
        role: '学生',
      },
      {
        quote:
          '1歩外に出たら海岸があり、テーマである渋川の解像度を高められる環境がよかった',
        role: '社会人',
      },
    ],
    sponsorHeading: 'ご協賛いただいた企業の皆さま',
    sponsorLead:
      '本ハッカソンは、以下の企業の皆さまのご協賛により開催することができました。心より御礼申し上げます。',
    closing:
      'いただいた声をもとに、次回はさらに良い場にしてまいります。TechGuildでは毎月、座談会やハッカソンなどのイベントを開催しています。',
  },
}

export function getHackathonReport(slug: string): HackathonReport | null {
  return Object.hasOwn(HACKATHON_REPORTS, slug) ? HACKATHON_REPORTS[slug] : null
}

export function getHackathonReportSlugs(): string[] {
  return Object.keys(HACKATHON_REPORTS)
}
