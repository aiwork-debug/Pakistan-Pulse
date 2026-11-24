"use client";

import { useState } from "react";
import { FeaturedLead } from "@/components/feed/featured-lead";
import { JournalistTiles } from "@/components/feed/journalist-tiles";
import { PhotoWash } from "@/components/feed/photo-wash";
import type { PublicProfile } from "@/lib/content/profiles";

type FeaturedJournalistsProps = {
  /**
   * Every research profile, in order. These are subjects of independent research, not
   * WaningDay authors or staff.
   */
  journalists: PublicProfile[];
};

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

/**
 * Homepage hero panel beside Top stories, laid out like a film-collection header. It has two
 * independently controlled parts:
 *
 * 1. FeaturedLead (top): the featured profile. Its arrows step one profile at a time and wrap.
 * 2. JournalistTiles (bottom): four tiles with their own arrows that page four at a time.
 *
 * On load the tiles start at the second profile, so the panel looks the same as before.
 */
export function FeaturedJournalists({ journalists }: FeaturedJournalistsProps) {
  const [leadIndex, setLeadIndex] = useState(0);
  const count = journalists.length;
  if (count === 0) return null;

  const lead = journalists[leadIndex];
  const step = (by: number) => setLeadIndex((value) => (value + by + count) % count);
  // Tiles run from the second profile round to the first, independent of the featured one.
  const tileOrder = [...journalists.slice(1), journalists[0]];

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

      <FeaturedLead
        lead={lead}
        position={leadIndex + 1}
        total={count}
        onPrevious={() => step(-1)}
        onNext={() => step(1)}
      />

      {count > 1 ? <JournalistTiles journalists={tileOrder} /> : null}
    </section>
  );
}
