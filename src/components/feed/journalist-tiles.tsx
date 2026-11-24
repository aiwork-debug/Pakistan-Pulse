"use client";

import { clsx } from "clsx";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PhotoWash } from "@/components/feed/photo-wash";
import { PersonAvatar } from "@/components/ui/person-avatar";
import { avatarPhotoFor } from "@/lib/avatars";
import type { PublicProfile } from "@/lib/content/profiles";
import { profileHref, profileInitials } from "@/lib/profile-display";
import { focusRing } from "@/lib/ui";

type JournalistTilesProps = {
  /** Profiles in the order they page through, four at a time. */
  journalists: PublicProfile[];
};

/** How many tiles sit along the bottom of the banner at once. */
const PAGE_SIZE = 4;

/** Dims and disables itself when there is nothing more in that direction. */
const pageButton = clsx(
  "flex size-9 shrink-0 items-center justify-center rounded-full border border-paper/30 bg-ink/40 text-paper backdrop-blur enabled:hover:border-paper enabled:hover:bg-paper enabled:hover:text-ink disabled:cursor-not-allowed disabled:opacity-30 motion-safe:transition",
  focusRing,
);

/** Where a tile's hover popup sits so the edge tiles never spill outside the panel. */
function popupAlign(index: number, count: number): string {
  if (index === 0) return "left-0 origin-bottom-left";
  if (index === count - 1) return "right-0 origin-bottom-right";
  return "left-1/2 -translate-x-1/2 origin-bottom";
}

const popupShown =
  "pointer-fine:group-hover:pointer-events-auto pointer-fine:group-hover:opacity-100 motion-safe:pointer-fine:group-hover:scale-100 pointer-fine:group-hover:delay-300";

/**
 * Bottom half of the homepage profiles panel. It keeps its own state, separate from the
 * featured profile above: the right arrow shows the next four profiles and the left arrow goes
 * back. On load the left arrow is dimmed because nothing comes before the first page, and the
 * right arrow dims on the last page. Hovering a tile opens a larger profile popup (mouse only).
 */
export function JournalistTiles({ journalists }: JournalistTilesProps) {
  const [page, setPage] = useState(0);
  const pageCount = Math.ceil(journalists.length / PAGE_SIZE);
  if (pageCount === 0) return null;

  const visible = journalists.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);
  const hasPrevious = page > 0;
  const hasNext = page < pageCount - 1;
  const showArrows = pageCount > 1;

  return (
    <div className="mt-5 flex items-center gap-2 sm:gap-3">
      {showArrows ? (
        <button
          type="button"
          aria-label="Previous profiles"
          disabled={!hasPrevious}
          onClick={() => setPage((value) => Math.max(0, value - 1))}
          className={pageButton}
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </button>
      ) : null}

      <ul key={page} className="grid min-w-0 flex-1 grid-cols-2 gap-2 sm:grid-cols-4">
        {visible.map((journalist, index) => {
          const href = profileHref(journalist);
          return (
            <li
              key={journalist.id}
              className="group relative pointer-fine:hover:z-30 motion-safe:animate-fade-up"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <Link
                href={href}
                className={clsx(
                  "relative isolate flex h-full min-h-32 flex-col justify-between gap-2 overflow-hidden rounded-md p-3 ring-1 ring-paper/15 hover:ring-paper/50 motion-safe:transition",
                  focusRing,
                )}
              >
                <PhotoWash journalist={journalist} className="inset-0 -z-10" />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-linear-to-t from-ink/95 via-ink/40 to-ink/10"
                />
                {/* Avatar sits in the normal flow above the name, so long names never run
                    underneath it. */}
                <span aria-hidden="true" className="block">
                  <PersonAvatar
                    name={journalist.name}
                    gradient={journalist.avatarGradient}
                    photoUrl={avatarPhotoFor(journalist.slug)}
                    initials={profileInitials(journalist.name)}
                    sizes="44px"
                    className="size-10 ring-2 ring-paper/80 lg:size-11"
                  />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="line-clamp-2 text-sm leading-tight font-extrabold tracking-tight wrap-break-word uppercase">
                    {journalist.name}
                  </span>
                  <span className="mt-0.5 truncate text-[10px] font-semibold tracking-wider text-paper/75 uppercase">
                    {journalist.role}
                  </span>
                </span>
              </Link>

              {/* Hover popup (mouse only). Repeats the tile link, so it is hidden from
                  assistive tech and out of the tab order. */}
              <div
                aria-hidden="true"
                className={clsx(
                  "pointer-events-none absolute -bottom-3 z-30 hidden w-[160%] min-w-64 overflow-hidden rounded-md bg-paper text-ink opacity-0 shadow-2xl ring-1 ring-border pointer-fine:block motion-safe:scale-95 motion-safe:transition motion-safe:duration-200 motion-safe:ease-out",
                  popupAlign(index, PAGE_SIZE),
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
                    initials={profileInitials(journalist.name)}
                    sizes="64px"
                    className="-mt-8 size-16 shadow-lg ring-4 ring-paper"
                  />
                  <p className="font-serif text-lg leading-snug font-bold">{journalist.name}</p>
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-primary uppercase">
                    {journalist.role}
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

      {showArrows ? (
        <button
          type="button"
          aria-label="Next profiles"
          disabled={!hasNext}
          onClick={() => setPage((value) => Math.min(pageCount - 1, value + 1))}
          className={pageButton}
        >
          <ChevronRight aria-hidden="true" className="size-5" />
        </button>
      ) : null}
      {showArrows ? (
        <p aria-live="polite" className="sr-only">
          Profiles page {page + 1} of {pageCount}
        </p>
      ) : null}
    </div>
  );
}
