import { clsx } from "clsx";
import { formatShortDate } from "@/lib/format";
import type { WeekBucket } from "@/lib/dashboard-insights";

type ActivityChartProps = {
  weeks: WeekBucket[];
};

const weekLabel = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

/**
 * Stories published per week. One series, so one hue (primary) and no legend: the heading
 * names it. Bars are thin with rounded tops, hover shows the exact figure, and a visually
 * hidden table gives screen reader users the same numbers.
 */
export function ActivityChart({ weeks }: ActivityChartProps) {
  const max = Math.max(1, ...weeks.map((week) => week.count));
  const total = weeks.reduce((sum, week) => sum + week.count, 0);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted">
        <span className="font-semibold text-ink">{total}</span> {total === 1 ? "story" : "stories"}{" "}
        published in the last {weeks.length} weeks
      </p>

      <div aria-hidden="true" className="flex flex-col gap-2">
        <div className="relative flex h-40 items-end gap-0.5 border-b border-border">
          {/* Recessive gridline at the maximum. */}
          <div className="pointer-events-none absolute inset-x-0 top-0 border-t border-dashed border-border" />
          <span className="pointer-events-none absolute -top-2.5 right-0 bg-paper pl-1 text-xs text-muted">
            {max}
          </span>
          {weeks.map((week) => (
            <div
              key={week.weekStart}
              className="group relative flex h-full flex-1 items-end justify-center"
            >
              <div
                className={clsx(
                  "w-full max-w-6 rounded-t-[4px] motion-safe:transition-colors",
                  week.count > 0 ? "bg-primary group-hover:bg-primary-hover" : "bg-transparent",
                )}
                style={{ height: `${(week.count / max) * 100}%` }}
              />
              <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 hidden -translate-x-1/2 rounded-md bg-ink px-2 py-1 text-xs whitespace-nowrap text-paper shadow group-hover:block">
                Week of {weekLabel.format(new Date(week.weekStart))}: {week.count}
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-0.5 text-xs text-muted">
          {weeks.map((week, index) => (
            <span key={week.weekStart} className="flex-1 text-center">
              {index % 3 === 0 || index === weeks.length - 1
                ? weekLabel.format(new Date(week.weekStart))
                : ""}
            </span>
          ))}
        </div>
      </div>

      <table className="sr-only">
        <caption>Stories published per week</caption>
        <thead>
          <tr>
            <th scope="col">Week starting</th>
            <th scope="col">Stories published</th>
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={week.weekStart}>
              <th scope="row">
                <time dateTime={week.weekStart}>{formatShortDate(week.weekStart)}</time>
              </th>
              <td>{week.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
