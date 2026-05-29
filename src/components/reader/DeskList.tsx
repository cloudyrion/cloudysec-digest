import Link from "next/link";

interface DeskItem {
  id: string;
  title: string;
  category: string;
  published: string | null;
}

interface DeskListProps {
  items: DeskItem[];
  deskName: string;
}

function timeAgo(dateStr: string | null): string {
  if (!dateStr) return "";
  const diff = Date.now() - new Date(dateStr).getTime();
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return "just now";
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d`;
  return new Date(dateStr).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

export default function DeskList({ items, deskName }: DeskListProps) {
  if (items.length === 0) return null;

  return (
    <section className="mt-16 pt-8 rule-strong">
      <div className="ornament smallcaps mb-3">
        <span>§</span>
      </div>
      <div className="text-center mb-8">
        <div className="smallcaps text-[10px] text-[var(--color-muted)] mb-1">
          Continue with
        </div>
        <h3 className="display-lg text-[var(--color-text-strong)]">
          More from the {deskName} Desk
        </h3>
      </div>

      <ul className="max-w-[760px] mx-auto">
        {items.slice(0, 5).map((r) => (
          <li
            key={r.id}
            className="border-t border-[var(--color-rule-faint)] first:border-t-0"
          >
            <Link
              href={`/reader/article/${r.id}`}
              className="group flex items-baseline gap-4 py-4 hover:bg-[color-mix(in_srgb,var(--color-ink-red)_4%,transparent)]"
            >
              <span className="font-serif text-[17px] text-[var(--color-text)] group-hover:text-[var(--color-ink-red)] leading-snug flex-1">
                {r.title}
              </span>
              <span className="smallcaps-tight text-[10px] text-[var(--color-muted)] tnum shrink-0">
                {timeAgo(r.published)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
