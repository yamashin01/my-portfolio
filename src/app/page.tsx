import Link from "next/link";
import { PostCard } from "@/components/post-card";
import { siteConfig } from "@/config/site";
import { getPosts } from "@/lib/content";

export default async function Home() {
  const { posts } = await getPosts({ limit: 3 });

  return (
    <div className="space-y-12">
      <section>
        <h1 className="text-3xl font-bold">{siteConfig.author.name}</h1>
        <p className="mt-4 leading-relaxed">{siteConfig.author.bio}</p>
        <ul className="mt-4 flex gap-4">
          {siteConfig.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="underline" target="_blank" rel="noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold">最新の記事</h2>
        <div className="mt-4 space-y-4">
          {posts.length === 0 ? (
            <p>まだ記事がありません。</p>
          ) : (
            posts.map((post) => <PostCard key={post.id} post={post} />)
          )}
        </div>
        <Link href="/posts" className="mt-4 inline-block text-sm underline">
          すべての記事を見る
        </Link>
      </section>
    </div>
  );
}
