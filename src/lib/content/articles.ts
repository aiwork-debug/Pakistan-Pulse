import type { SourceId } from "@/lib/content/sources";

/*
 * WaningDay article drafts WD-A001 to WD-A010 and video scripts WD-V001 to WD-V003
 * (editorial handover, 17 November 2026). Text is reproduced as supplied.
 *
 * Publication fields from the handover, for every article: actual author/reviewer to be
 * assigned; publication date set on first publication; no public-figure byline; image
 * optional (a relevant licensed image or a text-only card); AI-assisted draft, human
 * editorial review required.
 */

/** Public labels (handover section 07). */
export type PublicLabel =
  | "Explainer"
  | "Historical record"
  | "Analysis"
  | "Opinion"
  | "What If"
  | "External source"
  | "Illustration"
  | "Editorial guide";

export type ArticleSeed = {
  id: string;
  slug: string;
  title: string;
  dek: string;
  topic: string;
  label: PublicLabel;
  paragraphs: string[];
  sources: SourceId[];
  /** Used instead of a source list when no external dataset is claimed. */
  sourceNote?: string;
  /** Ids of public-figure profiles this item relates to, without making them its author. */
  relatedProfileIds?: string[];
};

export const ARTICLES: ArticleSeed[] = [
  {
    id: "WD-A001",
    slug: "pakistan-1973-constitution-three-dates",
    title: "Pakistan's 1973 Constitution: three dates that matter",
    dek: "Adoption, authentication and commencement describe different stages in the constitutional record.",
    topic: "politics-governance",
    label: "Explainer",
    paragraphs: [
      "Pakistan's National Assembly records three important dates for the 1973 Constitution. The Assembly passed it on 10 April 1973. The President authenticated it on 12 April. It was promulgated on 14 August that year. These dates describe different stages and should not be used interchangeably. [S01]",
      'A timeline that records only "the Constitution was created in 1973" loses this sequence. A document can be agreed before it takes effect. Separating those stages helps a reader ask what legal arrangements operated between them.',
      "The same care applies to later amendments. A report about a proposed amendment is not evidence that the amendment became law. A contemporary explanation should identify the version of the constitutional text being discussed and the date relevant to its argument.",
      "This is a short guide to the chronology, not a claim that constitutional practice always matched the written text. Questions about political consent, institutional behaviour and the effects of particular provisions require additional documents and competing historical accounts.",
    ],
    sources: ["S01"],
  },
  {
    id: "WD-A002",
    slug: "us-house-2022-2024-comparing-the-same-measure",
    title: "The US House in 2022 and 2024: comparing the same measure",
    dek: "A small historical comparison shows why election results and live membership must remain separate.",
    topic: "politics-governance",
    label: "Explainer",
    paragraphs: [
      "The US House Historian records 213 Democratic and 222 Republican seats for the 118th Congress following the 2022 election, and 215 Democratic and 220 Republican seats for the 119th following the 2024 election. Both rows total 435 voting seats. [S02]",
      "On this measure, Democrats gained two seats and Republicans lost two between those elections. Republicans nevertheless retained the larger delegation. A net gain and a majority are different questions.",
      "The table describes initial election results for each Congress. It does not continuously incorporate resignations, deaths, special elections or changes of party. A later photograph of the chamber's membership can therefore show different numbers without invalidating this historical comparison.",
      "For readers, the essential checks are the year, chamber and counting basis. For a chart, missing records should remain unavailable. They should never be filled by copying the previous year or by treating an unknown number as zero.",
    ],
    sources: ["S02"],
  },
  {
    id: "WD-A003",
    slug: "why-lower-inflation-does-not-mean-lower-prices",
    title: "Why lower inflation does not necessarily mean lower prices",
    dek: "The rate of price increases and the price level answer different questions.",
    topic: "economy",
    label: "Explainer",
    paragraphs: [
      "Inflation describes how quickly prices rise. The Bank of England explains consumer-price inflation using changes in the cost of a representative basket of goods and services. A lower positive inflation rate means that prices are rising more slowly; it does not by itself mean they are falling. [S04]",
      "Consider an illustrative basket costing £100. A 10% increase takes it to £110. A subsequent 2% increase takes it to £112.20. Inflation has slowed sharply in this example, while the basket is more expensive than in either earlier period. These figures are arithmetic, not observations about a particular country or year.",
      "This distinction helps explain why a household may not experience immediate relief when a headline announces falling inflation. What it pays also depends on its own spending pattern and income.",
      "When comparing economic claims, record whether the figure is a monthly or annual rate, which index it uses and which period it covers. This article explains a concept; it does not provide a current inflation forecast or financial advice.",
    ],
    sources: ["S04"],
  },
  {
    id: "WD-A004",
    slug: "gdp-three-ways-to-describe-economic-production",
    title: "GDP: three ways to describe economic production",
    dek: "Output, income and expenditure are connected views of the same economy.",
    topic: "economy",
    label: "Explainer",
    paragraphs: [
      "Gross domestic product can be estimated through production, income or expenditure. The Office for National Statistics describes the output approach as measuring production activity, the income approach as adding income generated by production, and the expenditure approach as measuring final spending. In theory, the three approaches should agree. [S05]",
      "In practice, statisticians draw on different surveys and administrative sources. They reconcile estimates as more information becomes available. A revision is therefore not, by itself, evidence that an earlier release was deliberately false.",
      "A GDP headline still needs interpretation. Ask whether it describes a level or a growth rate, whether prices have been adjusted for, and which geographical area and period it covers. A quarterly movement should not be casually compared with an annual total.",
      "GDP is a measure of economic activity. A claim about how that activity benefits particular households needs evidence about distribution and circumstances as well. Careful reporting keeps the statistical measure and the broader judgement distinct.",
    ],
    sources: ["S05"],
  },
  {
    id: "WD-A005",
    slug: "education-beyond-enrolment-reading-goal-4",
    title: "Education beyond enrolment: reading Goal 4",
    dek: "Access to a classroom is one part of a wider educational ambition.",
    topic: "education",
    label: "Explainer",
    paragraphs: [
      "The United Nations' 2030 Agenda, adopted in 2015, includes Goal 4 on inclusive, equitable education and lifelong learning. Its targets address more than school entry: they include learning outcomes, early childhood provision, technical and higher education, skills and educational access. [S06]",
      "This framework is useful when evaluating a policy announcement. A promise to build classrooms answers one question. Whether children can attend, remain in education and learn effectively raises further questions.",
      "An enrolment figure is not interchangeable with attendance, completion or demonstrated learning. A documentary should identify what an indicator actually measures before presenting it as evidence of success or failure.",
      "Goal 4 is a commitment and a framework for assessment. Its existence does not prove that any country has achieved the targets. To assess a particular system, readers need dated local data, definitions, methods and an account of who may be missing from the figures.",
    ],
    sources: ["S06"],
  },
  {
    id: "WD-A006",
    slug: "1989-and-1993-two-milestones-in-the-history-of-the-web",
    title: "1989 and 1993: two milestones in the history of the Web",
    dek: "An invention and the decision to make its software openly available are separate parts of the story.",
    topic: "technology-media",
    label: "Explainer",
    paragraphs: [
      "CERN records that Tim Berners-Lee invented the World Wide Web while working there in 1989. It was developed to help scientists share information. The first website described the Web project itself and ran on his NeXT computer. [S07]",
      "On 30 April 1993, CERN placed the Web software in the public domain. CERN subsequently made a release available under an open licence. These are distinct milestones: the development of a system and decisions about how others could use it. [S07]",
      "For historical analysis, this distinction opens a useful question: how do technical ideas spread when the conditions for adoption change? Answering it requires evidence about institutions, developers and users as well as the initial invention.",
      "For a counterfactual documentary, the 1993 decision offers a clear starting point. An alternative licensing policy can be imagined, but its consequences must be labelled as possibilities. The documented decision is a fact; the world that might have followed a different decision is not.",
    ],
    sources: ["S07"],
  },
  {
    id: "WD-A007",
    slug: "climate-numbers-need-dates-and-baselines",
    title: "Climate numbers need dates and baselines",
    dek: "A warming figure means little without the periods being compared.",
    topic: "environment",
    label: "Explainer",
    paragraphs: [
      "The IPCC's 2023 synthesis assessment states that human activities, principally greenhouse-gas emissions, caused global warming. It reports global surface temperature approximately 1.1°C higher in 2011-2020 than in 1850-1900. [S08]",
      "The reference periods are part of the finding. This is not a temperature increase for one city, one day or the year 2026. Removing those dates changes what readers may understand the number to mean.",
      "The finding also illustrates a general rule for reading charts: identify the measure, geographical coverage, baseline and averaging period before comparing values. A global average and a local extreme answer different questions.",
      "A historical assessment remains valuable as a dated record. If a later article discusses a newer period, it should add the appropriate newer evidence rather than silently replace the original number. Preserving the distinction lets readers follow how the evidence develops.",
    ],
    sources: ["S08"],
  },
  {
    id: "WD-A008",
    slug: "new-urban-agenda-a-framework-not-a-delivery-report",
    title: "The New Urban Agenda: a framework, not a delivery report",
    dek: "International commitments and changes in a neighbourhood must be evidenced separately.",
    topic: "cities-society",
    label: "Explainer",
    paragraphs: [
      "The New Urban Agenda was adopted at the Habitat III conference in Quito on 20 October 2016. The United Nations General Assembly endorsed it on 23 December 2016. UN-Habitat presents it as a framework for sustainable urban development. [S09]",
      "The adoption of a framework does not establish that a particular city has improved housing, transport or public space. Those outcomes need local evidence and a defined period of comparison.",
      "A practical documentary might follow one public project from proposal through budget, procurement, construction and use. Each stage answers a different question. A funding announcement should not be presented as a completed service.",
      "Residents' accounts can reveal consequences that an administrative table misses, while documents can help test the scale and timing of a claim. The strongest account explains how these forms of evidence fit together and where the record remains incomplete.",
    ],
    sources: ["S09"],
  },
  {
    id: "WD-A009",
    slug: "athens-1896-the-beginning-of-the-modern-olympic-games",
    title: "Athens 1896: the beginning of the modern Olympic Games",
    dek: "A sporting milestone provides a starting point for examining institutions and historical change.",
    topic: "sport-society",
    label: "Explainer",
    paragraphs: [
      "The International Olympic Committee traces its foundation to Pierre de Coubertin's initiative in 1894. The first Olympic Games of the modern era followed in Athens in 1896. The IOC's historical factsheet dates those Games to 6-15 April. [S10, S11]",
      'The word "modern" matters. The ancient Olympic tradition and the modern international institution belong to different historical settings. A short label should not collapse them into one uninterrupted organisation.',
      "For a documentary, the event can be a starting point for questions about participation, national representation and how sporting rules develop. Those questions require their own evidence; the founding date alone cannot answer them.",
      "Historical sport coverage can remain useful without a live results service. By identifying the event, its institutional sources and the questions still to investigate, a publication can give readers a durable introduction rather than an invented match report.",
    ],
    sources: ["S10", "S11"],
  },
  {
    id: "WD-A010",
    slug: "how-to-read-an-evidence-led-article",
    title: "How to read an evidence-led article",
    dek: "A short guide to separating a claim, its source and the interpretation built upon it.",
    topic: "technology-media",
    label: "Editorial guide",
    paragraphs: [
      "A source and a conclusion are not the same thing. A speech establishes what a speaker said. It does not automatically establish that everything asserted in the speech was true. An article should make that distinction visible.",
      "Begin with the central claim. Is it a dated event, a number, an allegation, an interpretation or a prediction? Then ask which source supports it and whether that source is in a position to know.",
      "Next, inspect the chain of reporting. Several articles can all depend on the same original statement. Repetition is not necessarily independent corroboration. Dates matter too: an older report cannot establish the latest status of a changing situation.",
      "Finally, look for what would change the conclusion. A strong interpretation should be able to acknowledge contrary evidence and explain its limits. In a What If scenario, readers should be told which assumptions have been altered.",
      "This is WaningDay's proposed reading method, not an empirical claim that every published item already meets it. Readers should be able to test the article against its sources and request a supported correction.",
    ],
    sources: [],
    sourceNote: "Original editorial guidance; no external factual dataset claimed.",
  },
];

