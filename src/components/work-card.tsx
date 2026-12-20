import Image from "next/image";
import Link from "next/link";
import type { Work } from "@/lib/content";
import { TechTags } from "./tech-tags";

export function WorkCard({ work }: { work: Work }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-black/10 transition-colors hover:bg-black/[.03] dark:border-white/15 dark:hover:bg-white/[.05]">
      <Link href={`/works/${work.id}`} className="flex flex-1 flex-col">
        {work.thumbnail ? (
          <Image
            src={work.thumbnail.url}
            alt={work.thumbnail.alt ?? ""}
            width={640}
            height={360}
            sizes="(max-width: 640px) 100vw, 400px"
            className="aspect-video w-full object-cover"
          />
        ) : (
          // サムネイルがないときは、タイトルの頭文字を表示します
          <div
            aria-hidden
            className="flex aspect-video w-full items-center justify-center bg-gradient-to-br from-sky-100 to-indigo-200 text-4xl font-bold text-indigo-900/60 dark:from-sky-950 dark:to-indigo-900 dark:text-indigo-100/60"
          >
            {work.title.slice(0, 1)}
          </div>
        )}
        <div className="flex flex-1 flex-col gap-2 p-4">
          <h3 className="font-semibold">{work.title}</h3>
          <p className="text-sm opacity-80">{work.summary}</p>
          <div className="mt-auto pt-2">
            <TechTags items={work.techStack} />
          </div>
        </div>
      </Link>
    </article>
  );
}
