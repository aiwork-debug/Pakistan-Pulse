import "server-only";

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { ARTICLES, SCRIPTS, SCRIPT_PRODUCTION_NOTES } from "@/lib/content/articles";
import { sourcesFor } from "@/lib/content/sources";
import { TOPICS } from "@/lib/content/topics";
import type { Block, Category, PostStatus, ProfileStatus, Role } from "@/lib/types";

/*
 * DEMO MODE STORE
 * Used only while Supabase is not configured (see src/lib/demo/mode.ts). It keeps the
 * WaningDay seed content in .data/demo-store.json so the whole site, including login, the editor, and the
 * super admin tools, can be tried before a database exists. Once the Supabase variables
 * are set in .env.local, none of this code runs.
 */

export type DemoProfile = {
  id: string;
  email: string;
  username: string;
  displayName: string;
  role: Role;
  status: ProfileStatus;
  bio: string;
  avatarGradient: string;
  createdAt: string;
  lastSignInAt: string | null;
};

export type DemoPost = {
  id: string;
  slug: string;
  title: string;
  dek: string;
  categoryId: string | null;
  authorId: string;
  status: PostStatus;
  coverGradient: string;
  coverImageUrl: string | null;
  coverAlt: string;
  readMinutes: number;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  blocks: Block[];
};

export type DemoMedia = {
  id: string;
  uploaderId: string;
  storagePath: string;
  publicUrl: string;
  mime: string;
  sizeBytes: number;
  altText: string;
  createdAt: string;
  deletedAt: string | null;
};

export type DemoAudit = {
  id: number;
  actorId: string | null;
  action: string;
  targetType: string;
  targetId: string;
  metadata: Record<string, unknown>;
  createdAt: string;
};

export type DemoHomepageSlot = {
  slot: number;
  postId: string;
  updatedBy: string | null;
  updatedAt: string;
};

export type DemoState = {
  version: 13;
  categories: Category[];
  profiles: DemoProfile[];
  posts: DemoPost[];
  homepage: DemoHomepageSlot[];
  media: DemoMedia[];
  audit: DemoAudit[];
  nextAuditId: number;
};

/** Password for every demo account. Shown on the login page in demo mode. */
export const DEMO_PASSWORD = "demo1234";

export const DATA_DIR = path.join(process.cwd(), ".data");
export const DEMO_MEDIA_DIR = path.join(DATA_DIR, "media");
const STORE_FILE = path.join(DATA_DIR, "demo-store.json");

const globalForDemo = globalThis as unknown as { pulseDemoState?: DemoState };

/** Shared, lazily loaded state. globalThis keeps one copy across Next's server bundles. */
export function getDemoState(): DemoState {
  if (!globalForDemo.pulseDemoState) {
    globalForDemo.pulseDemoState = loadState();
  }
  // Also covers a state already in memory (dev server running before the post was added).
  if (addCipherPost(globalForDemo.pulseDemoState)) saveDemoState();
  return globalForDemo.pulseDemoState;
}

export function saveDemoState(): void {
  const state = getDemoState();
  try {
    mkdirSync(DATA_DIR, { recursive: true });
    writeFileSync(STORE_FILE, JSON.stringify(state, null, 2), "utf8");
  } catch (error) {
    // Read-only file systems (some hosts) keep working in memory only.
    console.warn("Demo store could not be saved to disk:", error);
  }
}

function loadState(): DemoState {
  try {
    if (existsSync(STORE_FILE)) {
      const parsed = JSON.parse(readFileSync(STORE_FILE, "utf8")) as DemoState;
      // Older or unknown versions are replaced with fresh seed data.
      if (parsed.version === 13) {
        if (addCipherPost(parsed)) {
          globalForDemo.pulseDemoState = parsed;
          saveDemoState();
        }
        return parsed;
      }
    }
  } catch (error) {
    console.warn("Demo store file is unreadable; starting from the seed data.", error);
  }
  const seeded = createSeed();
  addCipherPost(seeded);
  globalForDemo.pulseDemoState = seeded;
  saveDemoState();
  return seeded;
}

