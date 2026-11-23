import type { CategoryShare } from "@/lib/dashboard-insights";

type CategoryBreakdownProps = {
  categories: CategoryShare[];
  limit?: number;
};

/**
 * Published stories per category as horizontal bars. Magnitude only, so a single hue.
 * Each row carries its name and count as text, so the bar is never the only signal.
 */
export function CategoryBreakdown({ categories, limit = 5 }: CategoryBreakdownProps) {
  const total = categories.reduce((sum, category) => sum + category.count, 0);
  const shown = categories.slice(0, limit);
  const rest = categories.slice(limit).reduce((sum, category) => sum + category.count, 0);
  const rows = rest > 0 ? [...shown, { name: "Other", slug: "other", count: rest }] : shown;
  const max = Math.max(1, ...rows.map((row) => row.count));

  if (total === 0) {
    return (
      <p className="text-sm text-muted">Publish a story to see which sections you cover most.</p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {rows.map((row) => {
        const percent = Math.round((row.count / total) * 100);
        return (
          <li key={row.slug} className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="font-medium text-ink">{row.name}</span>
              <span className="text-muted">
                {row.count}{" "}
                <span className="sr-only">{row.count === 1 ? "story" : "stories"}, </span>
                <span aria-hidden="true">·</span> {percent}%
              </span>
            </div>
            <div aria-hidden="true" className="h-2 rounded-full bg-surface">
              <div
                className="h-2 rounded-full bg-primary"
                style={{ width: `${(row.count / max) * 100}%` }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
