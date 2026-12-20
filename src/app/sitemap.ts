import type { MetadataRoute } from "next";
import { getAllPostIds, getAllWorkIds } from "@/lib/content";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [postIds, workIds] = await Promise.all([
    getAllPostIds(),
    getAllWorkIds(),
  ]);
  const staticPaths = ["", "/works", "/posts", "/about", "/contact"];

  return [
    ...staticPaths.map((path) => ({ url: `${baseUrl}${path}` })),
    ...workIds.map((id) => ({ url: `${baseUrl}/works/${id}` })),
    ...postIds.map((id) => ({ url: `${baseUrl}/posts/${id}` })),
  ];
}