export function appendDemoAudit(entry: Omit<DemoAudit, "id" | "createdAt">): void {
  const state = getDemoState();
  state.audit.push({ ...entry, id: state.nextAuditId++, createdAt: new Date().toISOString() });
}

// ---------------------------------------------------------------------------
// Seed data: WaningDay editorial handover content (17 November 2026, Edition 1.0)
// ---------------------------------------------------------------------------

/*
 * All earlier Pulse demonstration stories, categories, photos and the demo accounts that
 * used real public figures' identities have been removed. Public figures now appear only as
 * research profiles (src/lib/content/profiles.ts), never as accounts, authors or bylines.
 *
 * The ten articles are AI-assisted drafts from the handover. They are published in demo mode
 * so the site can be reviewed, under a neutral desk byline. A named human editor must take
 * responsibility before real publication. The three video scripts stay as DRAFTS: they are
 * production assets in the private queue, not finished videos.
 */

const p = (text: string): Block => ({ type: "paragraph", text });
const h = (text: string): Block => ({ type: "heading", text });

/*
 * DEMO ONLY: illustrative stock photos bundled in public/demo/ (credits in
 * public/demo/CREDITS.md). They are illustrations, not documentary evidence of the events in
 * each article. Replace them with relevant, licensed images before launch.
 */
const DEMO_COVERS: Record<string, { file: string; alt: string }> = {
  "WD-A001": {
    file: "assembly-election-reform-walkout",
    alt: "Members seated in rows of curved benches in a parliament chamber, seen from the gallery.",
  },
  "WD-A002": {
    file: "budget-session-development-spending",
    alt: "Lawmakers at their desks in a crowded legislative chamber with a packed public gallery.",
  },
  "WD-A003": {
    file: "budget-2026-what-changes",
    alt: "A calculator, reading glasses, coins, and a notepad on a white table.",
  },
  "WD-A004": {
    file: "small-business-credit",
    alt: "A trader arranging vegetables at an open-air market stall.",
  },
  "WD-A005": {
    file: "school-enrolment-gap",
    alt: "A student's hands writing in a spiral notebook.",
  },
  "WD-A006": {
    file: "open-data-newsrooms",
    alt: "A laptop showing charts next to a phone, notebook, and coffee cup.",
  },
  "WD-A007": {
    file: "monsoon-preparedness",
    alt: "A residential street under ankle-deep floodwater after heavy rain.",
  },
  "WD-A008": {
    file: "city-transit-pilot",
    alt: "A modern rapid transit bus waiting at a covered station platform.",
  },
  "WD-A009": {
    file: "womens-football-league",
    alt: "Women footballers warming up on a pitch in front of stadium seats.",
  },
  "WD-A010": {
    file: "community-libraries",
    alt: "A bright library with bookshelves and colourful bean bags.",
  },
};

/*
 * DEMO ONLY: placeholder videos so the Watch page and video cards can be reviewed. Each is a
 * Creative Commons Blender Foundation film standing in for the matching WaningDay script
 * (WD-V001 to WD-V003), which has not been produced yet. Remove before launch.
 */
const DEMO_VIDEOS: Record<string, { videoId: string; title: string }> = {
  "WD-A003": {
    videoId: "aqz-KE-bpKQ",
    title: "Placeholder video (demo): Why falling inflation can still feel expensive",
  },
  "WD-A001": {
    videoId: "eRsGyueVLvQ",
    title: "Placeholder video (demo): Three dates in Pakistan's constitutional history",
  },
  "WD-A006": {
    videoId: "R6MlUcmOul8",
    title: "Placeholder video (demo): What If the Web had followed a different licensing path?",
  },
};

/*
 * WaningDay's own Cipher documentary (first 10 minutes), section 1. The file is a
 * web-compressed copy in public/videos. It shows on the Watch page as WaningDay originals.
 */
