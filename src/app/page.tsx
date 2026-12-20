import Link from "next/link";
import { PostCard } from "@/components/post-card";
import { SectionHeading } from "@/components/section-heading";
import { WorkCard } from "@/components/work-card";
import { siteConfig } from "@/config/site";
import { getPosts, getWorks } from "@/lib/content";

export default async function Home() {
  const [{ works }, { posts }] = await Promise.all([
    getWorks({ limit: 3 }),
    getPosts({ limit: 3 }),
  ]);
  const { author } = siteConfig;

  return (
    <div className="space-y-16">
      <section className="py-6">
        <p className="text-sm font-medium opacity-70">{author.role}</p>
        <h1 className="mt-2 text-4xl font-bold">{author.name}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">
          {author.tagline}
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <Link
            href="/works"
            className="rounded-full bg-foreground px-5 py-2 text-background hover:opacity-85"
          >
            制作実績を見る
          </Link>
          <Link
            href="/about"
            className="rounded-full border border-black/20 px-5 py-2 hover:bg-black/[.04] dark:border-white/25 dark:hover:bg-white/[.06]"
          >
            自己紹介
          </Link>
        </div>
      </section>

      <section>
        <SectionHeading title="Works" moreHref="/works" />
        {works.length === 0 ? (
          <p className="mt-4">まだ制作実績がありません。</p>
        ) : (
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {works.map((work) => (
              <WorkCard key={work.id} work={work} />
            ))}
          </div>
        )}
      </section>

      <section>
        <SectionHeading title="Blog" moreHref="/posts" />
        <div className="mt-4 space-y-4">
          {posts.length === 0 ? (
            <p>まだ記事がありません。</p>
          ) : (
            posts.map((post) => <PostCard key={post.id} post={post} />)
          )}
        </div>
      </section>
    </div>
  );
}
