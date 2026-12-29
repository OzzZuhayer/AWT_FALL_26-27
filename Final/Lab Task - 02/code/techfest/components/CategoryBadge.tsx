const badgeColors: Record<string, string> = {
  Coding: "bg-purple-200 text-purple-900",
  Workshop: "bg-teal-200 text-teal-900",
  Showcase: "bg-orange-200 text-orange-900",
};

export default function CategoryBadge({ category }: { category: string }) {
  return (
    <span
      className={`inline-block rounded-full border-2 border-zinc-900 px-3 py-0.5 text-xs font-bold ${badgeColors[category]}`}
    >
      {category}
    </span>
  );
}