const CIPHER_SLUG = "cipher-documentary-first-10-minutes";
// The poster is cipher-section-1.jpg; the video file is the first three minutes for now.
const CIPHER_VIDEOS = [
  {
    file: "cipher-section-1-short",
    poster: "cipher-section-1",
    title: "Cipher: section 1 (first 3 minutes)",
  },
];

/** Adds the Cipher documentary post, or brings an older saved copy up to date. True when it changed. */
function addCipherPost(state: DemoState): boolean {
  const existing = state.posts.findIndex((post) => post.slug === CIPHER_SLUG);
  const wanted = CIPHER_VIDEOS.map((video) => `/videos/${video.file}.mp4`).join(",");
  if (existing !== -1) {
    const current = state.posts[existing].blocks
      .flatMap((block) => (block.type === "video" ? [block.src] : []))
      .join(",");
    if (current === wanted) return false;
    state.posts.splice(existing, 1);
  }
  const author =
    state.profiles.find((profile) => profile.username === "editorial-desk") ??
    state.profiles.find((profile) => profile.role === "ADMIN" || profile.role === "SUPER_ADMIN");
  if (!author) return false;
  const date = "2026-12-27T09:00:00.000Z";
  // No file checks here: on Vercel the server bundle cannot see public/, but the files are served.
  const videos = CIPHER_VIDEOS;
  const poster = (file: string) => `/videos/${file}.jpg`;
  const post: DemoPost = {
    id: seedId("post", CIPHER_SLUG),
    slug: CIPHER_SLUG,
    title: "Cipher: documentary (first 10 minutes)",
    dek: "Watch the opening section of the WaningDay Cipher documentary.",
    categoryId:
      state.categories.find((category) => category.slug === "politics-governance")?.id ?? null,
    authorId: author.id,
    status: "PUBLISHED",
    coverGradient: "deep",
    coverImageUrl: poster(videos[0].poster),
    coverAlt: "A frame from the Cipher documentary.",
    readMinutes: 10,
    publishedAt: date,
    createdAt: date,
    updatedAt: date,
    blocks: [
      {
        type: "paragraph",
        text: "The opening section of the WaningDay Cipher documentary.",
      },
      ...videos.map((video): Block => ({
        type: "video",
        src: `/videos/${video.file}.mp4`,
        poster: poster(video.poster),
        title: video.title,
      })),
    ],
  };
  if (existing !== -1) state.posts.splice(existing, 0, post);
  else state.posts.push(post);
  return true;
}

/** A bundled demo photo, or null when the file is not in public/demo (the gradient cover shows instead). */
function demoPhoto(file: string): string | null {
  return existsSync(path.join(process.cwd(), "public", "demo", `${file}.jpg`))
    ? `/demo/${file}.jpg`
    : null;
}

