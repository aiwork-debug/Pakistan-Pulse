import type { Metadata } from "next";
import Link from "next/link";
import { ProfileCard } from "@/components/feed/profile-card";
import { PROFILE_NOTICE, PUBLIC_PROFILES } from "@/lib/content/profiles";
import { buttonPrimary, buttonSecondary, kicker } from "@/lib/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "WaningDay is an independent research and publishing project focused on history, public affairs, documentary analysis and the ideas that shape societies.",
};

/*
 * Public copy from the WaningDay handover (section 05). Before final publication the owner
 * must confirm that "independent" accurately describes editorial control, disclose relevant
 * ownership, funding, sponsorship or political relationships, and add the actual publisher
 * identity and contact route. The page makes no claim of independent approval: the editorial
 * workflow must be implemented before compliance is claimed.
 */

const PRINCIPLES = [
  {
    title: "Why WaningDay?",
    text: "The name reflects the founder's Quran-inspired idea of the declining day: a reminder that time passes and that reflection, truthfulness and responsibility matter. This is a statement of inspiration, not a claim to religious authority. Our work is intended to be accessible to people of all backgrounds and beliefs.",
  },
  {
    title: "Our approach",
    text: "We distinguish facts from interpretations and hypotheses. We look for original documents, identify who produced each source and explain important limitations. A confident opinion is not a substitute for evidence, and a disagreement is not resolved by counting how many people repeat it.",
  },
  {
    title: "People and independence",
    text: "People featured in research profiles are not automatically WaningDay contributors. Any employment, contribution or partnership will be identified only when confirmed. An external link or embedded item does not imply endorsement by its creator.",
  },
];

const FORMATS = [
  { title: "Analysis & Records", text: "Analysis & Records provides explainers and documentary context." },
  { title: "Public-figure profiles", text: "Public-figure profiles describe people relevant to the public record." },
  {
    title: "What If - by UT",
    text: "What If - by UT explores alternative scenarios with an explicit boundary between documented history and speculation.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
      {/* Intro */}
      <section aria-labelledby="about-heading" className="mx-auto max-w-3xl py-16 text-center lg:py-24">
        <p className={kicker}>Evidence. Context. Perspective.</p>
        <h1 id="about-heading" className="mt-6 font-serif text-5xl leading-tight font-bold text-ink lg:text-6xl">
          About WaningDay
        </h1>
        <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-muted">
          WaningDay is an independent research and publishing project focused on history, public
          affairs, documentary analysis and the ideas that shape societies. Our purpose is to make
          complex subjects easier to examine without hiding uncertainty or reducing every question
          to a slogan.
        </p>
      </section>

      {/* Purpose */}
      <section
        aria-labelledby="mission-heading"
        className="grid gap-12 border-y border-border py-16 lg:grid-cols-12 lg:gap-16 lg:py-24"
      >
        <div className="lg:col-span-5">
          <h2 id="mission-heading" className="font-serif text-3xl font-bold text-ink">
            Our purpose
          </h2>
        </div>
        <div className="flex flex-col gap-6 text-lg leading-8 text-muted lg:col-span-7">
          <p>
            We connect explanatory writing, public records, timelines and visual storytelling. Our
            interests include politics and governance, economics, education, technology, the
            environment and the history of everyday life.
          </p>
          <p>The aim is a useful record that readers can revisit, question and improve.</p>
        </div>
      </section>

      {/* Principles */}
      <section aria-labelledby="values-heading" className="py-16 lg:py-24">
        <h2 id="values-heading" className="sr-only">
          Our principles
        </h2>
        <ul className="grid gap-12 md:grid-cols-3 md:gap-10">
          {PRINCIPLES.map((value) => (
            <li key={value.title} className="flex flex-col gap-4 border-t-2 border-primary pt-6">
              <h3 className="font-serif text-2xl font-semibold text-ink">{value.title}</h3>
              <p className="text-base leading-7 text-muted">{value.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Formats */}
      <section
        aria-labelledby="publish-heading"
        className="grid gap-10 rounded-xl border border-border bg-surface p-8 sm:p-12 lg:grid-cols-12"
      >
        <div className="lg:col-span-5">
          <h2 id="publish-heading" className="font-serif text-3xl font-bold text-ink">
            Our formats
          </h2>
        </div>
        <div className="flex flex-col gap-5 text-base leading-7 text-ink lg:col-span-7">
          <p>
            Each item carries a public label, such as Explainer, Historical record, Analysis,
            Opinion or What If, so readers can see what kind of material they are reading.
          </p>
        </div>
        <ol className="grid gap-8 md:grid-cols-3 lg:col-span-12">
          {FORMATS.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-3">
              <span
                aria-hidden="true"
                className="flex size-11 items-center justify-center rounded-full bg-primary font-serif text-lg font-bold text-paper"
              >
                {index + 1}
              </span>
              <h3 className="text-lg font-semibold text-ink">
                <span className="sr-only">Format {index + 1}: </span>
                {step.title}
              </h3>
              <p className="text-base leading-7 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Profiles */}
      <section aria-labelledby="team-heading" className="flex flex-col gap-10 py-16 lg:py-24">
        <div className="flex flex-col gap-3 border-t-2 border-primary pt-4">
          <h2 id="team-heading" className="font-serif text-3xl font-bold text-ink">
            Explore public-figure profiles
          </h2>
          <p className="max-w-3xl text-base leading-7 text-muted">{PROFILE_NOTICE}</p>
        </div>
        <ul className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {PUBLIC_PROFILES.map((profile) => (
            <li key={profile.id} className="flex">
              <ProfileCard profile={profile} variant="compact" className="w-full" />
            </li>
          ))}
        </ul>
      </section>

      {/* Call to action */}
      <section
        aria-labelledby="cta-heading"
        className="flex flex-col items-start gap-6 rounded-xl border border-primary/20 bg-primary/5 p-10 sm:flex-row sm:items-center sm:justify-between sm:p-14"
      >
        <div className="flex flex-col gap-3">
          <h2 id="cta-heading" className="font-serif text-3xl font-bold text-ink">
            Corrections and disagreement
          </h2>
          <p className="max-w-xl text-base leading-7 text-muted">
            We welcome supported corrections and thoughtful disagreement. Our editorial standards
            explain the principles intended to guide publication.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/policies/editorial" className={buttonPrimary}>
            Editorial standards
          </Link>
          <Link href="/contact" className={buttonSecondary}>
            Contact
          </Link>
        </div>
      </section>
    </div>
  );
}
