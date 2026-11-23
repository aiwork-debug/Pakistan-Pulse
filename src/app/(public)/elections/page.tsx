import type { Metadata } from "next";
import { ElectionsExplorer } from "@/components/elections/elections-explorer";
import { kicker } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Balance of Power: US Elections Compared",
  description:
    "Compare sourced historical party totals and see how representation changed. Each record identifies its year, chamber, counting basis and source.",
  alternates: { canonical: "/elections" },
};

export default function ElectionsPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
      <header className="flex flex-col gap-5 border-b-2 border-ink py-12 sm:py-16">
        <p className={kicker}>US Elections Compared</p>
        <h1 className="font-serif text-5xl leading-tight font-bold text-ink lg:text-6xl">
          Balance of Power
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-muted">
          Compare sourced historical party totals and see how representation changed. Each record
          identifies its year, chamber, counting basis and source. Missing data are shown as
          unavailable, not as zero.
        </p>
      </header>

      <div className="pt-10">
        <ElectionsExplorer />
      </div>

      <p className="mt-16 border-t border-border pt-6 font-serif text-sm leading-6 text-muted">
        Verified records currently cover the 2022 and 2024 House (initial election results, US House
        Historian) and the 119th Senate (party composition, US Senate). 2026 results and governor
        figures are unavailable until sourced. This module does not imply complete historical
        coverage.
      </p>
    </div>
  );
}
