import type { SourceId } from "@/lib/content/sources";

/*
 * Historical records ready to import (editorial handover, section 23). Each is a historical
 * fact record, not a publication date or proof of its wider effects.
 *
 * Date precision is stored explicitly. 1989 is never converted to 1 January 1989; the
 * sortKey only orders incomplete dates and is never displayed.
 *
 * This launch pack does not complete the Pakistan documentary chronology that begins in
 * 1930. Iqbal's Allahabad address and subsequent events should be added from specifically
 * verified primary editions; the limited 1973 entries do not cover the whole national story.
 */

export type DatePrecision = "year" | "month" | "day";

export type HistoricalRecord = {
  /** ISO-style date at the stated precision: "1894", "2015-09" or "1973-04-10". */
  date: string;
  precision: DatePrecision;
  record: string;
  source: SourceId;
  region: string;
  /** How far the source supports the record, and its limits. */
  confidenceNote: string;
  /** Article ids this record supports. */
  relatedArticleIds: string[];
  sourceChecked: string;
};

const CHECKED = "2026-11-17";

export const HISTORICAL_RECORDS: HistoricalRecord[] = [
  {
    date: "1894",
    precision: "year",
    record: "International Olympic Committee founded",
    source: "S10",
    region: "International",
    confidenceNote: "Institutional account by the IOC; year precision only.",
    relatedArticleIds: ["WD-A009"],
    sourceChecked: CHECKED,
  },
  {
    date: "1896-04-06",
    precision: "day",
    record: "First modern Olympic Games begin in Athens",
    source: "S11",
    region: "Greece",
    confidenceNote: "IOC factsheet (30 March 2026) dates the Games 6-15 April 1896; this record is the start date.",
    relatedArticleIds: ["WD-A009"],
    sourceChecked: CHECKED,
  },
  {
    date: "1973-04-10",
    precision: "day",
    record: "Pakistan National Assembly passes the Constitution",
    source: "S01",
    region: "Pakistan",
    confidenceNote: "Official institutional chronology; reliable for the date, not the sole interpretation of contested history.",
    relatedArticleIds: ["WD-A001"],
    sourceChecked: CHECKED,
  },
  {
    date: "1973-04-12",
    precision: "day",
    record: "President authenticates Pakistan's Constitution",
    source: "S01",
    region: "Pakistan",
    confidenceNote: "Official institutional chronology; reliable for the date, not the sole interpretation of contested history.",
    relatedArticleIds: ["WD-A001"],
    sourceChecked: CHECKED,
  },
  {
    date: "1973-08-14",
    precision: "day",
    record: "Pakistan's 1973 Constitution promulgated",
    source: "S01",
    region: "Pakistan",
    confidenceNote: "Official institutional chronology; reliable for the date, not the sole interpretation of contested history.",
    relatedArticleIds: ["WD-A001"],
    sourceChecked: CHECKED,
  },
  {
    date: "1989",
    precision: "year",
    record: "World Wide Web invented at CERN",
    source: "S07",
    region: "Switzerland (CERN)",
    confidenceNote: "CERN institutional account; year precision only.",
    relatedArticleIds: ["WD-A006"],
    sourceChecked: CHECKED,
  },
  {
    date: "1993-04-30",
    precision: "day",
    record: "CERN releases Web software into the public domain",
    source: "S07",
    region: "Switzerland (CERN)",
    confidenceNote: "CERN institutional account; exact date recorded by CERN.",
    relatedArticleIds: ["WD-A006"],
    sourceChecked: CHECKED,
  },
  {
    date: "2015-09",
    precision: "month",
    record: "UN adopts the 2030 Agenda",
    source: "S06",
    region: "International",
    confidenceNote: "UN source; month precision only. A policy commitment, not evidence of delivery.",
    relatedArticleIds: ["WD-A005"],
    sourceChecked: CHECKED,
  },
  {
    date: "2016-10-20",
    precision: "day",
    record: "New Urban Agenda adopted in Quito",
    source: "S09",
    region: "Ecuador / International",
    confidenceNote: "UN-Habitat account of adoption at Habitat III. A framework, not a delivery report.",
    relatedArticleIds: ["WD-A008"],
    sourceChecked: CHECKED,
  },
  {
    date: "2016-12-23",
    precision: "day",
    record: "UN General Assembly endorses New Urban Agenda",
    source: "S09",
    region: "International",
    confidenceNote: "UN-Habitat account of General Assembly endorsement.",
    relatedArticleIds: ["WD-A008"],
    sourceChecked: CHECKED,
  },
];

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** Displays a record date at its own precision, without inventing a day or month. */
export function formatRecordDate(record: Pick<HistoricalRecord, "date" | "precision">): string {
  const [year, month, day] = record.date.split("-");
  const monthName = month ? MONTHS[Number(month) - 1] : undefined;
  if (record.precision === "year" || !monthName) return year ?? record.date;
  if (record.precision === "month" || !day) return `${monthName} ${year}`;
  return `${Number(day)} ${monthName} ${year}`;
}
