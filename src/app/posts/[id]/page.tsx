import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getAllPostIds, getPost } from "@/lib/content";
import { formatDate } from "@/lib/format-date";

// ビルド時に全記事のページを生成します。
// Cache Components では空配列にできないため、記事が0件のときはダミーを1件返します。
export async function generateStaticParams() {
  const ids = await getAllPostIds();
  return ids.length > 0
    ? ids.map((id) => ({ id }))
    : [{ id: "__placeholder__" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/posts/[id]">): Promise<Metadata> {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) return {};
  return { title: post.title, description: post.description };
}

export default async function PostPage({ params }: PageProps<"/posts/[id]">) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound();

  return (
    <article>
      <time dateTime={post.publishedAt} className="text-sm opacity-70">
        {formatDate(post.publishedAt)}
      </time>
      <h1 className="mt-2 text-3xl font-bold">{post.title}</h1>
      {post.eyecatch && (
        <Image
          src={post.eyecatch.url}
          alt={post.eyecatch.alt ?? ""}
          width={post.eyecatch.width ?? 1200}
          height={post.eyecatch.height ?? 630}
          sizes="(max-width: 768px) 100vw, 768px"
          className="mt-6 h-auto w-full rounded"
          priority
        />
      )}
      {/* 本文は microCMS のリッチエディタが出力した HTML です（自分のCMSの内容なので、そのまま表示します） */}
      <div
        className="post-body mt-8"
        dangerouslySetInnerHTML={{ __html: post.body }}
      />
    </article>
  );
}
