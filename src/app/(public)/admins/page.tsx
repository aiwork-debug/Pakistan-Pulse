import type { Metadata } from "next";
import Link from "next/link";
import { ProfileCard } from "@/components/feed/profile-card";
import { PROFILE_NOTICE, PROFILES_CHECKED, PUBLIC_PROFILES } from "@/lib/content/profiles";
import { formatLongDate } from "@/lib/format";
import { buttonPrimary, kicker } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Profiles",
  description:
    "Research profiles of journalists, commentators and public figures. Inclusion is not a statement of employment, membership or endorsement.",
};

/*
 * Public-figure research profiles (handover sections 10 and 11). These people are subjects of
 * independent research, not WaningDay admins, authors or staff, and have no accounts here.
 */

const PRINCIPLES = [
  {
    title: "Research subjects, not contributors",
    text: "Research subjects, external creators and authorised contributors are separate categories. We do not assign an article to someone who did not write or authorise it, or imply membership without confirmation.",
  },
  {
    title: "Sourced and dated",
    text: "Each profile lists the sources it relies on and the date they were checked. Employment, legal proceedings and other changing details need dates and review.",
  },
  {
    title: "Role, not label",
    text: "Not every profile subject is a journalist. Political affiliations remain visible so readers can take them into account when assessing commentary.",
  },
];

export default function ProfilesPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
      <header className="flex flex-col gap-6 border-b border-border py-12 sm:py-16">
        <p className={kicker}>People and the public record</p>
        <h1 className="font-serif text-5xl leading-tight font-bold text-ink lg:text-6xl">Profiles</h1>
        <p className="max-w-2xl text-lg leading-8 text-muted">
          Explore research profiles of journalists, commentators and public figures. Inclusion is
          not a statement of employment, membership or endorsement.
        </p>
        <dl className="flex flex-wrap gap-x-10 gap-y-4">
          <div className="flex flex-col gap-1">
            <dt className="text-sm text-muted">Profiles</dt>
            <dd className="font-serif text-3xl font-bold text-ink">{PUBLIC_PROFILES.length}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-sm text-muted">Sources checked</dt>
            <dd className="font-serif text-3xl font-bold text-ink">
              <time dateTime={PROFILES_CHECKED}>{formatLongDate(PROFILES_CHECKED)}</time>
            </dd>
          </div>
        </dl>
      </header>

      <section aria-labelledby="admins-heading" className="flex flex-col gap-10 py-16 lg:py-24">
        <div className="flex flex-col gap-3 border-t-2 border-primary pt-4">
          <h2 id="admins-heading" className="font-serif text-3xl font-bold text-ink">
            Research profiles
          </h2>
          <p className="max-w-3xl text-base leading-7 text-muted">{PROFILE_NOTICE}</p>
        </div>
        <ul className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {PUBLIC_PROFILES.map((profile) => (
            <li key={profile.id} className="flex">
              <ProfileCard profile={profile} className="w-full" />
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="role-heading"
        className="grid gap-10 rounded-xl border border-border bg-surface p-8 sm:p-12 lg:grid-cols-12"
      >
        <div className="lg:col-span-5">
          <h2 id="role-heading" className="font-serif text-3xl font-bold text-ink">
            How profiles work
          </h2>
        </div>
        <ul className="grid gap-8 md:grid-cols-3 lg:col-span-12">
          {PRINCIPLES.map((item) => (
            <li key={item.title} className="flex flex-col gap-3 border-t-2 border-primary pt-6">
              <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
              <p className="text-base leading-7 text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="admins-cta-heading"
        className="mt-16 flex flex-col items-start gap-6 rounded-xl border border-primary/20 bg-primary/5 p-10 sm:flex-row sm:items-center sm:justify-between sm:p-14 lg:mt-24"
      >
        <div className="flex flex-col gap-3">
          <h2 id="admins-cta-heading" className="font-serif text-3xl font-bold text-ink">
            Spotted an error in a profile?
          </h2>
          <p className="max-w-xl text-base leading-7 text-muted">
            We welcome supported corrections. Include the profile, the statement you dispute and the
            evidence supporting your correction.
          </p>
        </div>
        <Link href="/policies/corrections" className={buttonPrimary}>
          How corrections work
        </Link>
      </section>
    </div>
  );
}
