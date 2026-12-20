import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { microcmsSource } from "./sources/microcms";
import { mockSource } from "./sources/mock";
import type { ContentSource, GetListOptions } from "./types";

export type { Post, PostImage, PostList, Work, WorkList } from "./types";

/** revalidateTag で使うキャッシュタグ */
export const POSTS_TAG = "posts";
export const WORKS_TAG = "works";

/**
 * 取得元を選ぶ。
 * - CONTENT_SOURCE=microcms / mock で明示的に指定できる
 * - 未指定なら、microCMS の環境変数があれば microcms、なければ mock
 */
function getSource(): ContentSource {
  const selected = process.env.CONTENT_SOURCE;
  if (selected === "mock") return mockSource;
  if (selected === "microcms") return microcmsSource;
  const hasMicroCMS =
    !!process.env.MICROCMS_SERVICE_DOMAIN && !!process.env.MICROCMS_API_KEY;
  return hasMicroCMS ? microcmsSource : mockSource;
}

// 画面からは以下の関数だけを呼びます。
// "use cache" で結果をキャッシュし、microCMS の Webhook（/api/revalidate）で更新します。

// ---- ブログ記事 ----

export async function getPosts(options: GetListOptions = {}) {
  "use cache";
  cacheTag(POSTS_TAG);
  cacheLife("hours");
  return getSource().getPosts(options);
}

export async function getPost(id: string) {
  "use cache";
  cacheTag(POSTS_TAG);
  cacheLife("hours");
  return getSource().getPost(id);
}

export async function getAllPostIds() {
  "use cache";
  cacheTag(POSTS_TAG);
  cacheLife("hours");
  return getSource().getAllPostIds();
}

// ---- 制作実績（Works） ----

export async function getWorks(options: GetListOptions = {}) {
  "use cache";
  cacheTag(WORKS_TAG);
  cacheLife("hours");
  return getSource().getWorks(options);
}

export async function getWork(id: string) {
  "use cache";
  cacheTag(WORKS_TAG);
  cacheLife("hours");
  return getSource().getWork(id);
}

export async function getAllWorkIds() {
  "use cache";
  cacheTag(WORKS_TAG);
  cacheLife("hours");
  return getSource().getAllWorkIds();
}
