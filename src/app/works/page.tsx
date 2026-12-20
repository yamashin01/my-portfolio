import type { Metadata } from "next";
import { WorkCard } from "@/components/work-card";
import { getWorks } from "@/lib/content";

export const metadata: Metadata = { title: "制作実績" };

export default async function WorksPage() {
  const { works } = await getWorks({ limit: 100 });

  return (
    <div>
      <h1 className="text-2xl font-bold">制作実績</h1>
      <p className="mt-2 opacity-80">これまでに作ったものです。</p>
      {works.length === 0 ? (
        <p className="mt-6">まだ制作実績がありません。</p>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((work) => (
            <WorkCard key={work.id} work={work} />
          ))}
        </div>
      )}
    </div>
  );
}
