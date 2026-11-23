import { clsx } from "clsx";
import { PenLine } from "lucide-react";
import Link from "next/link";
import { formatShortDate } from "@/lib/format";
import type { PostSummary } from "@/lib/types";
import { focusRing } from "@/lib/ui";

type DraftsListProps = {
  drafts: PostSummary[];
  limit?: number;
};

/** "Continue writing": the most recently edited drafts, each a single link into the editor. */
export function DraftsList({ drafts, limit = 3 }: DraftsListProps) {
  if (drafts.length === 0) {
    return (
      <p className="text-sm text-muted">No drafts in progress. New stories start as drafts.</p>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {drafts.slice(0, limit).map((draft) => (
        <li key={draft.id}>
          <Link
            href={`/dashboard/posts/${draft.id}`}
            className={clsx(
              "group flex items-center gap-3 rounded-lg border border-border bg-paper p-3 hover:border-primary motion-safe:transition-colors",
              focusRing,
            )}
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
              <PenLine aria-hidden="true" className="size-4" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-sm font-medium text-ink group-hover:text-primary">
                {draft.title || "Untitled draft"}
              </span>
              <span className="text-xs text-muted">
                {draft.category?.name ?? "No section"} · edited{" "}
                <time dateTime={draft.updatedAt}>{formatShortDate(draft.updatedAt)}</time>
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
