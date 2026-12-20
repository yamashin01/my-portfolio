import type { Metadata } from "next";
import { PostCard } from "@/components/post-card";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = { title: "記事一覧" };

export default async function PostsPage() {
  // 最大100件まで表示します。ページ分割は各自で追加してみてください。
  const { posts } = await getPosts({ limit: 100 });

  return (
    <div>
      <h1 className="text-2xl font-bold">記事一覧</h1>
      <div className="mt-6 space-y-4">
        {posts.length === 0 ? (
          <p>まだ記事がありません。</p>
        ) : (
          posts.map((post) => <PostCard key={post.id} post={post} />)
        )}
      </div>
    </div>
  );
}
