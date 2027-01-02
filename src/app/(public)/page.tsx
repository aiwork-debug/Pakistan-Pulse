import type { Metadata } from "next";
import { clsx } from "clsx";
import { Clapperboard, FolderOpen, Newspaper } from "lucide-react";
import Link from "next/link";
import { CategoryGrid } from "@/components/feed/category-grid";
import { DeskSection } from "@/components/feed/desk-section";
import { EmptyState } from "@/components/feed/empty-state";
import { FeaturedJournalists } from "@/components/feed/featured-journalists";
import { SectionHeading } from "@/components/feed/section-heading";
import { StatTiles } from "@/components/feed/stat-tiles";
import { StoryCard } from "@/components/feed/story-card";
import { StoryThumbList } from "@/components/feed/story-thumb-list";
import { VideoCard } from "@/components/feed/video-card";
import { buildCategoryTree } from "@/lib/categories";
import { PUBLIC_PROFILES } from "@/lib/content/profiles";
import { SOURCE_REGISTER } from "@/lib/content/sources";
import { HISTORICAL_RECORDS, formatRecordDate } from "@/lib/content/timeline";
import {
  getCategoriesWithCounts,
  getHomepagePins,
  getLatestPosts,
  getOldestPosts,
  getSiteStats,
  getVideoItems,
  listPublishedPosts,
} from "@/lib/data";
import { resolveHomepage } from "@/lib/homepage";
import type { VideoItem } from "@/lib/types";
import { buttonPrimary, buttonSecondary, kicker, textLink } from "@/lib/ui";

const DESCRIPTION =
  "WaningDay connects history, public affairs and original ideas through research, documentary analysis and records you can explore for yourself.";

export const metadata: Metadata = {
  title: { absolute: "WaningDay | Evidence. Context. Perspective." },
  description: DESCRIPTION,
  openGraph: {
    title: "WaningDay | Evidence. Context. Perspective.",
    description: DESCRIPTION,
    type: "website",
    // This page sets its own openGraph, so name the share image from src/app explicitly.
    images: [
      { url: "/opengraph-image.png", width: 1200, height: 630, alt: "WaningDay. Evidence. Context. Perspective." },
    ],
  },
};

const container = "mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8";
const section = "flex flex-col gap-10 py-16 lg:py-24";

/*
 * Homepage copy from the WaningDay handover (section 04). Launch display rules: feature the
 * constitution, Web history and inflation articles; show Watch only with published media,
 * otherwise link to the honest series description; no invented view counts, testimonials,
 * subscriber totals, interviews, awards or latest-news tickers; never label AI-assisted desk
 * explainers as eyewitness reporting. No newsletter block until subscriptions work.
 */

/** The topic given its own desk on the homepage, below the front page. */
const DESK_SLUG = "politics-governance";

function uniqueByPost(items: VideoItem[], limit: number): VideoItem[] {
  const seen = new Set<string>();
  const result: VideoItem[] = [];
  for (const item of items) {
    if (seen.has(item.post.id)) continue;
    seen.add(item.post.id);
    result.push(item);
    if (result.length === limit) break;
  }
  return result;
}

