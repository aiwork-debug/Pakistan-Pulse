import { clsx } from "clsx";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { PersonAvatar } from "@/components/ui/person-avatar";
import { avatarPhotoFor } from "@/lib/avatars";
import { PROFILE_NOTICE, type PublicProfile } from "@/lib/content/profiles";
import { profileHref, profileInitials } from "@/lib/profile-display";
import { focusRing } from "@/lib/ui";

type FeaturedLeadProps = {
  lead: PublicProfile;
  /** 1-based position of the lead in the rotation, for the "n / total" counter. */
  position: number;
  total: number;
  onPrevious: () => void;
  onNext: () => void;
};

const arrowButton = clsx(
  "flex size-10 items-center justify-center rounded-full border border-paper/30 bg-ink/40 text-paper backdrop-blur hover:border-paper hover:bg-paper hover:text-ink motion-safe:transition-colors",
  focusRing,
);

/**
 * Top half of the homepage profiles panel: the featured research profile with its own
 * previous/next arrows, which step through every profile one at a time and wrap around.
 * It is controlled by FeaturedJournalists and is independent of the tile row below.
 */
export function FeaturedLead({ lead, position, total, onPrevious, onNext }: FeaturedLeadProps) {
  return (
    <>
      {total > 1 ? (
        <div className="absolute top-4 right-4 z-10 flex items-center gap-2 sm:top-5 sm:right-5">
          <span className="mr-1 text-xs font-semibold text-paper/80 tabular-nums">
            {position} / {total}
          </span>
          <button type="button" aria-label="Previous profile" onClick={onPrevious} className={arrowButton}>
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <button type="button" aria-label="Next profile" onClick={onNext} className={arrowButton}>
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      ) : null}
      <p aria-live="polite" className="sr-only">
        Featured: {lead.name}
      </p>

      {/* Keyed by profile so it fades in again on each change. */}
      <div
        key={lead.id}
        className="grid flex-1 items-center gap-6 pt-10 sm:grid-cols-[54%_1fr] sm:pt-0 motion-safe:animate-fade-up"
      >
        <div className="flex flex-col gap-3 sm:pr-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-paper/80 uppercase">Research profile · {lead.id}</p>
          <h3 className="font-serif text-4xl leading-[0.95] font-black tracking-tight text-balance uppercase lg:text-5xl">
            {lead.name}
          </h3>
          <p className="text-sm font-semibold tracking-wide text-paper/90">{lead.role}</p>
          <p className="line-clamp-3 text-sm leading-6 text-paper/80">{lead.summary}</p>
          <p className="text-xs leading-5 text-paper/70">{PROFILE_NOTICE}</p>
          <div className="mt-1 flex flex-wrap items-center gap-4">
            <Link
              href={profileHref(lead)}
              className={clsx(
                "inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-xs font-bold tracking-wide text-paper uppercase hover:bg-primary-hover motion-safe:transition-colors",
                focusRing,
              )}
            >
              View profile
              <ArrowRight aria-hidden="true" className="size-4" />
              <span className="sr-only">: {lead.name}</span>
            </Link>
            <Link
              href="/admins"
              className={clsx(
                "inline-flex items-center gap-1 rounded-sm text-sm font-semibold text-paper/85 hover:text-paper hover:underline hover:underline-offset-4",
                focusRing,
              )}
            >
              All profiles
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>

        <div className="hidden items-center justify-center sm:flex">
          <div className="relative flex items-center justify-center">
            <span aria-hidden="true" className="absolute size-56 rounded-full border border-paper/15 lg:size-64" />
            <PersonAvatar
              name={lead.name}
              gradient={lead.avatarGradient}
              photoUrl={avatarPhotoFor(lead.slug)}
              initials={profileInitials(lead.name)}
              sizes="176px"
              className="size-36 shadow-2xl ring-4 ring-paper/90 lg:size-44"
            />
          </div>
        </div>
      </div>
    </>
  );
}
