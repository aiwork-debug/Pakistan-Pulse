/*
 * WaningDay source register (editorial handover, 17 November 2026, Edition 1.0).
 * Access/research check date: 17 November 2026. URLs identify the supporting documents;
 * access is not a licence to reproduce their images or full text.
 */

export type SourceId =
  | "S01"
  | "S02"
  | "S03"
  | "S04"
  | "S05"
  | "S06"
  | "S07"
  | "S08"
  | "S09"
  | "S10"
  | "S11"
  | "S12"
  | "S13"
  | "S14"
  | "S15"
  | "S16"
  | "S17"
  | "S18"
  | "S19"
  | "S20";

export type SourceEntry = {
  id: SourceId;
  title: string;
  url: string;
  /** How the source may be used, from the handover's source register. */
  note: string;
};

/** Date the sources were checked for the handover. */
export const SOURCES_CHECKED = "2026-11-17";

export const SOURCE_REGISTER: Record<SourceId, SourceEntry> = {
  S01: {
    id: "S01",
    title: "National Assembly of Pakistan: parliamentary history",
    url: "https://www.na.gov.pk/en/content.php?id=75",
    note: "Official institutional chronology; use for dates, not as the sole interpretation of contested history.",
  },
  S02: {
    id: "S02",
    title: "US House Historian: Party Divisions",
    url: "https://history.house.gov/Institution/Party-Divisions/Party-Divisions/",
    note: "Initial-election party divisions. Historical footnotes matter; this is not a live membership feed.",
  },
  S03: {
    id: "S03",
    title: "US Senate: Party Division",
    url: "https://www.senate.gov/pagelayout/history/one_item_and_teasers/partydiv.htm",
    note: "Official search-indexed 119th Congress totals; direct page extraction unavailable. Store party and caucus separately.",
  },
  S04: {
    id: "S04",
    title: "Bank of England: What is inflation?",
    url: "https://www.bankofengland.co.uk/explainers/what-is-inflation",
    note: "Used for definitions only, not its changing current-rate panel.",
  },
  S05: {
    id: "S05",
    title: "ONS: Gross domestic product QMI",
    url: "https://www.ons.gov.uk/economy/grossdomesticproductgdp/methodologies/grossdomesticproductgdpqmi",
    note: "Official statistical methodology.",
  },
  S06: {
    id: "S06",
    title: "United Nations: Transforming our world, 2030 Agenda",
    url: "https://sdgs.un.org/2030agenda",
    note: "Goal 4 and education targets; a policy commitment, not evidence of delivery.",
  },
  S07: {
    id: "S07",
    title: "CERN: The birth of the Web",
    url: "https://home.cern/science/computing/the-birth-of-the-web/",
    note: "Institutional account of 1989 invention and 1993 public-domain release.",
  },
  S08: {
    id: "S08",
    title: "IPCC: AR6 Synthesis Report headline statements",
    url: "https://www.ipcc.ch/report/ar6/syr/resources/spm-headline-statements/",
    note: "2023 assessment, statement A.1; 1.1 degrees C refers to 2011-2020 versus 1850-1900.",
  },
  S09: {
    id: "S09",
    title: "UN-Habitat: New Urban Agenda",
    url: "https://unhabitat.org/about-us/new-urban-agenda",
    note: "Adoption on 20 October 2016 and UN endorsement on 23 December 2016.",
  },
  S10: {
    id: "S10",
    title: "IOC: History of the IOC",
    url: "https://www.olympics.com/ioc/history",
    note: "1894 establishment and 1896 first modern Games.",
  },
  S11: {
    id: "S11",
    title: "IOC: The Games of the Olympiad factsheet, 30 March 2026",
    url: "https://stillmed.olympics.com/media/Documents/Olympic-Games/Factsheets/The-Games-of-the-Olympiad.pdf",
    note: "Athens dates: 6-15 April 1896.",
  },
  S12: {
    id: "S12",
    title: "CPJ: Imran Riaz Khan, 5 March 2024",
    url: "https://cpj.org/2024/03/pakistani-journalist-imran-riaz-khan-held-in-terrorism-investigation/",
    note: "Supports journalist and current-affairs YouTube description; no current legal-status claim reused.",
  },
  S13: {
    id: "S13",
    title: "Moeed Pirzada: published biography",
    url: "https://moeedpirzada.pk/profile/",
    note: "Self-description, retrieved through search; direct fetch timed out. Use limited role wording.",
  },
  S14: {
    id: "S14",
    title: "ARY News: Sabir Shakir author archive",
    url: "https://arynews.tv/author/sabir-shakir",
    note: "Former Islamabad bureau chief and journalistic career.",
  },
  S15: {
    id: "S15",
    title: "PTI: Dr Shahbaz Gill",
    url: "https://insafpk.org/leadership/dr-shahbaz-gill",
    note: "Party source: affiliation and former spokesperson role only. Do not reuse its disputed education or custodial claims as established facts.",
  },
  S16: {
    id: "S16",
    title: "Atlantic Council: Wajahat Khan",
    url: "https://www.atlanticcouncil.org/expert/wajahat-khan/",
    note: "Professional biography; avoid treating undated affiliation as guaranteed current employment.",
  },
  S17: {
    id: "S17",
    title: "UNESCO: Arshad Sharif, Observatory of Killed Journalists",
    url: "https://www.unesco.org/en/safety-journalists/observatory/243af797-9b44-4471-afb4-93a50578dd30",
    note: "Journalist and date of death.",
  },
  S18: {
    id: "S18",
    title: "CPJ: Arshad Sharif record",
    url: "https://cpj.org/data/people/arshad-sharif/",
    note: "Historical account of killing in Kenya; not a substitute for a current court-case check.",
  },
  S19: {
    id: "S19",
    title: "ICO: Cookies and privacy notices in detail",
    url: "https://ico.org.uk/for-organisations/advice-for-small-organisations/privacy-notices-and-cookies/cookies-and-privacy-notices-in-detail",
    note: "Privacy notice preparation; the notice must describe the actual processing.",
  },
  S20: {
    id: "S20",
    title: "Journalism Pakistan: Samina Pasha resignation report",
    url: "https://www.journalismpakistan.com/samina-pasha-resigns-from-gnn-amid-pressure-from-certain-quarters",
    note: "Secondary report contradicts an undated claim that she is currently at GNN. Do not infer her present employer.",
  },
};

export function sourcesFor(ids: readonly SourceId[]): SourceEntry[] {
  return ids.map((id) => SOURCE_REGISTER[id]);
}
