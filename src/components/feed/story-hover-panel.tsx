import { clsx } from "clsx";
import { ArrowRight, Calendar, Clock, Tag } from "lucide-react";
import Link from "next/link";
import { CoverImage } from "@/components/ui/cover-image";
import { formatShortDate } from "@/lib/format";
import type { PostSummary } from "@/lib/types";
import { kicker } from "@/lib/ui";

type StoryHoverPanelProps = {
  post: PostSummary;
  /**
   * "over": centred on top of a card and slightly wider, like the video cards.
   * "side": opens to the right of a list row (large screens only).
   */
  placement?: "over" | "side";
};

/*
 * Pointer-only hover popup for a story, matching the video card panel. The parent must be a
 * `group relative` element. The panel repeats links that already exist in the card, so it is
 * hidden from assistive tech and kept out of the tab order; keyboard users use the card itself.
 * Touch devices never see it.
 */
const shown =
  "pointer-fine:group-hover:pointer-events-auto pointer-fine:group-hover:opacity-100 motion-safe:pointer-fine:group-hover:scale-100 pointer-fine:group-hover:delay-300";

export function StoryHoverPanel({ post, placement = "over" }: StoryHoverPanelProps) {
  const href = `/post/${post.slug}`;

  return (
    <div
      aria-hidden="true"
      className={clsx(
        "pointer-events-none absolute z-30 hidden overflow-hidden rounded-md bg-paper opacity-0 shadow-2xl ring-1 ring-border motion-safe:scale-95 motion-safe:transition motion-safe:duration-200 motion-safe:ease-out",
        placement === "over" && "-top-4 left-1/2 w-[114%] -translate-x-1/2 pointer-fine:block",
        placement === "side" && "top-0 left-full ml-3 w-80 motion-safe:origin-left lg:pointer-fine:block",
        shown,
      )}
    >
      <Link href={href} tabIndex={-1} className="relative block">
        <CoverImage
          src={post.coverImageUrl}
          alt=""
          gradient={post.coverGradient}
          sizes="(min-width: 1024px) 460px, 60vw"
          className="aspect-video"
        />
        {post.category ? (
          <span className="absolute top-3 left-3 rounded-sm bg-ink/70 px-2 py-1 text-[10px] font-bold tracking-[0.14em] text-paper uppercase backdrop-blur">
            {post.category.name}
          </span>
        ) : null}
      </Link>

      <div className="flex flex-col gap-3 p-5">
        <p className="font-serif text-lg leading-snug font-bold text-ink">{post.title}</p>
        {post.dek ? <p className="line-clamp-3 text-sm leading-6 text-ink/80">{post.dek}</p> : null}

        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted">
          <li className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5" />
            {post.readMinutes} min read
          </li>
          {post.category ? (
            <li className="inline-flex items-center gap-1.5">
              <Tag className="size-3.5" />
              {post.category.name}
            </li>
          ) : null}
          {post.publishedAt ? (
            <li className="inline-flex items-center gap-1.5">
              <Calendar className="size-3.5" />
              <time dateTime={post.publishedAt}>{formatShortDate(post.publishedAt)}</time>
            </li>
          ) : null}
        </ul>

        <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
          {post.author ? (
            <p className="min-w-0 truncate text-xs text-muted">
              By <span className="font-semibold text-ink">{post.author.displayName}</span>
            </p>
          ) : (
            <span className={kicker}>WaningDay</span>
          )}
          <Link
            href={href}
            tabIndex={-1}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-bold tracking-wide text-paper uppercase hover:bg-primary-hover motion-safe:transition-colors"
          >
            Read story
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