function createSeed(): DemoState {
  const categories: Category[] = TOPICS.map((topic) => ({
    id: seedId("category", topic.slug),
    slug: topic.slug,
    name: topic.name,
    description: topic.description,
    parentId: null,
  }));
  const cat = (slug: string) => categories.find((c) => c.slug === slug)?.id ?? null;

  const profile = (
    email: string,
    username: string,
    displayName: string,
    role: Role,
    bio: string,
    avatarGradient: string,
  ): DemoProfile => ({
    id: seedId("profile", email),
    email,
    username,
    displayName,
    role,
    status: "ACTIVE",
    bio,
    avatarGradient,
    createdAt: "2026-11-17T09:00:00Z",
    lastSignInAt: null,
  });

  // Demo sign-in accounts only. Neither represents a real person.
  const owner = profile(
    "super@example.com",
    "site-owner",
    "WaningDay Owner (demo account)",
    "SUPER_ADMIN",
    "Demo owner account for the WaningDay workspace. Replace with the real publisher identity before launch.",
    "deep",
  );
  const desk = profile(
    "admin@example.com",
    "editorial-desk",
    "WaningDay Editorial Desk",
    "ADMIN",
    "AI-assisted explainers prepared for WaningDay. A named human editor is responsible for review and publication; the actual author and reviewer of each item are added when assigned.",
    "teal",
  );

  // Featured first (constitution, Web history, inflation), one item every 2 hours back from
  // the demo publication time. These are site publication times, never historical event dates.
  const FEATURE_ORDER = [
    "WD-A001",
    "WD-A006",
    "WD-A003",
    "WD-A002",
    "WD-A004",
    "WD-A005",
    "WD-A007",
    "WD-A008",
    "WD-A009",
    "WD-A010",
  ];
  const ordered = [...ARTICLES].sort(
    (a, b) => FEATURE_ORDER.indexOf(a.id) - FEATURE_ORDER.indexOf(b.id),
  );

  const articles: DemoPost[] = ordered.map((article, index) => {
    const date = new Date(Date.UTC(2026, 10, 23, 12 - 2 * index, 0, 0)).toISOString();
    const cover = DEMO_COVERS[article.id];
    const video = DEMO_VIDEOS[article.id];
    const blocks: Block[] = article.paragraphs.map(p);
    if (video) blocks.push({ type: "youtube", videoId: video.videoId, title: video.title });
    return {
      id: seedId("post", article.slug),
      slug: article.slug,
      title: article.title,
      dek: article.dek,
      categoryId: cat(article.topic),
      authorId: desk.id,
      status: "PUBLISHED",
      coverGradient: index % 2 === 0 ? "deep" : "teal",
      coverImageUrl: cover ? demoPhoto(cover.file) : null,
      coverAlt: cover?.alt ?? `Text-only card for ${article.title}`,
      readMinutes: 2,
      publishedAt: date,
      createdAt: date,
      updatedAt: date,
      blocks,
    };
  });

  const scripts: DemoPost[] = SCRIPTS.map((script, index) => {
    const date = new Date(Date.UTC(2026, 10, 17, 9 + index, 0, 0)).toISOString();
    const sourceLines = sourcesFor(script.sources).map(
      (source) => `${source.id} ${source.title}: ${source.url}`,
    );
    return {
      id: seedId("post", script.slug),
      slug: script.slug,
      title: `${script.id} | ${script.title}`,
      dek: `Production asset, not a published video. ${script.kind}.`,
      categoryId: cat(script.topic),
      authorId: desk.id,
      status: "DRAFT",
      coverGradient: "mist",
      coverImageUrl: null,
      coverAlt: `Text-only card for the script ${script.title}`,
      readMinutes: 1,
      publishedAt: null,
      createdAt: date,
      updatedAt: date,
      blocks: [
        h("Narration"),
        p(script.narration),
        h("Visual direction"),
        p(script.visualDirection),
        h("Production notes"),
        p(SCRIPT_PRODUCTION_NOTES),
        h("Sources"),
        ...sourceLines.map(p),
      ],
    };
  });

  const seededAt = "2026-11-17T09:00:00Z";
  return {
    version: 13,
    categories,
    profiles: [owner, desk],
    posts: [...articles, ...scripts],
    // No pins at first: every homepage slot shows the newest items automatically.
    homepage: [],
    media: [],
    audit: [
      {
        id: 1,
        actorId: owner.id,
        action: "ADMIN_CREATED",
        targetType: "profile",
        targetId: desk.id,
        metadata: { username: desk.username, via: "demo-seed" },
        createdAt: seededAt,
      },
    ],
    nextAuditId: 2,
  };
}

/**
 * Stable UUID-shaped id for seed data. Serverless hosts such as Vercel run several instances
 * that cannot share .data/demo-store.json, so each one seeds its own copy. Random ids would
 * differ per instance and the demo session cookie (a profile id) would stop matching, sending
 * signed-in users back to /login. Hashing a fixed key gives every instance the same ids.
 */
function seedId(kind: string, key: string): string {
  const hex = createHash("sha256").update(`pulse-demo:${kind}:${key}`).digest("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}
