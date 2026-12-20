/**
 * 記事データの型と、取得元（ContentSource）の共通インターフェース。
 * 画面側はこのファイルの型だけを使い、microCMS などの取得元には直接依存しません。
 */

export type PostImage = {
  url: string;
  width?: number;
  height?: number;
  alt?: string;
};

export type Post = {
  id: string;
  title: string;
  /** 一覧やメタ情報に使う短い説明（任意） */
  description?: string;
  /** 本文（HTML文字列） */
  body: string;
  eyecatch?: PostImage;
  /** ISO 8601 形式の日時 */
  publishedAt: string;
  updatedAt: string;
};

export type PostList = {
  posts: Post[];
  totalCount: number;
};

export type GetPostsOptions = {
  limit?: number;
  offset?: number;
};

/**
 * 記事の取得元が実装するインターフェース。
 * 新しい取得元（Markdownファイル、自作API、Supabase など）を足すときは、
 * これを実装したファイルを sources/ に追加し、index.ts で切り替えます。
 */
export interface ContentSource {
  readonly name: string;
  getPosts(options?: GetPostsOptions): Promise<PostList>;
  /** 見つからないときは null を返す */
  getPost(id: string): Promise<Post | null>;
  getAllPostIds(): Promise<string[]>;
}
