/*
 * WaningDay topics and their public descriptions (editorial handover, section 09).
 * One primary topic per article. History is a topic for dated records; an article is never
 * duplicated under several topics. Counts shown on the site are computed from published
 * records, never stored here.
 */

export type TopicSeed = { slug: string; name: string; description: string };

export const TOPICS: TopicSeed[] = [
  {
    slug: "politics-governance",
    name: "Politics & Governance",
    description: "Constitutions, institutions, elections and the exercise of public power.",
  },
  {
    slug: "economy",
    name: "Economy",
    description: "Prices, production, work and the choices that shape economic life.",
  },
  {
    slug: "education",
    name: "Education",
    description: "Learning, access and the policies that shape educational opportunity.",
  },
  {
    slug: "technology-media",
    name: "Technology & Media",
    description: "Digital systems, public information and the history of communication.",
  },
  {
    slug: "environment",
    name: "Environment",
    description: "Climate, resources and the evidence behind environmental decisions.",
  },
  {
    slug: "cities-society",
    name: "Cities & Society",
    description: "Housing, transport, public space and the institutions of everyday life.",
  },
  {
    slug: "sport-society",
    name: "Sport & Society",
    description: "Sport as a historical, social and institutional subject.",
  },
  {
    slug: "history",
    name: "History",
    description: "Dated records and the context behind change over time.",
  },
];

/** Shown for a topic that has no published items yet. */
export const EMPTY_TOPIC_MESSAGE = "Research in this topic is in preparation.";
