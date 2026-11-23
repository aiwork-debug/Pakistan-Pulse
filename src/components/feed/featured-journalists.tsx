"use client";

import { clsx } from "clsx";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PersonAvatar } from "@/components/ui/person-avatar";
import { avatarPhotoFor } from "@/lib/avatars";
import { PROFILE_NOTICE, type PublicProfile } from "@/lib/content/profiles";
import { gradientClass } from "@/lib/gradients";
import { focusRing } from "@/lib/ui";

type FeaturedJournalistsProps = {
  /**
   * Every research profile, in rotation order. The first is featured at the start and the
   * next four sit as tiles; the arrows move everyone along by one. These are subjects of
   * independent research, not WaningDay authors or staff.
   */
  journalists: PublicProfile[];
};

/** How many tiles sit along the bottom of the banner. */
const TILE_COUNT = 4;

const arrowButton = clsx(
  "flex size-10 items-center justify-center rounded-full border border-paper/30 bg-ink/40 text-paper backdrop-blur hover:border-paper hover:bg-paper hover:text-ink motion-safe:transition-colors",
  focusRing,
);

function roleLabel(journalist: PublicProfile): string {
  return journalist.role;
}

function profileHref(journalist: PublicProfile): string {
  return `/admins#${journalist.slug}`;
}

function initialsOf(name: string): string {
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
 * Blurred copy of a profile photo used as a background wash. Photos are only about 200px, so
 * they are never shown large and sharp; heavy blur hides that and still carries the colours.
 */
function PhotoWash({ journalist, className }: { journalist: PublicProfile; className?: string }) {
  const photo = avatarPhotoFor(journalist.slug);
  return (
    <div aria-hidden="true" className={clsx("absolute overflow-hidden", className)}>
      <div className={clsx("absolute inset-0 bg-linear-to-br", gradientClass(journalist.avatarGradient))} />
      {photo ? (
        <Image src={photo} alt="" fill sizes="200px" className="scale-125 object-cover opacity-70 blur-2xl" />
      ) : null}
    </div>
  );
}

/** The torn paper edge between the text half and the portrait half of the feature. */
function TornEdge() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 400"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-y-0 left-[54%] hidden h-full w-9 text-paper/90 drop-shadow-lg sm:block"
    >
      <path
        fill="currentColor"
        d="M19 0 27 0 23 28 31 52 21 88 28 118 18 158 26 188 20 228 29 258 19 298 27 338 21 368 25 400 15 400 19 368 13 338 21 298 11 258 18 228 10 188 17 158 9 118 16 88 7 52 15 28Z"
      />
    </svg>
  );
}

/** Where a tile's hover popup sits so the edge tiles never spill outside the panel. */
function popupAlign(index: number, count: number): string {
  if (index === 0) return "left-0 origin-bottom-left";
  if (index === count - 1) return "right-0 origin-bottom-right";
  return "left-1/2 -translate-x-1/2 origin-bottom";
}

const popupShown =
  "pointer-fine:group-hover:pointer-events-auto pointer-fine:group-hover:opacity-100 motion-safe:pointer-fine:group-hover:scale-100 pointer-fine:group-hover:delay-300";

/**
 * Homepage hero panel beside Top stories, laid out like a film-collection header: the lead
 * research profile fills a dark feature (text on the left, portrait on the right of a torn edge)
 * and the next four sit as tiles along the bottom. Hovering a tile opens a larger profile
 * popup, the same way the video cards behave.
 *
 * The arrows rotate the line-up: "Next" brings the first tile up into the feature and sends
 * the featured journalist to the back of the queue; "Previous" does the reverse. It wraps,
 * so every journalist comes round in turn.
 */
