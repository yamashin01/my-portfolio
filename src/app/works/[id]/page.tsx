import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TechTags } from "@/components/tech-tags";
import { getAllWorkIds, getWork } from "@/lib/content";

// ビルド時に全実績のページを生成します（0件のときはダミーを1件返します）。
export async function generateStaticParams() {
  const ids = await getAllWorkIds();
  return ids.length > 0
    ? ids.map((id) => ({ id }))
    : [{ id: "__placeholder__" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/works/[id]">): Promise<Metadata> {
  const { id } = await params;
  const work = await getWork(id);
  if (!work) return {};
  return {
    title: work.title,
    description: work.summary,
    openGraph: work.thumbnail ? { images: [work.thumbnail.url] } : undefined,
  };
}

export default async function WorkPage({ params }: PageProps<"/works/[id]">) {
  const { id } = await params;
  const work = await getWork(id);
  if (!work) notFound();

  return (
    <article>
      <Link href="/works" className="text-sm underline">
        ← 制作実績一覧
      </Link>
      <h1 className="mt-4 text-3xl font-bold">{work.title}</h1>
      <p className="mt-3 text-lg opacity-80">{work.summary}</p>
      <div className="mt-4">
        <TechTags items={work.techStack} />
      </div>

      {(work.siteUrl || work.repositoryUrl) && (
        <ul className="mt-4 flex flex-wrap gap-4 text-sm">
          {work.siteUrl && (
            <li>
              <a href={work.siteUrl} className="underline" target="_blank" rel="noreferrer">
                サイトを見る
              </a>
            </li>
          )}
          {work.repositoryUrl && (
            <li>
              <a href={work.repositoryUrl} className="underline" target="_blank" rel="noreferrer">
                ソースコード
              </a>
            </li>
          )}
        </ul>
      )}

      {work.thumbnail && (
        <Image
          src={work.thumbnail.url}
          alt={work.thumbnail.alt ?? ""}
          width={work.thumbnail.width ?? 1200}
          height={work.thumbnail.height ?? 675}
          sizes="(max-width: 896px) 100vw, 896px"
          className="mt-8 h-auto w-full rounded"
          priority
        />
      )}

      {work.body && (
        // 本文は microCMS のリッチエディタが出力した HTML です
        <div
          className="post-body mt-8"
          dangerouslySetInnerHTML={{ __html: work.body }}
        />
      )}
    </article>
  );
}
