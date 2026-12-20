export function TechTags({ items }: { items: readonly string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2" aria-label="使った技術">
      {items.map((tech) => (
        <li
          key={tech}
          className="rounded-full border border-black/15 px-2.5 py-0.5 text-xs dark:border-white/20"
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}
