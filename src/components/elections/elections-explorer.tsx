"use client";

import { clsx } from "clsx";
import { useState } from "react";
import { CompareElections } from "@/components/elections/compare-elections";
import { ElectionsInfo } from "@/components/elections/elections-info";
import { LatestResults } from "@/components/elections/latest-results";
import { YearExplorer } from "@/components/elections/year-explorer";
import { focusRing } from "@/lib/ui";

type ViewMode = "overview" | "compare" | "sources";

const VIEWS: { value: ViewMode; label: string }[] = [
  { value: "overview", label: "Overview" },
  { value: "compare", label: "Compare" },
  { value: "sources", label: "Sources & Method" },
];

const HINTS: Record<ViewMode, string> = {
  overview: "Totals and counting basis for each verified record.",
  compare: "The same measure in each year. Missing records stay unavailable.",
  sources: "Source title, URL, access date, unresolved seats and coverage limitations.",
};

/** Balance of Power: Overview (totals and basis), Compare (same measure each year), Sources & Method. */
export function ElectionsExplorer() {
  const [view, setView] = useState<ViewMode>("overview");
  const detailed = view === "sources";

  return (
    <div className="flex flex-col gap-16 lg:gap-20">
      <div className="flex flex-col items-start gap-2 sm:items-end">
        <div
          role="group"
          aria-label="View"
          className="inline-flex w-full rounded-full border-2 border-ink bg-paper p-1 sm:w-auto"
        >
          {VIEWS.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={view === option.value}
              onClick={() => setView(option.value)}
              className={clsx(
                "flex-1 rounded-full px-3 py-2 text-xs font-bold sm:flex-none sm:px-5 sm:text-sm",
                view === option.value ? "bg-ink text-paper" : "text-ink hover:bg-surface",
                focusRing,
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted" aria-live="polite">
          {HINTS[view]}
        </p>
      </div>

      {view === "overview" ? <YearExplorer /> : null}
      {view === "compare" ? <CompareElections detailed={false} /> : null}
      {view === "sources" ? (
        <>
          <LatestResults detailed={detailed} />
          <ElectionsInfo />
        </>
      ) : null}
    </div>
  );
}
