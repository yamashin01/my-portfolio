import "server-only";
import {
  createClient,
  isMicroCMSRequestError,
  type MicroCMSImage,
  type MicroCMSListContent,
} from "microcms-js-sdk";
import type { ContentSource, Post, Work } from "../types";

/** microCMS の API スキーマ（エンドポイント名とフィールドは README の手順に合わせています） */
type MicroCMSBlog = {
  title: string;
  description?: string;
  content: string;
  eyecatch?: MicroCMSImage;
} & MicroCMSListContent;

type MicroCMSWork = {
  title: string;
  summary: string;
  content?: string;
  thumbnail?: MicroCMSImage;
  /** カンマ区切りのテキスト（例: "Next.js, microCMS"） */
  techStack?: string;
  siteUrl?: string;
  repositoryUrl?: string;
} & MicroCMSListContent;

const BLOG_ENDPOINT = process.env.MICROCMS_ENDPOINT || "blogs";
const WORKS_ENDPOINT = process.env.MICROCMS_WORKS_ENDPOINT || "works";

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

function isNotFound(error: unknown) {
  return isMicroCMSRequestError(error) && error.status === 404;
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

function toWork(item: MicroCMSWork): Work {
  return {
    id: item.id,
    title: item.title,
    summary: item.summary,
    body: item.content,
    thumbnail: item.thumbnail,
    techStack: (item.techStack ?? "")
      .split(/[,、]/)
      .map((s) => s.trim())
      .filter(Boolean),
    siteUrl: item.siteUrl || undefined,
    repositoryUrl: item.repositoryUrl || undefined,
    publishedAt: item.publishedAt ?? item.createdAt,
    updatedAt: item.updatedAt,
  };
}

export const microcmsSource: ContentSource = {
  name: "microcms",

  async getPosts({ limit = 10, offset = 0 } = {}) {
    const res = await getClient().getList<MicroCMSBlog>({
      endpoint: BLOG_ENDPOINT,
      queries: { limit, offset, orders: "-publishedAt" },
    });
    return { posts: res.contents.map(toPost), totalCount: res.totalCount };
  },

  async getPost(id) {
    try {
      const item = await getClient().getListDetail<MicroCMSBlog>({
        endpoint: BLOG_ENDPOINT,
        contentId: id,
      });
      return toPost(item);
    } catch (error) {
      if (isNotFound(error)) return null;
      throw error;
    }
  },

  async getAllPostIds() {
    return getClient().getAllContentIds({ endpoint: BLOG_ENDPOINT });
  },

  // works API をまだ作っていないときは 404 になるので、空として扱います。
  async getWorks({ limit = 10, offset = 0 } = {}) {
    try {
      const res = await getClient().getList<MicroCMSWork>({
        endpoint: WORKS_ENDPOINT,
        queries: { limit, offset, orders: "-publishedAt" },
      });
      return { works: res.contents.map(toWork), totalCount: res.totalCount };
    } catch (error) {
      if (isNotFound(error)) return { works: [], totalCount: 0 };
      throw error;
    }
  },

  async getWork(id) {
    try {
      const item = await getClient().getListDetail<MicroCMSWork>({
        endpoint: WORKS_ENDPOINT,
        contentId: id,
      });
      return toWork(item);
    } catch (error) {
      if (isNotFound(error)) return null;
      throw error;
    }
  },

  async getAllWorkIds() {
    try {
      return await getClient().getAllContentIds({ endpoint: WORKS_ENDPOINT });
    } catch (error) {
      if (isNotFound(error)) return [];
      throw error;
    }
  },
};
