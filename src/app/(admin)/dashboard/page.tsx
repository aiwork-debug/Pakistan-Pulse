import type { Metadata } from "next";
import { clsx } from "clsx";
import { ExternalLink, ImagePlus, Plus } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { ActivityChart } from "@/components/dashboard/activity-chart";
import { AttentionList } from "@/components/dashboard/attention-list";
import { CategoryBreakdown } from "@/components/dashboard/category-breakdown";
import { DraftsList } from "@/components/dashboard/drafts-list";
import { PostsTable } from "@/components/dashboard/posts-table";
import { StatCard } from "@/components/dashboard/stat-card";
import { getAdminCounts, getAdminPosts } from "@/lib/dashboard-data";
import { buildAdminInsights } from "@/lib/dashboard-insights";
import { formatLongDate, formatShortDate } from "@/lib/format";
import { requirePageRole } from "@/lib/session";
import { buttonPrimary, buttonSecondary, textLink } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

function Panel({
  id,
  title,
  action,
  children,
}: {
  id: string;
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="flex flex-col gap-4 rounded-xl border border-border bg-paper p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id={id} className="text-base font-semibold text-ink">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function monthTrend(thisMonth: number, lastMonth: number): string {
  if (thisMonth === 0 && lastMonth === 0) return "None last month either";
  if (lastMonth === 0) return "None last month";
  const diff = thisMonth - lastMonth;
  if (diff === 0) return `Same as last month (${lastMonth})`;
  return `${diff > 0 ? "+" : ""}${diff} vs last month (${lastMonth})`;
}

function greetingFor(hour: number): string {
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default async function AdminDashboardPage() {
  const session = await requirePageRole("ADMIN");

  const [counts, posts] = await Promise.all([getAdminCounts(session), getAdminPosts(session)]);
  const now = new Date();
  const insights = buildAdminInsights(posts, now);
  const firstName = session.name.split(" ")[0] ?? session.name;

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted">
            <time dateTime={now.toISOString()}>{formatLongDate(now.toISOString())}</time>
          </p>
          <h1 className="font-sans text-2xl font-semibold text-ink">
            {greetingFor(now.getUTCHours())}, {firstName}
          </h1>
          <p className="text-sm text-muted">
            Your drafts, published items and production queue. A named human editor is responsible for each publication.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/dashboard/media" className={clsx(buttonSecondary, "w-fit")}>
            <ImagePlus aria-hidden="true" className="size-4" />
            Media library
          </Link>
          <Link href="/dashboard/posts/new" className={clsx(buttonPrimary, "w-fit")}>
            <Plus aria-hidden="true" className="size-4" />
            New story
          </Link>
        </div>
      </header>

      <section aria-label="Summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Published"
          value={counts.published}
          hint={`${insights.publishedThisMonth} this month · ${monthTrend(insights.publishedThisMonth, insights.publishedLastMonth)}`}
        />
        <StatCard
          label="Drafts"
          value={counts.drafts}
          hint={
            insights.drafts[0]
              ? `Last edited ${formatShortDate(insights.drafts[0].updatedAt)}`
              : "No drafts in progress"
          }
        />
        <StatCard
          label="Reading time"
          value={`${insights.totalReadMinutes} min`}
          hint={
            insights.averageReadMinutes > 0
              ? `Across published stories · ${insights.averageReadMinutes} min average`
              : "Across published stories"
          }
        />
        <StatCard
          label="Media files"
          value={counts.media}
          hint={`${counts.archived} archived stories`}
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Panel
            id="activity-heading"
            title="Publishing activity"
            action={
              insights.lastPublished ? (
                <p className="text-xs text-muted">
                  Last story{" "}
                  <time dateTime={insights.lastPublished.publishedAt ?? undefined}>
                    {formatShortDate(
                      insights.lastPublished.publishedAt ?? insights.lastPublished.updatedAt,
                    )}
                  </time>
                </p>
              ) : null
            }
          >
            <ActivityChart weeks={insights.activity} />
          </Panel>
        </div>
        <div className="lg:col-span-4">
          <Panel id="sections-heading" title="Your sections">
            <CategoryBreakdown categories={insights.categories} />
          </Panel>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel
          id="drafts-heading"
          title="Continue writing"
          action={
            insights.drafts.length > 0 ? (
              <Link href="/dashboard/posts?status=draft" className={clsx(textLink, "text-sm")}>
                All drafts
              </Link>
            ) : null
          }
        >
          <DraftsList drafts={insights.drafts} />
        </Panel>
        <Panel id="attention-heading" title={`Needs attention (${insights.attention.length})`}>
          <AttentionList items={insights.attention} />
        </Panel>
      </div>

      <section aria-labelledby="recent-heading" className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 id="recent-heading" className="text-lg font-semibold text-ink">
            Recently updated
          </h2>
          <div className="flex items-center gap-4">
            <Link
              href={`/authors/${session.username}`}
              className={clsx(textLink, "inline-flex items-center gap-1 text-sm")}
            >
              My public page
              <ExternalLink aria-hidden="true" className="size-3.5" />
            </Link>
            <Link href="/dashboard/posts" className={clsx(textLink, "text-sm")}>
              All my posts
            </Link>
          </div>
        </div>
        {posts.length > 0 ? (
          <PostsTable posts={posts.slice(0, 5)} caption="Your five most recently updated posts" />
        ) : (
          <div className="rounded-xl border border-dashed border-border bg-paper p-8 text-center">
            <p className="font-serif text-xl font-semibold text-ink">No stories yet</p>
            <p className="mt-2 text-sm text-muted">
              Start your first story. You can publish it yourself when it is ready.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
