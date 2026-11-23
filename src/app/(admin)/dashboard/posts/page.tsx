import type { Metadata } from "next";
import { clsx } from "clsx";
import { FileText, Plus, Search } from "lucide-react";
import Link from "next/link";
import { PostsTable } from "@/components/dashboard/posts-table";
import { CategoryPills } from "@/components/feed/category-pills";
import { EmptyState } from "@/components/feed/empty-state";
import { getAdminPosts } from "@/lib/dashboard-data";
import {
  POST_SORTS,
  filterAndSortPosts,
  parsePostSort,
  type PostSort,
} from "@/lib/dashboard-insights";
import { requirePageRole } from "@/lib/session";
import type { PostStatus } from "@/lib/types";
import { buttonPrimary, buttonSecondary, inputBase, textLink } from "@/lib/ui";

export const metadata: Metadata = {
  title: "My work",
  robots: { index: false, follow: false },
};

type AdminPostsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const FILTERS: { label: string; status: PostStatus | null }[] = [
  { label: "All", status: null },
  { label: "Draft", status: "DRAFT" },
  { label: "Published", status: "PUBLISHED" },
  { label: "Archived", status: "ARCHIVED" },
];

function parseStatus(value: string | string[] | undefined): PostStatus | null {
  const raw = (Array.isArray(value) ? value[0] : value)?.toUpperCase();
  return raw === "DRAFT" || raw === "PUBLISHED" || raw === "ARCHIVED" ? raw : null;
}

function firstValue(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value)?.slice(0, 100) ?? "";
}

/** Builds a /dashboard/posts URL that keeps the other active filters. */
function postsHref(status: PostStatus | null, query: string, sort: PostSort): string {
  const params = new URLSearchParams();
  if (status) params.set("status", status.toLowerCase());
  if (query) params.set("q", query);
  if (sort !== "updated") params.set("sort", sort);
  const search = params.toString();
  return search ? `/dashboard/posts?${search}` : "/dashboard/posts";
}

export default async function AdminPostsPage({ searchParams }: AdminPostsPageProps) {
  const session = await requirePageRole("ADMIN");

  const params = await searchParams;
  const status = parseStatus(params.status);
  const query = firstValue(params.q).trim();
  const sort = parsePostSort(params.sort);

  // One fetch: counts for every status come from the same list the table filters.
  const allPosts = await getAdminPosts(session);
  const searched = filterAndSortPosts(allPosts, query, sort);
  const posts = status ? searched.filter((post) => post.status === status) : searched;
  const countFor = (filter: PostStatus | null) =>
    filter ? searched.filter((post) => post.status === filter).length : searched.length;
  const hasFilters = Boolean(status || query || sort !== "updated");

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="font-sans text-2xl font-semibold text-ink">My work</h1>
          <p className="text-sm text-muted">
            Items in your account, in all statuses, including scripts in the production queue. Only actual
            authors receive bylines; profile subjects are never credited as authors.
          </p>
        </div>
        <Link href="/dashboard/posts/new" className={clsx(buttonPrimary, "w-fit")}>
          <Plus aria-hidden="true" className="size-4" />
          New story
        </Link>
      </header>

      <form
        method="get"
        action="/dashboard/posts"
        role="search"
        aria-label="Search my posts"
        className="flex flex-col gap-3 rounded-xl border border-border bg-paper p-4 sm:flex-row sm:items-end"
      >
        {status ? <input type="hidden" name="status" value={status.toLowerCase()} /> : null}
        <div className="flex flex-1 flex-col gap-1.5">
          <label htmlFor="posts-q" className="text-sm font-medium text-ink">
            Search
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
            />
            <input
              id="posts-q"
              name="q"
              type="search"
              defaultValue={query}
              placeholder="Title, summary, or section"
              maxLength={100}
              className={clsx(inputBase, "h-11 border-border pl-9")}
            />
          </div>
        </div>
        <div className="flex flex-col gap-1.5 sm:w-56">
          <label htmlFor="posts-sort" className="text-sm font-medium text-ink">
            Sort by
          </label>
          <select
            id="posts-sort"
            name="sort"
            defaultValue={sort}
            className={clsx(inputBase, "h-11 border-border")}
          >
            {POST_SORTS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className={clsx(buttonSecondary, "sm:w-auto")}>
          Apply
        </button>
      </form>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <CategoryPills
          label="Filter by status"
          items={FILTERS.map((filter) => ({
            label: filter.label,
            href: postsHref(filter.status, query, sort),
            active: filter.status === status,
            count: countFor(filter.status),
          }))}
        />
        <p className="text-sm text-muted" aria-live="polite">
          Showing {posts.length} {posts.length === 1 ? "story" : "stories"}
          {query ? (
            <>
              {" "}
              for <span className="font-semibold text-ink">&ldquo;{query}&rdquo;</span>
            </>
          ) : null}
          {hasFilters ? (
            <>
              {" · "}
              <Link href="/dashboard/posts" className={clsx(textLink, "text-sm")}>
                Clear filters
              </Link>
            </>
          ) : null}
        </p>
      </div>

      {posts.length > 0 ? (
        <PostsTable posts={posts} caption="Your posts, filtered and sorted" />
      ) : query ? (
        <EmptyState
          icon={Search}
          title="No stories match your search"
          description="Try a different word, or clear the filters."
          action={{ href: "/dashboard/posts", label: "Clear filters" }}
        />
      ) : (
        <EmptyState
          icon={FileText}
          title={status ? `No ${status.toLowerCase()} stories` : "No stories yet"}
          description="Stories you create appear here."
          action={{ href: "/dashboard/posts/new", label: "New story" }}
        />
      )}
    </div>
  );
}