export function FeaturedJournalists({ journalists }: FeaturedJournalistsProps) {
  const [start, setStart] = useState(0);
  const count = journalists.length;
  if (count === 0) return null;

  const at = (offset: number) => journalists[(start + offset) % count];
  const lead = at(0);
  const others = Array.from({ length: Math.min(TILE_COUNT, count - 1) }, (_, index) => at(index + 1));
  const go = (step: number) => setStart((value) => (value + step + count) % count);

  return (
    <section
      aria-labelledby="featured-journalists-heading"
      className="relative isolate flex h-full min-h-[30rem] flex-col rounded-xl bg-ink p-5 text-paper shadow-lg sm:p-7 lg:h-[clamp(30rem,calc(100svh-72px-3.5rem),36rem)] lg:min-h-0"
    >
      <h2 id="featured-journalists-heading" className="sr-only">
        Public-figure research profiles
      </h2>

      {/* Backdrop, clipped to the panel. The tiles' popups are allowed to overflow it. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden rounded-xl">
        <div className="absolute inset-0 bg-linear-to-br from-ink via-ink to-primary/70" />
        <PhotoWash journalist={lead} className="inset-y-0 right-0 hidden w-[46%] sm:block" />
        <div className="absolute inset-y-0 right-0 hidden w-[46%] bg-ink/35 sm:block" />
        <TornEdge />
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-ink via-ink/70 to-transparent" />
      </div>

      {/* Rotation arrows */}
      {count > 1 ? (
        <div className="absolute top-4 right-4 z-10 flex items-center gap-2 sm:top-5 sm:right-5">
          <span className="mr-1 text-xs font-semibold text-paper/80 tabular-nums">
            {start + 1} / {count}
          </span>
          <button type="button" aria-label="Previous profile" onClick={() => go(-1)} className={arrowButton}>
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <button type="button" aria-label="Next profile" onClick={() => go(1)} className={arrowButton}>
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      ) : null}
      <p aria-live="polite" className="sr-only">
        Featured: {lead.name}
      </p>

      {/* Lead feature. Keyed by journalist so it fades in again on each change. */}
      <div
        key={lead.id}
        className="grid flex-1 items-center gap-6 pt-10 sm:grid-cols-[54%_1fr] sm:pt-0 motion-safe:animate-fade-up"
      >
        <div className="flex flex-col gap-3 sm:pr-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-paper/80 uppercase">Research profile · {lead.id}</p>
          <h3 className="font-serif text-4xl leading-[0.95] font-black tracking-tight text-balance uppercase lg:text-5xl">
            {lead.name}
          </h3>
          <p className="text-sm font-semibold tracking-wide text-paper/90">{roleLabel(lead)}</p>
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
              initials={initialsOf(lead.name)}
              sizes="176px"
              className="size-36 shadow-2xl ring-4 ring-paper/90 lg:size-44"
            />
          </div>
        </div>
      </div>

      {/* Tiles 2-5 along the bottom */}
      {others.length > 0 ? (
        <ul key={start} className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {others.map((journalist, index) => {
            const href = profileHref(journalist);
            return (
              <li
                key={journalist.id}
                className="group relative pointer-fine:hover:z-30 motion-safe:animate-fade-up"
                style={{ animationDelay: `${120 + index * 80}ms` }}
              >
                <Link
                  href={href}
                  className={clsx(
                    "relative isolate flex aspect-[16/10] flex-col justify-end overflow-hidden rounded-md p-3 ring-1 ring-paper/15 hover:ring-paper/50 motion-safe:transition",
                    focusRing,
                  )}
                >
                  <PhotoWash journalist={journalist} className="inset-0 -z-10" />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-linear-to-t from-ink/95 via-ink/40 to-ink/10"
                  />
                  <span aria-hidden="true" className="absolute top-2.5 left-2.5">
                    <PersonAvatar
                      name={journalist.name}
                      gradient={journalist.avatarGradient}
                      photoUrl={avatarPhotoFor(journalist.slug)}
                      initials={initialsOf(journalist.name)}
                      sizes="44px"
                      className="size-10 ring-2 ring-paper/80 lg:size-11"
                    />
                  </span>
                  <span className="line-clamp-2 text-sm leading-tight font-extrabold tracking-tight uppercase">
                    {journalist.name}
                  </span>
                  <span className="mt-0.5 truncate text-[10px] font-semibold tracking-wider text-paper/75 uppercase">
                    {roleLabel(journalist)}
                  </span>
                </Link>

                {/* Hover popup (mouse only). Repeats the tile's link, so it is hidden from
                    assistive tech and out of the tab order. */}
                <div
                  aria-hidden="true"
                  className={clsx(
                    "pointer-events-none absolute -bottom-3 z-30 hidden w-[160%] min-w-64 overflow-hidden rounded-md bg-paper text-ink opacity-0 shadow-2xl ring-1 ring-border pointer-fine:block motion-safe:scale-95 motion-safe:transition motion-safe:duration-200 motion-safe:ease-out",
                    popupAlign(index, others.length),
                    popupShown,
                  )}
                >
                  <div className="relative h-20">
                    <PhotoWash journalist={journalist} className="inset-0" />
                  </div>
                  <div className="flex flex-col gap-2 px-5 pb-5">
                    <PersonAvatar
                      name={journalist.name}
                      gradient={journalist.avatarGradient}
                      photoUrl={avatarPhotoFor(journalist.slug)}
                      initials={initialsOf(journalist.name)}
                      sizes="64px"
                      className="-mt-8 size-16 shadow-lg ring-4 ring-paper"
                    />
                    <p className="font-serif text-lg leading-snug font-bold">{journalist.name}</p>
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-primary uppercase">
                      {roleLabel(journalist)}
                    </p>
                    <p className="line-clamp-4 text-sm leading-6 text-ink/80">{journalist.summary}</p>
                    <Link
                      href={href}
                      tabIndex={-1}
                      className="mt-1 inline-flex h-9 w-fit items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-bold tracking-wide text-paper uppercase hover:bg-primary-hover motion-safe:transition-colors"
                    >
                      View profile
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      ) : null}
    </section>
  );
}
