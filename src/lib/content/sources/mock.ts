import type { ContentSource, Post, Work } from "../types";

/**
 * microCMS の設定前でも画面を確認できるようにするサンプルデータ。
 * 取得元を差し替えられることの確認にも使えます。
 */
const posts: Post[] = [
  {
    id: "hello-world",
    title: "ポートフォリオサイトを公開しました",
    description: "Next.js と microCMS と Vercel で、無料枠だけで作りました。",
    body: "<p>これはサンプル記事です。microCMS の設定が済むと、ここに microCMS の記事が表示されます。</p><h2>使ったもの</h2><ul><li>Next.js（App Router）</li><li>microCMS（記事と制作実績の管理）</li><li>Vercel（公開）</li></ul><h2>次にやること</h2><p>制作実績を増やしながら、Lighthouse のスコアを上げていきます。</p>",
    publishedAt: "2027-01-10T00:00:00.000Z",
    updatedAt: "2027-01-10T00:00:00.000Z",
  },
  {
    id: "content-module",
    title: "記事の取得処理を1か所にまとめた話",
    description: "取得元を差し替えられるようにした理由と、その作り方。",
    body: "<p>記事の取得処理は <code>src/lib/content/</code> にまとめています。画面は <code>getPosts()</code> などの関数だけを呼ぶので、取得元を microCMS から別のものに変えても、画面側は変わりません。</p><pre><code>const { posts } = await getPosts({ limit: 3 });</code></pre>",
    publishedAt: "2027-01-05T00:00:00.000Z",
    updatedAt: "2027-01-06T00:00:00.000Z",
  },
];

const works: Work[] = [
  {
    id: "portfolio",
    title: "ポートフォリオサイト",
    summary: "このサイトです。記事と制作実績を microCMS で管理しています。",
    body: "<h2>概要</h2><p>自己紹介・制作実績・ブログをまとめたサイトです。</p><h2>工夫したこと</h2><ul><li>記事の取得を1つのモジュールに分け、取得元を差し替えられるようにした</li><li>microCMS の Webhook でキャッシュを更新し、再ビルドなしで記事を反映する</li><li>画像は microCMS の画像API で縮小し、Vercel の無料枠を使わない</li></ul>",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "microCMS", "Vercel"],
        repositoryUrl: "https://github.com/yamashin01/my-portfolio",
    publishedAt: "2027-01-10T00:00:00.000Z",
    updatedAt: "2027-01-10T00:00:00.000Z",
  },
  {
    id: "todo-app",
    title: "シンプルな ToDo アプリ",
    summary: "React の状態管理を学ぶために作った ToDo アプリです。",
    body: "<p>追加・完了・削除ができる ToDo アプリです。データはブラウザの localStorage に保存します。</p>",
    techStack: ["React", "TypeScript"],
    repositoryUrl: "https://github.com/",
    publishedAt: "2026-11-20T00:00:00.000Z",
    updatedAt: "2026-11-20T00:00:00.000Z",
  },
  {
    id: "team-portal",
    title: "コミュニティのポータルサイト（チーム開発）",
    summary: "メンバー向けポータルの開発に参加し、一覧画面と検索を担当しました。",
    techStack: ["Next.js", "Supabase"],
    publishedAt: "2026-09-01T00:00:00.000Z",
    updatedAt: "2026-09-01T00:00:00.000Z",
  },
];

const byNewest = <T extends { publishedAt: string }>(items: T[]) =>
  [...items].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

const sortedPosts = byNewest(posts);
const sortedWorks = byNewest(works);

export const mockSource: ContentSource = {
  name: "mock",

  async getPosts({ limit = 10, offset = 0 } = {}) {
    return {
      posts: sortedPosts.slice(offset, offset + limit),
      totalCount: sortedPosts.length,
    };
  },

  async getPost(id) {
    return posts.find((p) => p.id === id) ?? null;
  },

  async getAllPostIds() {
    return sortedPosts.map((p) => p.id);
  },

  async getWorks({ limit = 10, offset = 0 } = {}) {
    return {
      works: sortedWorks.slice(offset, offset + limit),
      totalCount: sortedWorks.length,
    };
  },

  async getWork(id) {
    return works.find((w) => w.id === id) ?? null;
  },

  async getAllWorkIds() {
    return sortedWorks.map((w) => w.id);
  },
};
