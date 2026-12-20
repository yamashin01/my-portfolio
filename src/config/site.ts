/**
 * サイト全体の設定。まずここを自分の情報に書き換えてください。
 * 公開してよい情報だけを書きます（本名や住所などは載せないのがおすすめです）。
 */
export const siteConfig = {
  name: "My Portfolio",
  description: "Next.js と microCMS で作ったポートフォリオサイトです。",
  author: {
    name: "Your Name",
    bio: "ここに自己紹介を書きます。得意なことや、今学んでいることなど。",
  },
  links: [
    { label: "GitHub", href: "https://github.com/" },
  ],
} as const;
