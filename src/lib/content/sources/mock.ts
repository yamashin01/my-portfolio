import type { ContentSource, Post } from "../types";

/**
 * microCMS の設定前でも画面を確認できるようにするサンプルデータ。
 * 取得元を差し替えられることの確認にも使えます。
 */
const posts: Post[] = [
  {
    id: "hello-world",
    title: "はじめての記事",
    description: "スターターテンプレートのサンプル記事です。",
    body: "<p>これはサンプル記事です。microCMS の設定が済むと、ここに microCMS の記事が表示されます。</p><h2>次にやること</h2><ul><li>README の手順で microCMS を設定する</li><li>src/config/site.ts を自分の情報に書き換える</li></ul>",
    publishedAt: "2027-01-10T00:00:00.000Z",
    updatedAt: "2027-01-10T00:00:00.000Z",
  },
  {
    id: "second-post",
    title: "2つ目の記事",
    description: "記事一覧の表示確認用です。",
    body: "<p>記事の取得処理は <code>src/lib/content/</code> にまとまっています。</p>",
    publishedAt: "2027-01-05T00:00:00.000Z",
    updatedAt: "2027-01-06T00:00:00.000Z",
  },
];

const sorted = [...posts].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt),
);

export const mockSource: ContentSource = {
  name: "mock",

  async getPosts({ limit = 10, offset = 0 } = {}) {
    return {
      posts: sorted.slice(offset, offset + limit),
      totalCount: sorted.length,
    };
  },

  async getPost(id) {
    return posts.find((p) => p.id === id) ?? null;
  },

  async getAllPostIds() {
    return sorted.map((p) => p.id);
  },
};
