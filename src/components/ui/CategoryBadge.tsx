import { getCategoryEntry } from "@/lib/category-colors";

interface CategoryBadgeProps {
  category: string;
}

export default function CategoryBadge({ category }: CategoryBadgeProps) {
  const entry = getCategoryEntry(category);
  const color = `var(${entry.cssVar})`;

  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.5px] uppercase"
      style={{
        color,
        backgroundColor: `color-mix(in srgb, ${color} 12%, transparent)`,
      }}
    >
      {category}
    </span>
  );
}
