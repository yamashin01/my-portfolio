/**
 * 記事・制作実績のデータ型と、取得元（ContentSource）の共通インターフェース。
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

/** 制作実績（Works） */
export type Work = {
  id: string;
  title: string;
  /** 一覧に出す1〜2行の説明 */
  summary: string;
  /** 詳細ページの本文（HTML文字列、任意） */
  body?: string;
  thumbnail?: PostImage;
  /** 使った技術（例: ["Next.js", "microCMS"]） */
  techStack: string[];
  /** 公開中のサイトURL（任意） */
  siteUrl?: string;
  /** GitHub などのリポジトリURL（任意） */
  repositoryUrl?: string;
  publishedAt: string;
  updatedAt: string;
};

export type WorkList = {
  works: Work[];
  totalCount: number;
};

export type GetListOptions = {
  limit?: number;
  offset?: number;
};

/** 互換のため残している別名 */
export type GetPostsOptions = GetListOptions;

/**
 * 取得元が実装するインターフェース。
 * 新しい取得元（Markdownファイル、自作API、Supabase など）を足すときは、
 * これを実装したファイルを sources/ に追加し、index.ts で切り替えます。
 */
export interface ContentSource {
  readonly name: string;
  getPosts(options?: GetListOptions): Promise<PostList>;
  /** 見つからないときは null を返す */
  getPost(id: string): Promise<Post | null>;
  getAllPostIds(): Promise<string[]>;

  getWorks(options?: GetListOptions): Promise<WorkList>;
  /** 見つからないときは null を返す */
  getWork(id: string): Promise<Work | null>;
  getAllWorkIds(): Promise<string[]>;
}
