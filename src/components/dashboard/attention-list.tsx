import { clsx } from "clsx";
import { AlignLeft, CheckCircle2, Clock, ImageOff, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { formatShortDate } from "@/lib/format";
import {
  STALE_DRAFT_DAYS,
  type AttentionItem,
  type AttentionReason,
} from "@/lib/dashboard-insights";
import { textLink } from "@/lib/ui";

type AttentionListProps = {
  items: AttentionItem[];
  limit?: number;
};

const REASONS: Record<AttentionReason, { label: string; hint: string; icon: LucideIcon }> = {
  STALE_DRAFT: {
    label: "Stale draft",
    hint: `Not edited for ${STALE_DRAFT_DAYS}+ days`,
    icon: Clock,
  },
  NO_COVER: {
    label: "No cover photo",
    hint: "Story cards show a plain gradient",
    icon: ImageOff,
  },
  SHORT_DEK: {
    label: "Short summary",
    hint: "The summary shows on every card",
    icon: AlignLeft,
  },
};

/** Small, fixable issues in the admin's own stories. Each row has an icon and a text label. */
export function AttentionList({ items, limit = 5 }: AttentionListProps) {
  if (items.length === 0) {
    return (
      <p className="flex items-center gap-2 text-sm text-muted">
        <CheckCircle2 aria-hidden="true" className="size-4 text-primary" />
        Nothing needs attention. Your stories look complete.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <ul className="divide-y divide-border">
        {items.slice(0, limit).map(({ post, reason }) => {
          const meta = REASONS[reason];
          const Icon = meta.icon;
          return (
            <li
              key={`${post.id}-${reason}`}
              className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
            >
              <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-surface text-ink">
                <Icon aria-hidden="true" className="size-4" />
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <p className="truncate text-sm font-medium text-ink">{post.title}</p>
                <p className="text-xs text-muted">
                  <span className="font-semibold text-ink">{meta.label}</span> · {meta.hint} ·
                  updated <time dateTime={post.updatedAt}>{formatShortDate(post.updatedAt)}</time>
                </p>
              </div>
              <Link
                href={`/dashboard/posts/${post.id}`}
                className={clsx(textLink, "shrink-0 text-sm")}
              >
                Fix<span className="sr-only"> {post.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      {items.length > limit ? (
        <p className="text-xs text-muted">
          and {items.length - limit} more {items.length - limit === 1 ? "item" : "items"}
        </p>
      ) : null}
    </div>
  );
}
