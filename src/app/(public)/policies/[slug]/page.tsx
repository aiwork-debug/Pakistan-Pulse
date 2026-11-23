import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ToastMessage } from "@/components/ui/toast-message";
import { kicker, textLink } from "@/lib/ui";

type PolicyPageProps = {
  params: Promise<{ slug: string }>;
};

type PolicySection = { heading: string; paragraphs: string[] };

type Policy = {
  title: string;
  summary: string;
  /** Shown in place of a "Last updated" date until the policy is adopted. */
  status: string;
  intro: string[];
  sections: PolicySection[];
  labels?: { label: string; meaning: string }[];
  showContactLink?: boolean;
};

/*
 * Public copy from the WaningDay editorial handover (sections 06, 07 and 08). Effective dates
 * are set only when a policy is approved and implemented. Privacy, cookies and terms need the
 * real publisher identity, contact route, hosting, processors, form storage, analytics,
 * embeds and retention details before final copy can be written; a generic claim such as
 * "we collect no data" would be unsafe. Accessibility copy must describe tested behaviour and
 * never claim WCAG conformance without an audit.
 */
const POLICIES: Record<string, Policy> = {
  editorial: {
    title: "Editorial standards",
    summary:
      "The principles intended to guide what WaningDay publishes: evidence, fairness, contributors, records, AI, corrections and counterfactuals.",
    status: "Proposed policy for adoption. The effective date will be set when it is approved and implemented.",
    intro: [],
    sections: [
      {
        heading: "Evidence and accuracy",
        paragraphs: [
          "We identify the sources for substantive factual claims and prefer original documents where available. We check names, dates, quotations, numerical units and relevant context before publication. We do not treat an AI answer, an anonymous post or repeated reporting from one original source as independent confirmation.",
        ],
      },
      {
        heading: "Fairness and uncertainty",
        paragraphs: [
          "We distinguish documented facts, attributed claims, analysis and opinion. We represent credible competing explanations fairly, with weight reflecting their evidence. Impartiality does not require treating unsupported assertions as equally established. Significant allegations should include the response of the person or organisation concerned, or a clear account of attempts to obtain one.",
        ],
      },
      {
        heading: "Public figures and contributors",
        paragraphs: [
          "Research subjects, external creators and authorised contributors are separate categories. We do not assign an article to someone who did not write or authorise it, imply membership without confirmation, or present a reproduced quotation as an interview we conducted.",
        ],
      },
      {
        heading: "Historical and legal records",
        paragraphs: [
          "We separate the date an event occurred from the date it was reported. Allegations, charges, court decisions and appeals are different stages and must be described accurately. Historical records retain their dates and any later correction or update.",
        ],
      },
      {
        heading: "AI and visual materials",
        paragraphs: [
          "AI may assist research organisation, drafting and translation. A human editor remains responsible for publication. We verify factual claims independently and disclose material AI-generated visuals or reconstructed scenes. Illustrations are not documentary evidence. We retain the source, creator, licence and credit for third-party media.",
        ],
      },
      {
        heading: "Conflicts and corrections",
        paragraphs: [
          "We identify material conflicts of interest and clearly label paid or sponsored work. Advertisers and featured people do not receive undisclosed control over conclusions. Significant errors receive visible corrections. Material that cannot be responsibly supported may be withdrawn with an explanatory notice.",
        ],
      },
      {
        heading: "Counterfactuals",
        paragraphs: [
          "What If content identifies its documented starting point, altered assumptions and speculative outcomes. It must not be indexed or presented as a report of events that actually happened.",
        ],
      },
    ],
  },
  corrections: {
    title: "Corrections",
    summary: "How to request a correction, how we assess it, and what a correction note contains.",
    status: "Proposed policy for adoption. The effective date will be set when it is approved and implemented.",
    intro: [
      "Accuracy is an ongoing responsibility. If you believe an item contains an error, use our contact page and choose Correction. Include the page address, the statement you dispute and the evidence supporting your correction. Please avoid sending unnecessary personal information.",
      "We assess the evidence and, where a material error is established, correct the item and explain the change. A factual correction is different from disagreement with a clearly labelled interpretation. If an item cannot remain published responsibly, we may replace it with a withdrawal notice.",
      "A correction note identifies the date, what was wrong and the corrected position. Minor spelling and formatting changes may be made without a separate public note when they do not change meaning.",
    ],
    sections: [],
    labels: [
      { label: "Explainer", meaning: "A sourced introduction to a subject." },
      { label: "Historical record", meaning: "A dated event or documentary entry." },
      { label: "Analysis", meaning: "Reasoned interpretation based on identified evidence." },
      { label: "Opinion", meaning: "An attributed viewpoint." },
      { label: "What If", meaning: "A counterfactual scenario, not an event report." },
      { label: "External source", meaning: "Material published by another organisation or creator." },
      { label: "Illustration", meaning: "A visual aid, not a photograph documenting an event." },
    ],
    showContactLink: true,
  },
  privacy: {
    title: "Privacy",
    summary: "How WaningDay handles personal information. This notice is being prepared.",
    status: "In preparation. This notice will be published once the actual data flows have been confirmed.",
    intro: [
      "Our privacy notice is being prepared. It will identify the publisher responsible for this site and how to contact them, the hosting and service providers involved, how any form submissions are stored, any analytics and embedded players, how long information is kept, the lawful bases relied on, any international transfers, and how you can exercise your rights.",
      "Until that notice is published, we do not make general claims about the information this site collects.",
    ],
    sections: [],
  },
  terms: {
    title: "Terms of use",
    summary: "The terms for using WaningDay. They are being prepared.",
    status: "In preparation. Terms will be published once the publisher identity and rights model are confirmed.",
    intro: [
      "Our terms of use are being prepared. They will set out who publishes WaningDay, how our original content and third-party materials may be used, the rules for anything readers submit, and the features the site actually offers.",
      "Original content and third-party materials on this site are subject to their respective rights and licences.",
    ],
    sections: [],
  },
  cookies: {
    title: "Cookies & choices",
    summary: "Which cookies this site uses and the choices available to you. This notice is being prepared.",
    status: "In preparation. This notice will be published after the site's cookies have been inventoried.",
    intro: [
      "Our cookie notice is being prepared. It will list the cookies and similar technologies this site actually uses, including any set by embedded content, explain why each is used, and describe the choices available to you.",
      "Optional tracking will not be activated until the appropriate consent or other applicable rules are in place.",
    ],
    sections: [],
  },
  accessibility: {
    title: "Accessibility",
    summary: "WaningDay's approach to accessibility. A full statement will follow testing.",
    status: "In preparation. A statement will be published after testing.",
    intro: [
      "We want WaningDay to be usable by as many people as possible. An accessibility statement describing tested behaviour and any known limits will be published once testing of keyboard navigation, focus, labels, headings, contrast, zoom, alt text and captions is complete.",
      "We do not claim conformance with any accessibility standard until an audit has been completed. If something on the site does not work for you, please tell us.",
    ],
    sections: [],
    showContactLink: true,
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(POLICIES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PolicyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const policy = POLICIES[slug];
  if (!policy) return { title: "Policy not found", robots: { index: false, follow: false } };
  return { title: policy.title, description: policy.summary };
}

export default async function PolicyPage({ params }: PolicyPageProps) {
  const { slug } = await params;
  const policy = POLICIES[slug];
  if (!policy) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
      <p className={kicker}>Policies</p>
      <h1 className="mt-4 font-serif text-5xl leading-tight font-bold text-ink">{policy.title}</h1>
      <ToastMessage tone="warning" className="mt-8">
        {policy.status}
      </ToastMessage>

      {policy.intro.length > 0 ? (
        <div className="mt-10 flex flex-col gap-6">
          {policy.intro.map((paragraph) => (
            <p key={paragraph} className="text-lg leading-[1.8] text-ink">
              {paragraph}
            </p>
          ))}
        </div>
      ) : null}

      {policy.sections.map((section) => (
        <section key={section.heading} className="mt-12 flex flex-col gap-4">
          <h2 className="font-serif text-3xl font-bold text-ink">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-lg leading-[1.8] text-ink">
              {paragraph}
            </p>
          ))}
        </section>
      ))}

      {policy.labels ? (
        <section aria-labelledby="labels-heading" className="mt-12 flex flex-col gap-4">
          <h2 id="labels-heading" className="font-serif text-3xl font-bold text-ink">
            Public labels
          </h2>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-left text-base">
              <caption className="sr-only">Labels used on WaningDay items and what they mean</caption>
              <thead className="bg-surface text-sm text-muted">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Label
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Meaning
                  </th>
                </tr>
              </thead>
              <tbody>
                {policy.labels.map((row) => (
                  <tr key={row.label} className="border-t border-border">
                    <th scope="row" className="px-4 py-3 font-semibold text-ink">
                      {row.label}
                    </th>
                    <td className="px-4 py-3 text-muted">{row.meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {policy.showContactLink ? (
        <p className="mt-12 text-base text-muted">
          <Link href="/contact" className={textLink}>
            Go to the contact page
          </Link>
        </p>
      ) : null}
    </div>
  );
}
