import Link from "next/link";

/** セクションの見出し。moreHref を渡すと右側に「すべて見る」を出します */
export function SectionHeading({
  title,
  moreHref,
}: {
  title: string;
  moreHref?: string;
}) {
  return (
    <div className="flex items-baseline justify-between">
      <h2 className="text-xl font-bold">{title}</h2>
      {moreHref && (
        <Link href={moreHref} className="text-sm underline">
          すべて見る
        </Link>
      )}
    </div>
  );
}
