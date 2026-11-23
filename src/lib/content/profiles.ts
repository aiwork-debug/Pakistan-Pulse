import type { SourceId } from "@/lib/content/sources";

/*
 * Public-figure research profiles (editorial handover, sections 10 and 11).
 *
 * These people are SUBJECTS of independent research, not WaningDay authors, staff or
 * accounts. Keep them separate from authenticated users: an article may relate to a profile
 * without making that person its author. Do not add unverified birth dates, schooling,
 * citizenship, live subscriber counts, legal conclusions or AI-generated portraits.
 * Other previously prepared profiles (for example Samina Pasha, Waqar Malik, Mirza Shahzad
 * Akbar, Qasim Khan Suri, Imran Khan) can be added only after the same claim-by-claim checks,
 * in their correct role categories, and without assuming every subject is a journalist.
 */

export type PublicProfile = {
  id: string;
  slug: string;
  name: string;
  role: string;
  summary: string;
  sources: SourceId[];
  avatarGradient: string;
  memorial?: boolean;
};

/** Shown with every profile. */
export const PROFILE_NOTICE =
  "Independent research profile. Inclusion does not imply endorsement, membership or participation in WaningDay.";

export const PROFILES_CHECKED = "2026-11-17";

export const PUBLIC_PROFILES: PublicProfile[] = [
  {
    id: "WD-001",
    slug: "shahbaz-gill",
    name: "Dr Shahbaz Gill",
    role: "Political figure and commentator",
    summary:
      "Dr Shahbaz Gill is associated with Pakistan Tehreek-e-Insaf. The party's biography describes his previous role as spokesperson for the Punjab chief minister and his work as a political analyst. This is a public-figure profile; his party affiliation should remain visible when readers assess his commentary.",
    sources: ["S15"],
    avatarGradient: "mist",
  },
  {
    id: "WD-002",
    slug: "imran-riaz-khan",
    name: "Imran Riaz Khan",
    role: "Journalist and digital commentator",
    summary:
      "Imran Riaz Khan is a Pakistani journalist whose work includes current-affairs commentary on YouTube. His journalism and experiences of detention have been documented by the Committee to Protect Journalists. This profile introduces his public work; it does not establish a relationship with WaningDay.",
    sources: ["S12"],
    avatarGradient: "teal",
  },
  {
    id: "WD-003",
    slug: "moeed-pirzada",
    name: "Dr Moeed Pirzada",
    role: "Journalist and political commentator",
    summary:
      "Dr Moeed Pirzada is a Pakistani journalist and political commentator with a background in television presenting and strategic-affairs analysis. His published professional biography describes interviews with political leaders and work across public affairs. This independent profile concerns his public career.",
    sources: ["S13"],
    avatarGradient: "deep",
  },
  {
    id: "WD-004",
    slug: "sabir-shakir",
    name: "Sabir Shakir",
    role: "Journalist and former Islamabad bureau chief",
    summary:
      "Sabir Shakir is a Pakistani journalist. ARY News identifies him as a former Islamabad bureau chief and maintains an archive of his reporting. His inclusion here is as a subject of independent research, not as a confirmed WaningDay author.",
    sources: ["S14"],
    avatarGradient: "teal",
  },
  {
    id: "WD-007",
    slug: "wajahat-saeed-khan",
    name: "Wajahat Saeed Khan",
    role: "Journalist and author",
    summary:
      "Wajahat Saeed Khan is a journalist and author whose professional work includes reporting on South Asian security and the Afghanistan-Pakistan region. His Atlantic Council biography records his work with NBC News in Kabul and Islamabad. This summary does not claim that any listed affiliation remains a current appointment.",
    sources: ["S16"],
    avatarGradient: "mist",
  },
  {
    id: "WD-009",
    slug: "arshad-sharif",
    name: "Arshad Sharif",
    role: "Journalist | Memorial profile",
    summary:
      "Arshad Sharif was a Pakistani journalist. UNESCO records his death on 23 October 2022, and the Committee to Protect Journalists documents his killing in Kenya. This memorial profile preserves a dated public record. Claims about responsibility and subsequent legal proceedings require their own attributed, updated evidence.",
    sources: ["S17", "S18"],
    avatarGradient: "deep",
    memorial: true,
  },
];
