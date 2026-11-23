import type { Metadata } from "next";
import { Clapperboard } from "lucide-react";
import Link from "next/link";
import { CategoryPills } from "@/components/feed/category-pills";
import { EmptyState } from "@/components/feed/empty-state";
import { VideoCard } from "@/components/feed/video-card";
import { getVideoItems } from "@/lib/data";
import type { VideoKind } from "@/lib/types";
import { kicker, textLink } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Documentaries & Video",
  description:
    "Visual explanations, documentary research and clearly labelled What If scenarios. Each published item identifies its creator, sources and relationship to WaningDay.",
};

type VideosPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

/*
 * Watch (handover section 24). Filters: All | WaningDay originals | External sources | What If.
 * Video scripts are production assets in the private queue, not videos: no play button,
 * duration, view count, thumbnail or watch URL is created before a video exists. External
 * videos need their exact title, original channel, publication date, URL, relevance and
 * permissions verified, with the external creator identified visibly.
 */
type WatchFilter = "originals" | "external" | "what-if";

const FILTERS: { label: string; type: WatchFilter | null }[] = [
  { label: "All", type: null },
  { label: "WaningDay originals", type: "originals" },
  { label: "External sources", type: "external" },
  { label: "What If", type: "what-if" },
];

/** Which stored video kind each filter shows. What If episodes do not exist yet. */
const KIND_FOR_FILTER: Record<WatchFilter, VideoKind | null> = {
  originals: "uploaded",
  external: "youtube",
  "what-if": null,
};

function parseFilter(value: string | string[] | undefined): WatchFilter | null {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw === "originals" || raw === "external" || raw === "what-if" ? raw : null;
}

export default async function VideosPage({ searchParams }: VideosPageProps) {
  const activeFilter = parseFilter((await searchParams).type);
  const kind = activeFilter ? KIND_FOR_FILTER[activeFilter] : undefined;
  const videos = activeFilter === "what-if" ? [] : await getVideoItems({ kind: kind ?? undefined });

  return (
    <div className="mx-auto max-w-[1280px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
      <header className="flex flex-col gap-6 border-b border-border py-12 sm:py-16">
        <p className={kicker}>Watch</p>
        <h1 className="font-serif text-5xl leading-tight font-bold text-ink lg:text-6xl">Documentaries &amp; Video</h1>
        <p className="max-w-2xl text-lg leading-8 text-muted">
          Explore visual explanations, documentary research and clearly labelled What If scenarios.
          Each published item identifies its creator, sources and relationship to WaningDay.
        </p>
        <CategoryPills
          label="Filter videos by source"
          items={FILTERS.map((filter) => ({
            label: filter.label,
            href: filter.type ? `/videos?type=${filter.type}` : "/videos",
            active: filter.type === activeFilter,
          }))}
        />
      </header>

      <section aria-label="Videos" className="pt-12">
        {videos.length === 0 ? (
          <EmptyState
            icon={Clapperboard}
            title="Our video collection is in preparation"
            description="Read our analysis and records while production continues."
            action={{ href: "/news", label: "Analysis & Records" }}
          />
        ) : (
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} headingLevel="h2" />
            ))}
          </div>
        )}
      </section>

      <section
        id="what-if"
        aria-labelledby="what-if-heading"
        className="mt-16 grid scroll-mt-28 gap-10 rounded-xl border border-border bg-surface p-8 sm:p-12 lg:mt-24 lg:grid-cols-12"
      >
        <div className="lg:col-span-5">
          <p className={kicker}>Series</p>
          <h2 id="what-if-heading" className="mt-3 font-serif text-3xl font-bold text-ink">
            What If - by UT
          </h2>
        </div>
        <div className="flex flex-col gap-5 text-base leading-7 text-muted lg:col-span-7">
          <p>
            What If - by UT explores alternative paths from documented starting points. Each episode
            states what is known, what assumption is changed and what remains speculative. No
            scenario should be presented as hidden proof of what actually happened.
          </p>
          <p>
            Read how counterfactual content is handled in our{" "}
            <Link href="/policies/editorial" className={textLink}>
              editorial standards
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
