/**
 * サイト全体の設定。まずここを自分の情報に書き換えてください。
 * 公開してよい情報だけを書きます（本名や住所などは載せないのがおすすめです）。
 *
 * 自己紹介・スキル・経歴・連絡先は、あまり変わらないのでコードに書いています。
 * 記事と制作実績（Works）は microCMS で管理します。
 */
export const siteConfig = {
  name: "yamashin01 Portfolio",
  description:
    "yamashin01 のポートフォリオサイトです。制作実績とブログをまとめています。",

  author: {
    /** 表示名（ハンドルネームでもOK） */
    name: "yamashin01",
    /** 肩書き・ひとこと */
    // TODO: 肩書きを書き換える
    role: "Web エンジニア",
    /** トップに出す短い自己紹介 */
    // TODO: ひとことを書き換える
    tagline: "Next.js と TypeScript で、小さく作って公開するのが好きです。",
    /** About ページの自己紹介（段落ごとに配列で） */
    // TODO: 自己紹介を書き換える
    bio: [
      "シンギュラリティ・ラボで、メンバーと一緒にチーム開発をしています。",
      "2027年は、自分のインフラ（GitHub・Vercel・microCMS）を持ち、作ったものを公開して発信することを目標にしています。",
    ],
  },

  /** スキル。level は 1〜3 の目安（3 = 実務・チーム開発で使える） */
  // TODO: 自分のスキルに書き換える（いまはサンプルの値です）
  skills: [
    {
      category: "フロントエンド",
      items: [
        { name: "TypeScript", level: 2 },
        { name: "React", level: 2 },
        { name: "Next.js", level: 2 },
        { name: "Tailwind CSS", level: 2 },
      ],
    },
    {
      category: "バックエンド・インフラ",
      items: [
        { name: "Node.js", level: 2 },
        { name: "Supabase", level: 1 },
        { name: "Vercel", level: 2 },
        { name: "microCMS", level: 1 },
      ],
    },
    {
      category: "ツール",
      items: [
        { name: "Git / GitHub", level: 3 },
        { name: "GitHub Actions", level: 1 },
        { name: "VS Code", level: 3 },
      ],
    },
  ],

  /** 経歴・活動（新しい順） */
  // TODO: 自分の経歴に書き換える
  timeline: [
    { period: "2027年1月〜", title: "ポートフォリオサイトを公開" },
    { period: "2026年", title: "シンラボのチーム開発（ポータルサイト）" },
  ],

  /** 連絡先ページに出すリンク。email は公開してよい場合だけ書きます */
  contact: {
    email: "",
    message:
      "お仕事のご相談や、記事へのご感想は、下の SNS からお気軽にどうぞ。",
  },

  links: [
    { label: "GitHub", href: "https://github.com/yamashin01" },
    // 例: { label: "X", href: "https://x.com/<ユーザー名>" },
  ],
} as const;

export type SkillLevel = 1 | 2 | 3;
