import { RICH_RECORDS } from "@/lib/elections/raw-data";
import type {
  ChamberKey,
  ElectionRecord,
  ElectionType,
  ElectionYear,
  PartyKey,
  SeatChange,
} from "@/lib/elections/types";

export { INDEX_SOURCE, RETRIEVED, SOURCES } from "@/lib/elections/raw-data";

export const CHAMBERS: ChamberKey[] = ["senate", "house", "gov"];

export const CHAMBER_NAMES: Record<ChamberKey, string> = {
  senate: "US Senate",
  house: "US House",
  gov: "Governors",
};

/** The latest year with verified records. The module defaults to the verified 2024 House record. */
export const LATEST_YEAR = 2024;

/** Shown wherever a record has not been sourced. Missing data is unavailable, never zero. */
export const UNAVAILABLE_LABEL = "Verified data not yet added";

/**
 * The election years covered so far, newest first. 2026 is listed so readers can see that its
 * results are not yet available; no complete historical coverage is implied.
 */
export const ELECTION_INDEX: ElectionYear[] = [2026, 2024, 2022].map((year) => ({
  year,
  label: String(year),
  type: (year % 4 === 0 ? "pres" : "mid") as ElectionType,
}));

export const ELECTION_BY_YEAR: Record<number, ElectionYear> = Object.fromEntries(
  ELECTION_INDEX.map((entry) => [entry.year, entry]),
);

function buildData(): Record<ChamberKey, Record<number, ElectionRecord>> {
  return {
    senate: { ...RICH_RECORDS.senate },
    house: { ...RICH_RECORDS.house },
    gov: { ...RICH_RECORDS.gov },
  };
}

export const ELECTION_DATA = buildData();

/** Years (oldest first) with at least one chamber's party totals. */
export const PARTY_RESULT_YEARS: number[] = ELECTION_INDEX.map((entry) => entry.year)
  .filter((year) => CHAMBERS.some((chamber) => getRecord(chamber, year)))
  .sort((a, b) => a - b);

export function getRecord(chamber: ChamberKey, year: number): ElectionRecord | undefined {
  const record = ELECTION_DATA[chamber][year];
  return record && !record.baseline ? record : undefined;
}

/* ---------- Calculations ---------- */

export function seats(
  record: { after: Partial<Record<PartyKey, number>> } | undefined,
  key: PartyKey,
): number {
  return record?.after[key] ?? 0;
}

export function count(
  values: Partial<Record<PartyKey, number>> | undefined,
  key: PartyKey,
): number {
  return values?.[key] ?? 0;
}

export function majorityOf(record: ElectionRecord): number {
  return Math.floor(record.total / 2) + 1;
}

export function formatChange(n: number): string {
  if (n > 0) return `+${n}`;
  if (n < 0) return `−${Math.abs(n)}`;
  return "0";
}

export function partyLabel(record: ElectionRecord | undefined, key: "D" | "R"): string {
  return record?.partyLabels?.[key] ?? (key === "D" ? "Democrats" : "Republicans");
}

export function isSamePartyPair(a: ElectionRecord, b: ElectionRecord): boolean {
  return partyLabel(a, "D") === partyLabel(b, "D") && partyLabel(a, "R") === partyLabel(b, "R");
}

export function electionTypeLabel(year: number): string {
  return ELECTION_BY_YEAR[year]?.type === "mid" ? "Midterm" : "Presidential";
}

/** Seat change attributable to the election itself, or null when it cannot be established. */
export function seatChange(chamber: ChamberKey, year: number): SeatChange | null {
  const record = getRecord(chamber, year);
  if (!record || record.changeNA) return null;
  if (record.changeOverride) return { ...record.changeOverride, O: 0, basis: "before" };
  if (record.status === "provisional") {
    if (!record.flips) return null;
    return {
      D: record.flips.toD - record.flips.toR,
      R: record.flips.toR - record.flips.toD,
      I: 0,
      O: 0,
      basis: "flips",
      atLeast: Boolean(record.flips.atLeast),
    };
  }
  let base = record.before;
  if (chamber === "house") {
    const previous = getRecord("house", year - 2);
    // Compare only the same measure (initial election results) in both years.
    if (!previous || previous.total !== record.total) return null;
    base = previous.after;
  }
  if (!base) return null;
  return {
    D: count(record.after, "D") - count(base, "D"),
    R: count(record.after, "R") - count(base, "R"),
    I: count(record.after, "I") - count(base, "I"),
    O: count(record.after, "O") - count(base, "O"),
    basis: chamber === "house" ? "prev" : "before",
  };
}

export function changeLabel(chamber: ChamberKey, year: number, change: SeatChange): string {
  if (change.basis === "flips") return "Confirmed gains so far";
  if (chamber === "house") return `Gains and losses vs ${year - 2}`;
  return "Gains and losses in this election";
}

/** How many of the three categories (Senate, House, Governors) have party totals for a year. */
export function coverageOf(year: number): number {
  return CHAMBERS.filter((chamber) => getRecord(chamber, year)).length;
}

/** The same checks the original prototype runs before publishing. Returns a list of problems. */
export function validateElectionData(): string[] {
  const problems: string[] = [];
  const total = (values: Partial<Record<PartyKey, number>>) =>
    Object.values(values).reduce<number>((sum, value) => sum + (value ?? 0), 0);
  for (const chamber of CHAMBERS) {
    for (const [year, record] of Object.entries(ELECTION_DATA[chamber])) {
      if (record.baseline) continue;
      if (total(record.after) !== record.total)
        problems.push(`${chamber} ${year}: seats add to ${total(record.after)}`);
      if (record.before && total(record.before) !== record.total)
        problems.push(`${chamber} ${year}: pre-election seats`);
      if (chamber === "senate" && record.won && total(record.won) !== record.contested)
        problems.push(`senate ${year}: races won do not match contested`);
      for (const snapshot of record.snapshots ?? []) {
        const n = snapshot.D + snapshot.R + (snapshot.I ?? 0) + (snapshot.U ?? 0);
        if (n !== record.total) problems.push(`${chamber} ${year} snapshot ${snapshot.when}`);
      }
      if (!record.src.length) problems.push(`${chamber} ${year}: no source`);
      if (
        record.status === "provisional" &&
        record.outstanding &&
        record.outstanding.length !== seats(record, "U")
      )
        problems.push(`${chamber} ${year}: outstanding list does not match uncalled count`);
    }
  }
  return problems;
}
