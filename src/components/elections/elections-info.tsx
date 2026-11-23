import { clsx } from "clsx";
import { ChevronDown } from "lucide-react";
import { validateElectionData } from "@/lib/elections/data";
import { focusRing, textLink } from "@/lib/ui";

const DEFINITIONS: [string, string][] = [
  [
    "Seats",
    "Each party's total once that election's winners take their seats. Senate and House dates are shown in Detailed view.",
  ],
  [
    "Gains and losses in that election",
    "Senate and governors: the total after the election against the total just before it. House: the result against the previous election's result. For provisional results, only seats already called as taken from another party are counted.",
  ],
  [
    "Change between selected years",
    "Totals after one selected election against another. It includes everything in between, such as party switches and special elections, so it can differ from the gains in any single election.",
  ],
  [
    "Seats that changed party",
    "Individual seats one party took from another in that election. A party keeping its own seat is not a gain.",
  ],
  [
    "Control",
    'The party, or caucus, holding a majority of the chamber. Governors do not form a chamber, so no party controls "the governors".',
  ],
];

const LEGEND = [
  { label: "Democrats", swatch: "bg-dem-bar" },
  {
    label: "Independents who caucus with Democrats",
    swatch: "bg-other-bar bg-[linear-gradient(90deg,var(--color-dem-bar)_0_3px,transparent_3px)]",
  },
  { label: "Other parties", swatch: "bg-other-bar" },
  { label: "Republicans", swatch: "bg-rep-bar" },
  {
    label: "Uncalled",
    swatch:
      "border border-border bg-[repeating-linear-gradient(135deg,var(--color-uncalled)_0_4px,var(--color-paper)_4px_7px)]",
  },
];

const LINKS = [
  {
    href: "https://history.house.gov/Institution/Party-Divisions/Party-Divisions/",
    label: "S02 US House Historian: Party Divisions",
  },
  {
    href: "https://www.senate.gov/pagelayout/history/one_item_and_teasers/partydiv.htm",
    label: "S03 US Senate: Party Division",
  },
];

const summaryClass = clsx(
  "flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-5 py-4 text-base font-bold text-ink hover:bg-surface [&::-webkit-details-marker]:hidden",
  focusRing,
);

/** Definitions, colour legend, source notes and the automatic data check. */
export function ElectionsInfo() {
  const problems = validateElectionData();

  return (
    <section aria-label="Definitions and sources" className="grid gap-4 lg:grid-cols-2">
      <details className="group rounded-lg border border-border bg-paper">
        <summary className={summaryClass}>
          What the numbers mean
          <ChevronDown
            aria-hidden="true"
            className="size-5 text-muted group-open:rotate-180 motion-safe:transition-transform"
          />
        </summary>
        <dl className="flex flex-col gap-4 px-5 pb-5 text-sm leading-6">
          {DEFINITIONS.map(([term, description]) => (
            <div key={term}>
              <dt className="font-semibold text-ink">{term}</dt>
              <dd className="text-muted">{description}</dd>
            </div>
          ))}
        </dl>
      </details>

      <details className="group rounded-lg border border-border bg-paper">
        <summary className={summaryClass}>
          About this data
          <ChevronDown
            aria-hidden="true"
            className="size-5 text-muted group-open:rotate-180 motion-safe:transition-transform"
          />
        </summary>
        <div className="flex flex-col gap-4 px-5 pb-5 text-sm leading-6 text-muted">
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {LEGEND.map((item) => (
              <li key={item.label} className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className={clsx("inline-block h-3 w-[18px] rounded-sm", item.swatch)}
                />
                {item.label}
              </li>
            ))}
          </ul>
          <p>
            Coverage: 2022 House (118th Congress) and 2024 House (119th Congress), initial election
            results; 119th Senate (2025–2027), party composition. Sources checked 17 November 2026.
            House totals: 435 voting seats. Senate: 45 Democrats + 53 Republicans + 2 independents =
            100; the independents caucus with Democrats, and they are not added twice.
          </p>
          <p>
            Limitations: these are historical result totals, not a live roll of sitting members. The
            Senate record is a Congress composition record, not &ldquo;100 seats won in the 2024
            election&rdquo;; most Senate seats were not contested that year. Unresolved seats: none
            in these records. 2026 results and governor figures are unavailable until sourced.
            Earlier House party labels will remain historical rather than being forced into today&apos;s
            Democratic and Republican categories.
          </p>
          <p className="flex flex-wrap gap-x-3 gap-y-1">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </p>
          <p className={clsx("font-mono text-xs", problems.length ? "text-rep" : "text-primary")}>
            {problems.length
              ? `Data check: ${problems.length} problem(s). ${problems.join("; ")}`
              : "Data check passed: seats add up to each chamber's size and every record has a source."}
          </p>
        </div>
      </details>
    </section>
  );
}