/**
 * Video scripts. Production assets, NOT published videos: they live in the private
 * production queue (draft stories in the workspace). No play button, duration, view count,
 * thumbnail or watch URL may be created before a video exists.
 */
export type ScriptSeed = {
  id: string;
  slug: string;
  title: string;
  kind: string;
  topic: string;
  narration: string;
  visualDirection: string;
  sources: SourceId[];
};

/** Production notes shared by all three scripts. */
export const SCRIPT_PRODUCTION_NOTES =
  "Suggested length: about 45-75 seconds, depending on delivery. Use the actual recorded duration when published. Assign a real presenter or narrator; do not clone a featured person's voice. These scripts do not establish a WaningDay video channel URL. Link to the matching article and sources.";

export const SCRIPTS: ScriptSeed[] = [
  {
    id: "WD-V001",
    slug: "script-why-falling-inflation-can-still-feel-expensive",
    title: "Why falling inflation can still feel expensive",
    kind: "Explainer | Original short script | Not yet produced",
    topic: "economy",
    narration:
      "Imagine a basket that costs one hundred pounds. A ten per cent rise makes it one hundred and ten. If it rises by two per cent the next year, it costs one hundred and twelve pounds and twenty pence. Inflation has slowed, but the price has still increased. These are illustrative figures, not current national statistics. The difference is between the speed of change and the level of prices. So, when you hear that inflation has fallen, ask: which measure, over which period, and what has happened to income? The headline alone cannot describe every household's experience. Read the accompanying explainer and its source on WaningDay.",
    visualDirection:
      'Original three-step graphic: £100 > £110 > £112.20; caption "Illustrative example". No footage implying interviews or current supermarket reporting.',
    sources: ["S04"],
  },
  {
    id: "WD-V002",
    slug: "script-three-dates-in-pakistans-constitutional-history",
    title: "Three dates in Pakistan's constitutional history",
    kind: "Historical explainer | Original short script | Not yet produced",
    topic: "politics-governance",
    narration:
      "A constitution has a history before it begins operating. Pakistan's National Assembly records passage of the 1973 Constitution on the tenth of April, presidential authentication on the twelfth of April, and promulgation on the fourteenth of August. These are three stages, not three competing answers to the same question. A timeline should preserve the difference. The next question is how written institutions worked in practice. That requires more than a date: it requires documents, decisions and competing accounts. On WaningDay, the chronology is the starting point for investigation, not the end of the argument.",
    visualDirection:
      "Three dated text panels; document facsimile only when rights and provenance are recorded. No invented archival photograph.",
    sources: ["S01"],
  },
  {
    id: "WD-V003",
    slug: "script-what-if-the-web-had-followed-a-different-licensing-path",
    title: "What If the Web had followed a different licensing path?",
    kind: "What If - by UT | Original short script | Not yet produced",
    topic: "technology-media",
    narration:
      "First, the documented starting point: CERN placed the Web software in the public domain in April 1993. Now the hypothetical change: imagine that using it had instead required a paid licence. One possible outcome is slower adoption by organisations with little money. Another is that a competing open system attracts those users. A third is that licensing income supports development while some uses remain free. None of these possibilities is established history. Their likelihood would depend on licence terms, competing systems and how users responded. What this question reveals is a research task: technology spreads through institutions and choices as well as inventions. This is What If - by UT. The record and the speculation remain separate.",
    visualDirection:
      'Show "Documented history" before the hinge, then a persistent "Hypothetical scenario" label. Three branches are alternative possibilities, not probability estimates.',
    sources: ["S07"],
  },
];

export function articleBySlug(slug: string): ArticleSeed | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

/** The public notice shown on every AI-assisted article until a named editor is recorded. */
export const AI_DISCLOSURE =
  "AI-assisted draft. A human editor remains responsible for publication; the author and reviewer will be named when assigned.";
