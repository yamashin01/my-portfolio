import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/content";
import { formatDate } from "@/lib/format-date";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="rounded-lg border border-black/10 p-4 transition-colors hover:bg-black/[.03] dark:border-white/15 dark:hover:bg-white/[.05]">
      <Link href={`/posts/${post.id}`} className="flex gap-4">
        {post.eyecatch && (
          <Image
            src={post.eyecatch.url}
            alt={post.eyecatch.alt ?? ""}
            width={160}
            height={90}
            className="h-[90px] w-[160px] shrink-0 rounded object-cover"
          />
        )}
        <div className="min-w-0">
          <time dateTime={post.publishedAt} className="text-sm opacity-70">
            {formatDate(post.publishedAt)}
          </time>
          <h3 className="mt-1 font-semibold">{post.title}</h3>
          {post.description && (
            <p className="mt-1 text-sm opacity-80">{post.description}</p>
          )}
        </div>
      </Link>
    </article>
  );
}
