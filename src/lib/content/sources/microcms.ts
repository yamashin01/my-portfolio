import "server-only";
import {
  createClient,
  isMicroCMSRequestError,
  type MicroCMSImage,
  type MicroCMSListContent,
} from "microcms-js-sdk";
import type { ContentSource, Post } from "../types";

/** microCMS の API スキーマ（エンドポイント名とフィールドは README の手順に合わせています） */
type MicroCMSBlog = {
  title: string;
  description?: string;
  content: string;
  eyecatch?: MicroCMSImage;
} & MicroCMSListContent;

const ENDPOINT = process.env.MICROCMS_ENDPOINT || "blogs";

function getClient() {
  const serviceDomain = process.env.MICROCMS_SERVICE_DOMAIN;
  const apiKey = process.env.MICROCMS_API_KEY;
  if (!serviceDomain || !apiKey) {
    throw new Error(
      "MICROCMS_SERVICE_DOMAIN と MICROCMS_API_KEY を .env.local（本番は Vercel の環境変数）に設定してください。",
    );
  }
  return createClient({ serviceDomain, apiKey, retry: true });
}

/** microCMS のデータを、アプリ共通の Post 型に変換する */
function toPost(item: MicroCMSBlog): Post {
  return {
    id: item.id,
    title: item.title,
    description: item.description,
    body: item.content,
    eyecatch: item.eyecatch,
    publishedAt: item.publishedAt ?? item.createdAt,
    updatedAt: item.updatedAt,
  };
}

export const microcmsSource: ContentSource = {
  name: "microcms",

  async getPosts({ limit = 10, offset = 0 } = {}) {
    const res = await getClient().getList<MicroCMSBlog>({
      endpoint: ENDPOINT,
      queries: { limit, offset, orders: "-publishedAt" },
    });
    return { posts: res.contents.map(toPost), totalCount: res.totalCount };
  },

  async getPost(id) {
    try {
      const item = await getClient().getListDetail<MicroCMSBlog>({
        endpoint: ENDPOINT,
        contentId: id,
      });
      return toPost(item);
    } catch (error) {
      if (isMicroCMSRequestError(error) && error.status === 404) return null;
      throw error;
    }
  },

  async getAllPostIds() {
    return getClient().getAllContentIds({ endpoint: ENDPOINT });
  },
};
