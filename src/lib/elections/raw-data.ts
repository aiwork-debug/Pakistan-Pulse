/*
 * Balance of Power: US Elections Compared. Verified starting data only
 * (WaningDay editorial handover, section 12, sources checked 17 November 2026).
 *
 * - 2022 House / 118th Congress: 213 D, 222 R, 0 other. Initial election results [S02].
 * - 2024 House / 119th Congress: 215 D, 220 R, 0 other. Initial election results [S02].
 * - 119th Senate / 2025-2027: 45 D, 53 R, 2 independents. Party composition [S03].
 *
 * The earlier compiled 1788-2024 table, the governor series and the 2026 race-call snapshot
 * (Senate 54/44, House 242/151, governors 28/20) were removed: they were not verified and must
 * not be relabelled as verified. 2026 and governors stay unavailable until sourced.
 * These are historical result totals, not a live roll of sitting members.
 */
import type { ChamberKey, ElectionRecord, ElectionSource } from "@/lib/elections/types";

export const RETRIEVED = "2026-11-17";

/** Where the House party-division series is published. */
export const INDEX_SOURCE = "https://history.house.gov/Institution/Party-Divisions/Party-Divisions/";

export const SOURCES: Record<string, ElectionSource> = {
  housePD: {
    tier: "official",
    org: "US House Historian",
    title: "Party Divisions (S02)",
    url: "https://history.house.gov/Institution/Party-Divisions/Party-Divisions/",
  },
  senPD: {
    tier: "official",
    org: "US Senate",
    title: "Party Division (S03)",
    url: "https://www.senate.gov/pagelayout/history/one_item_and_teasers/partydiv.htm",
  },
};

export const RICH_RECORDS: Record<ChamberKey, Record<number, ElectionRecord>> = {
  senate: {
    2024: {
      status: "final",
      total: 100,
      after: { D: 45, R: 53, I: 2 },
      control: "R",
      controlWhy:
        "53 of 100 seats. The 2 independents caucus with Democrats, giving a 47-member Democratic-aligned caucus.",
      asOf: "Party composition, 119th Congress (2025-2027)",
      changeNA:
        'Congress composition record, not "100 seats won in the 2024 election": most Senate seats were not contested that year.',
      note: "45 Democrats + 53 Republicans + 2 independents = 100. The independents caucus with Democrats; they are not added twice. Party and caucus are stored separately. Search-indexed official totals; direct page extraction was unavailable.",
      src: ["senPD"],
    },
  },
  house: {
    2022: {
      status: "final",
      total: 435,
      after: { D: 213, R: 222 },
      contested: 435,
      control: "R",
      asOf: "Initial election results, 118th Congress",
      note: "Initial election results. Later resignations, deaths, special elections and changes of party are not included.",
      src: ["housePD"],
    },
    2024: {
      status: "final",
      total: 435,
      after: { D: 215, R: 220 },
      contested: 435,
      control: "R",
      asOf: "Initial election results, 119th Congress",
      note: "Change from 2022 on the same basis: Democrats +2, Republicans -2. Republicans retained the larger delegation. Initial election results, not a live roll of sitting members.",
      src: ["housePD"],
    },
  },
  gov: {},
};