export default async function HomePage() {
  const [latestPosts, pins, oldestPosts, categoryCounts, stats, videoItems, deskResult] = await Promise.all([
    getLatestPosts(30),
    getHomepagePins(),
    getOldestPosts(8),
    getCategoriesWithCounts(),
    getSiteStats(),
    getVideoItems({ limit: 30 }),
    listPublishedPosts({ categorySlug: DESK_SLUG, pageSize: 10 }),
  ]);
  // Empty topics stay out of prominent navigation until useful content exists.
  const categories = buildCategoryTree(categoryCounts).filter((category) => category.postCount > 0);

  // Slot 1 is the main item and slots 2-5 sit beside it: pinned by a super admin at
  // /control/homepage, otherwise filled with the newest items.
  const { slots, rest } = resolveHomepage(latestPosts, pins);
  const frontStories = slots.map((entry) => entry.post);
  const frontIds = new Set(slots.map((entry) => entry.post.id));

  // Each item appears once: front page, then the topic desk, then the evidence grid.
  const deskSection = categories.find((category) => category.slug === DESK_SLUG);
  const deskPosts = deskResult.items.filter((post) => !frontIds.has(post.id)).slice(0, 5);
  const deskIds = new Set(deskPosts.map((post) => post.id));
  const remaining = rest.filter((post) => !deskIds.has(post.id));
  const latest = remaining.slice(0, 6);
  const shownIds = new Set([...slots.map((entry) => entry.post), ...deskPosts, ...latest].map((post) => post.id));
  const picks =
    stats.publishedStories >= 3 ? oldestPosts.filter((post) => !shownIds.has(post.id)).slice(0, 2) : [];
  const videos = uniqueByPost(videoItems, 3);

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="home-heading" className={clsx(container, "pt-12 pb-6 sm:pt-16")}>
        <div className="flex max-w-3xl flex-col gap-6">
          <p className={kicker}>Evidence. Context. Perspective.</p>
          <h1 id="home-heading" className="font-serif text-5xl leading-tight font-bold text-ink lg:text-6xl">
            Understand the events. Examine the evidence.
          </h1>
          <p className="text-lg leading-8 text-muted">{DESCRIPTION}</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/news" className={buttonPrimary}>
              Explore the records
            </Link>
            <Link href="/about" className={buttonSecondary}>
              About WaningDay
            </Link>
          </div>
        </div>
      </section>

      {/* 1. Front page */}
      <section aria-label="Featured items" className={clsx(container, "pt-6 pb-4")}>
        {frontStories.length > 0 ? (
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
            <div
              className={clsx(
                "lg:col-span-4",
                PUBLIC_PROFILES.length > 0 ? "order-last lg:order-first" : "lg:col-span-12",
              )}
            >
              <StoryThumbList posts={frontStories} />
            </div>
            {PUBLIC_PROFILES.length > 0 ? (
              <div className="lg:col-span-8">
                <FeaturedJournalists journalists={PUBLIC_PROFILES} />
              </div>
            ) : null}
          </div>
        ) : (
          <EmptyState
            icon={Newspaper}
            title="No published items match these filters."
            description="Research in this topic is in preparation."
            action={{ href: "/about", label: "About WaningDay" }}
          />
        )}
      </section>

      <div className={container}>
        {/* 2. Topic desk (hidden when the topic has no further items) */}
        {deskSection && deskPosts.length > 0 ? (
          <div className="py-16 lg:py-24">
            <DeskSection section={deskSection} posts={deskPosts} />
          </div>
        ) : null}

        {/* 3. Start with the evidence */}
        <section aria-labelledby="latest-heading" className={clsx(section, deskPosts.length > 0 && "pt-0 lg:pt-0")}>
          <div className="flex flex-col gap-4">
            <SectionHeading
              id="latest-heading"
              title="Start with the evidence"
              action={{ href: "/news", label: "View all" }}
            />
            <p className="max-w-3xl text-lg leading-8 text-muted">
              Read accessible explainers, compare accounts and follow the sources behind the story.
              Each article identifies its evidence and separates documented events from interpretation.
            </p>
          </div>
          {latest.length > 0 ? (
            <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {latest.map((post) => (
                <StoryCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Newspaper}
              headingLevel="h3"
              title="More explainers are in preparation"
              description="New items appear here once they are approved and published."
              action={{ href: "/news", label: "Analysis & Records" }}
            />
          )}
        </section>

        {/* 4. History in context */}
        <section aria-labelledby="history-heading" className={clsx(section, "pt-0 lg:pt-0")}>
          <div className="flex flex-col gap-4">
            <SectionHeading id="history-heading" title="History in context" />
            <p className="max-w-3xl text-lg leading-8 text-muted">
              Dates tell us when something happened. Documents and competing accounts help us
              understand what it meant. Explore the decisions, institutions and ideas that shaped
              later events.
            </p>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
            {HISTORICAL_RECORDS.map((record) => {
              const source = SOURCE_REGISTER[record.source];
              return (
                <li key={`${record.date}-${record.record}`} className="flex flex-col gap-2 bg-paper p-6">
                  <p className="font-serif text-2xl font-bold text-primary">{formatRecordDate(record)}</p>
                  <p className="text-base font-semibold text-ink">{record.record}</p>
                  <p className="text-sm text-muted">
                    Historical record · {record.region} ·{" "}
                    <a href={source.url} target="_blank" rel="noopener noreferrer" className={textLink}>
                      {source.id} {source.title}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </p>
                </li>
              );
            })}
          </ol>
          <p className="text-sm leading-6 text-muted">
            Each entry is a dated historical record, not a publication date or proof of its wider
            effects. Dates are shown only as precisely as the source records them.
          </p>
        </section>

        {/* 5. Topics */}
        <section aria-labelledby="categories-heading" className={clsx(section, "pt-0 lg:pt-0")}>
          <SectionHeading id="categories-heading" title="Topics" action={{ href: "/categories", label: "View all" }} />
          {categories.length > 0 ? (
            <CategoryGrid categories={categories} />
          ) : (
            <EmptyState icon={FolderOpen} headingLevel="h3" title="Research in this topic is in preparation." />
          )}
        </section>

        {/* 6. More from the archive (hidden when there are fewer than 3 items) */}
        {picks.length > 0 ? (
          <section aria-labelledby="picks-heading" className={clsx(section, "pt-0 lg:pt-0")}>
            <SectionHeading id="picks-heading" title="More to explore" />
            <div className="grid gap-8 lg:grid-cols-2">
              {picks.map((post) => (
                <StoryCard key={post.id} post={post} variant="horizontal" />
              ))}
            </div>
          </section>
        ) : null}

        {/* 7. What If - by UT, and Watch only when media is published */}
        <section aria-labelledby="what-if-heading" className={clsx(section, "pt-0 lg:pt-0")}>
          <div className="flex flex-col gap-4">
            <SectionHeading
              id="what-if-heading"
              title="What If - by UT"
              action={{ href: "/videos#what-if", label: "About the series" }}
            />
            <p className="max-w-3xl text-lg leading-8 text-muted">
              A space for clearly labelled counterfactual analysis. We begin with a documented
              starting point, explain the assumptions we change, and explore possible outcomes
              without presenting imagined events as history.
            </p>
          </div>
          {videos.length > 0 ? (
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {videos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Clapperboard}
              headingLevel="h3"
              title="Our video collection is in preparation"
              description="Read our analysis and records while production continues."
              action={{ href: "/news", label: "Analysis & Records" }}
            />
          )}
        </section>

        {/* 8. By the numbers: real counts from published records only */}
        <section aria-labelledby="numbers-heading" className={clsx(section, "pt-0 lg:pt-0")}>
          <SectionHeading id="numbers-heading" title="By the numbers" />
          <StatTiles stats={stats} />
        </section>

        {/* 9. People and the public record */}
        <section aria-labelledby="about-strip-heading" className={clsx(section, "lg:grid lg:grid-cols-12 lg:items-end")}>
          <div className="flex flex-col gap-4 border-t-2 border-primary pt-4 lg:col-span-8">
            <h2 id="about-strip-heading" className="font-serif text-3xl font-bold text-ink">
              People and the public record
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-muted">
              Explore research profiles of journalists, commentators and public figures. Inclusion is
              not a statement of employment, membership or endorsement.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Link href="/admins" className={buttonSecondary}>
              Explore profiles
            </Link>
            <Link href="/about" className={buttonSecondary}>
              About WaningDay
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
