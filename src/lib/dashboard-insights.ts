import type { PostSummary } from "@/lib/types";

/*
 * Figures for the admin overview, computed from the admin's own posts. Everything here is
 * derived from real post data (status and dates), so no placeholder analytics are shown.
 * All date maths uses UTC so the server render matches what the user sees.
 */

const DAY_MS = 24 * 60 * 60 * 1000;
const WEEK_MS = 7 * DAY_MS;

/** A draft untouched for this many days is flagged as stale. */
export const STALE_DRAFT_DAYS = 14;

/** A summary (dek) shorter than this is flagged, since it shows on every story card. */
export const SHORT_DEK_CHARS = 40;

export type WeekBucket = {
  /** Monday 00:00 UTC that starts the week, as ISO. */
  weekStart: string;
  count: number;
};

export type CategoryShare = {
  name: string;
  slug: string;
  count: number;
};

export type AttentionReason = "STALE_DRAFT" | "NO_COVER" | "SHORT_DEK";

export type AttentionItem = {
  post: PostSummary;
  reason: AttentionReason;
};

export type AdminInsights = {
  publishedThisMonth: number;
  publishedLastMonth: number;
  totalReadMinutes: number;
  averageReadMinutes: number;
  activity: WeekBucket[];
  categories: CategoryShare[];
  drafts: PostSummary[];
  attention: AttentionItem[];
  lastPublished: PostSummary | null;
};

function startOfUtcWeek(time: number): number {
  const date = new Date(time);
  const midnight = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  // getUTCDay: Sunday is 0. Shift so weeks start on Monday.
  const daysSinceMonday = (date.getUTCDay() + 6) % 7;
  return midnight - daysSinceMonday * DAY_MS;
}

function monthKey(time: number): string {
  const date = new Date(time);
  return `${date.getUTCFullYear()}-${date.getUTCMonth()}`;
}

export function buildAdminInsights(posts: PostSummary[], now: Date, weeks = 12): AdminInsights {
  const nowTime = now.getTime();
  const published = posts
    .filter((post) => post.status === "PUBLISHED" && post.publishedAt)
    .sort((a, b) => Date.parse(b.publishedAt ?? "") - Date.parse(a.publishedAt ?? ""));

  const thisMonth = monthKey(nowTime);
  const lastMonthDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1));
  const lastMonth = monthKey(lastMonthDate.getTime());
  let publishedThisMonth = 0;
  let publishedLastMonth = 0;
  for (const post of published) {
    const key = monthKey(Date.parse(post.publishedAt ?? ""));
    if (key === thisMonth) publishedThisMonth += 1;
    else if (key === lastMonth) publishedLastMonth += 1;
  }

  const currentWeek = startOfUtcWeek(nowTime);
  const firstWeek = currentWeek - (weeks - 1) * WEEK_MS;
  const activity: WeekBucket[] = Array.from({ length: weeks }, (_, index) => ({
    weekStart: new Date(firstWeek + index * WEEK_MS).toISOString(),
    count: 0,
  }));
  for (const post of published) {
    const index = Math.floor(
      (startOfUtcWeek(Date.parse(post.publishedAt ?? "")) - firstWeek) / WEEK_MS,
    );
    const bucket = activity[index];
    if (index >= 0 && bucket) bucket.count += 1;
  }

  const categoryMap = new Map<string, CategoryShare>();
  for (const post of published) {
    const slug = post.category?.slug ?? "uncategorised";
    const name = post.category?.name ?? "Uncategorised";
    const entry = categoryMap.get(slug) ?? { name, slug, count: 0 };
    entry.count += 1;
    categoryMap.set(slug, entry);
  }
  const categories = [...categoryMap.values()].sort(
    (a, b) => b.count - a.count || a.name.localeCompare(b.name),
  );

  const drafts = posts
    .filter((post) => post.status === "DRAFT")
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));

  const attention: AttentionItem[] = [];
  for (const post of drafts) {
    if (nowTime - Date.parse(post.updatedAt) >= STALE_DRAFT_DAYS * DAY_MS) {
      attention.push({ post, reason: "STALE_DRAFT" });
    }
  }
  for (const post of published) {
    if (!post.coverImageUrl) attention.push({ post, reason: "NO_COVER" });
    else if (post.dek.trim().length < SHORT_DEK_CHARS)
      attention.push({ post, reason: "SHORT_DEK" });
  }

  const totalReadMinutes = published.reduce((sum, post) => sum + post.readMinutes, 0);

  return {
    publishedThisMonth,
    publishedLastMonth,
    totalReadMinutes,
    averageReadMinutes: published.length > 0 ? Math.round(totalReadMinutes / published.length) : 0,
    activity,
    categories,
    drafts,
    attention,
    lastPublished: published[0] ?? null,
  };
}

export type PostSort = "updated" | "newest" | "oldest" | "title";

export const POST_SORTS: { value: PostSort; label: string }[] = [
  { value: "updated", label: "Recently updated" },
  { value: "newest", label: "Newest published" },
  { value: "oldest", label: "Oldest published" },
  { value: "title", label: "Title A to Z" },
];

export function parsePostSort(value: string | string[] | undefined): PostSort {
  const raw = Array.isArray(value) ? value[0] : value;
  return POST_SORTS.some((sort) => sort.value === raw) ? (raw as PostSort) : "updated";
}

/** Case-insensitive title, summary, and category search, then the chosen sort. */
export function filterAndSortPosts(
  posts: PostSummary[],
  query: string,
  sort: PostSort,
): PostSummary[] {
  const needle = query.trim().toLowerCase();
  const matched = needle
    ? posts.filter(
        (post) =>
          post.title.toLowerCase().includes(needle) ||
          post.dek.toLowerCase().includes(needle) ||
          (post.category?.name.toLowerCase().includes(needle) ?? false),
      )
    : [...posts];

  const publishedTime = (post: PostSummary) =>
    post.publishedAt ? Date.parse(post.publishedAt) : null;
  switch (sort) {
    case "title":
      return matched.sort((a, b) => a.title.localeCompare(b.title));
    case "newest":
    case "oldest": {
      const direction = sort === "newest" ? -1 : 1;
      // Unpublished posts have no date and always go last.
      return matched.sort((a, b) => {
        const timeA = publishedTime(a);
        const timeB = publishedTime(b);
        if (timeA === null && timeB === null)
          return Date.parse(b.updatedAt) - Date.parse(a.updatedAt);
        if (timeA === null) return 1;
        if (timeB === null) return -1;
        return (timeA - timeB) * direction;
      });
    }
    default:
      return matched.sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
  }
}
