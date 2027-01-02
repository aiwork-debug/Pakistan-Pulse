import { clsx } from "clsx";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { PersonAvatar } from "@/components/ui/person-avatar";
import { avatarCreditFor, avatarPhotoFor } from "@/lib/avatars";
import { PROFILE_NOTICE, type PublicProfile } from "@/lib/content/profiles";
import { sourcesFor } from "@/lib/content/sources";
import { textLink } from "@/lib/ui";

type ProfileCardProps = {
  profile: PublicProfile;
  headingLevel?: "h2" | "h3";
  /** Compact cards clamp the summary and link to the Profiles page instead of listing sources. */
  variant?: "full" | "compact";
  className?: string;
};

function initialsOf(name: string) {
  return name
    .replace(/^Dr\s+/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/**
 * A public-figure research profile. Same look as the compact author card, but it never links
 * to an author page: profile subjects are not WaningDay authors or staff. Shows the profile
 * photo when one is listed in src/lib/avatars.ts, otherwise initials.
 */
export function ProfileCard({ profile, headingLevel = "h3", variant = "full", className }: ProfileCardProps) {
  const Heading = headingLevel;
  const sources = sourcesFor(profile.sources);
  const photoCredit = avatarCreditFor(profile.slug);

  return (
    <article
      id={profile.slug}
      className={clsx("flex scroll-mt-28 flex-col gap-5 rounded-xl border border-border bg-paper p-6", className)}
    >
      <div className="flex items-center gap-5">
        <PersonAvatar
          name={profile.name}
          gradient={profile.avatarGradient}
          photoUrl={avatarPhotoFor(profile.slug)}
          initials={initialsOf(profile.name)}
          className={clsx(
            variant === "full" ? "size-24 text-3xl ring-4 ring-surface sm:size-28" : "size-16 text-xl",
          )}
          sizes={variant === "full" ? "112px" : "64px"}
        />
        <div className="flex flex-col gap-1">
          <Heading className="font-serif text-xl font-semibold text-ink">{profile.name}</Heading>
          <p className="text-sm font-semibold text-primary">{profile.role}</p>
          <p className="text-xs text-muted">{profile.id}</p>
        </div>
      </div>
      <p className={clsx("text-base leading-7 text-muted", variant === "compact" && "line-clamp-4")}>
        {profile.summary}
      </p>
      {variant === "full" ? (
        <>
          <ul className="flex flex-col gap-1.5 text-sm">
            {sources.map((source) => (
              <li key={source.id}>
                <span className="font-semibold text-ink">{source.id}</span>{" "}
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={clsx(textLink, "inline-flex items-center gap-1 font-medium")}
                >
                  {source.title}
                  <ExternalLink aria-hidden="true" className="size-3" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="border-t border-border pt-3 text-xs leading-5 text-muted">
            {PROFILE_NOTICE}
            {photoCredit ? ` ${photoCredit}.` : null}
          </p>
        </>
      ) : (
        <Link href={`/admins#${profile.slug}`} className={clsx(textLink, "w-fit text-sm")}>
          View profile and sources<span className="sr-only">: {profile.name}</span>
        </Link>
      )}
    </article>
  );
}
