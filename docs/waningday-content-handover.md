# WaningDay content handover: implementation status

Source: *WaningDay | Real Content & Website Handover*, Edition 1.0, 17 November 2026.
This file holds the handover's **internal** items, which must stay off public pages, and
records what has been implemented in this codebase.

## Where the public content lives

| Handover section | Location |
|---|---|
| 04 Homepage copy | `src/app/(public)/page.tsx` |
| 05 About WaningDay | `src/app/(public)/about/page.tsx` |
| 06 Editorial standards | `src/app/(public)/policies/[slug]/page.tsx` (`editorial`) |
| 07 Corrections page and public labels | same file (`corrections`) |
| 08 Contact copy, form fields and messages | `src/app/(public)/contact/page.tsx`, `src/components/contact/contact-form.tsx` |
| 08 Privacy, cookies, terms, accessibility | same policies file: "in preparation" notices only |
| 09 Topics, Analysis & Records page | `src/lib/content/topics.ts`, `src/app/(public)/news/page.tsx` |
| 10–11 Public-figure profiles | `src/lib/content/profiles.ts`, `src/app/(public)/admins/page.tsx` |
| 12 US Elections Compared | `src/lib/elections/raw-data.ts` and `src/components/elections/*` |
| WD-A001 to WD-A010 articles | `src/lib/content/articles.ts`, seeded by `src/lib/demo/store.ts` |
| 23 Historical records | `src/lib/content/timeline.ts`, shown under "History in context" on the homepage |
| 24 Watch copy and series page | `src/app/(public)/videos/page.tsx` |
| WD-V001 to WD-V003 scripts | `src/lib/content/articles.ts`, seeded as **drafts** (private production queue) |
| Source register S01–S20 | `src/lib/content/sources.ts`, listed on each article |

## Critical findings (section 01): status

- [x] Real people removed as newsroom members, admins, authors and bylines. Demo accounts now
      use neutral names ("WaningDay Owner (demo account)", "WaningDay Editorial Desk").
- [x] Public figures appear only as research profiles, with the non-endorsement notice.
- [x] Pulse replaced with WaningDay in visible text, titles, metadata and copyright. P logo removed.
- [x] Unsupported 2026 figures removed (not relabelled). 2026 and governors show
      "Verified data not yet added".
- [x] About no longer claims every claim is checked, every change logged, or no approval needed.
- [x] example.com contact addresses, unconfirmed address and two-day response promise removed.
- [x] Newsletter Subscribe blocks removed.
- [ ] Demo photos, profile portraits and placeholder videos were **restored on the owner's
      request** for review (`public/demo/`, `DEMO_COVERS` / `DEMO_VIDEOS` in
      `src/lib/demo/store.ts`, `src/lib/avatars.ts`). Before launch: replace them with relevant,
      licensed images and real produced videos, record each portrait's source, creator, licence
      and credit, and never present an AI-generated portrait as a photograph. Placeholder videos
      are titled "Placeholder video (demo)" and stand in for the unproduced scripts WD-V001 to V003.
- [ ] Not done here: social preview images and email templates. None exist in this repo yet.
- [ ] Ahmed to test live pages, mobile, keyboard, contrast, zoom, long titles and print/PDF.

## Publication status

All handover items are AI-assisted drafts. In **demo mode** the ten articles are published
under the "WaningDay Editorial Desk" byline so the site can be reviewed behind the site-password
gate. Before real publication, a named human editor must take responsibility, and the actual
author and reviewer must be assigned. When importing into Supabase, import as drafts with
`author_id`, `reviewer_id` and `published_at` left null until they are actually assigned.

## Internal verification labels (section 07): not yet implemented

Draft | Sources checked | Needs verification | In review | Approved | Published | Withdrawn.
These are editorial states, not guarantees of absolute truth. "Approved" must identify a real
reviewer and a reviewed version. The current schema has only DRAFT / PUBLISHED / ARCHIVED.

## Workflow and controls (section 28): pending

- Recommended workflow: Draft > In review > Approved > Published, with a real reviewer and a
  version record.
- Label buttons by actual permission: Save draft, Submit for review, Publish (authorised editors only).
- Server-side checks must enforce rights. Hiding a button is not enough.
- While self-publication remains possible, do not promise independent approval on About.
- Corrections: add a correction-request route, assign a responsible editor, retain article
  revisions and record a public note for substantive corrections. Use a real correction log;
  never invent example corrections.

## Media library fields (section 28): pending schema work

Asset ID; file; source URL; creator; licence/permission evidence; credit line; caption; alt
text; capture date if known; image type (evidence or illustration); related article; rights
review. The dashboard page has been renamed "Media library" and states these requirements.

## Analysis & Records filters: partly done

Done: search, topic filter, and the four sort orders (Recently published, Recently updated,
Oldest first, Title A-Z), and a labelled Search link in the header. Pending: the **Format**, **Country or region** and **Period covered**
filters, which need new post fields. Publication-date sorting must stay distinct from
event-date sorting.

## Contact form: disabled

`CONTACT_FORM_ENABLED = false` in `src/app/(public)/contact/page.tsx`. Enable it only after
message delivery and privacy handling are tested. The form then needs a real delivery call:
until then a genuine submission reports "Your message could not be sent".

## Four owner details still needed (section 29)

1. Public publisher/operating identity, plus relevant ownership or funding disclosures. Do not
   connect WaningDay legally to Dropli or UK Mobile Repairs merely because they share an owner.
2. An approved public contact channel.
3. Whether any named public figures have expressly agreed to contribute, and the scope of that agreement.
4. Actual hosting, form, analytics, embed and retention configuration, for accurate privacy and terms copy.

## Profiles not yet added

Samina Pasha (omit current employer pending confirmation; see S20), Waqar Malik, Mirza Shahzad
Akbar, Qasim Khan Suri, Imran Khan. Add them only after claim-by-claim checks, in their correct
role categories. Omit unverified birth dates, schooling, citizenship, live subscriber counts and
legal conclusions. Never use AI-generated portraits as photographs.

## Pakistan documentary chronology

It can still begin in 1930 as planned. Iqbal's Allahabad address and later events must be added
from specifically verified primary editions. The 1973 entries do not cover the whole national story.

## Acceptance checks (section 29)

| Check | Expected result | Status |
|---|---|---|
| Brand search | No public Pulse name, P logo or example.com contact details | Done (demo login emails remain internal) |
| Bylines and profiles | No item credited to a real public figure; no unconfirmed membership | Done |
| Public data | Only approved records visible; counts match queries; no dummy dates or inflated metrics | Counts are computed. Approval workflow pending |
| Election module | 435 = 215 + 220 for 2024 House; Senate 45 + 53 + 2 = 100, caucus not added twice | Done |
| Unavailable data | 2026 and governor figures unavailable; no false coverage claims | Done |
| References | Source links on each factual article | Done |
| Media | Relevant assets with licence, credit, caption and illustration labels | Library empty; fields pending |
| Forms | Success only after real delivery; no dead Subscribe action | Done (form disabled) |
| Access | Workspace/API permissions checked with authorised and unauthorised accounts | To test |
| Layout | Mobile, keyboard, contrast, zoom, long titles, print/PDF | To test |
| Editorial workflow | Real reviewer and version recorded before claiming a correction system | Pending |

## Watch: external videos and production discipline (section 24)

- External videos: verify the exact title, original channel, publication date, URL and relevance.
  Identify the external creator visibly. Linking, embedding and reproducing are different
  actions: confirm the permissions and platform conditions. Do not download and rehost a
  creator's work merely because it is publicly viewable.
- Production: record asset provenance and permissions, narration approval, subtitles, source
  notes and the reviewer. Check captions against the narration. Keep a visible distinction
  between actual footage, reconstruction, illustration and generated imagery. A profile
  subject's face must not imply that they narrated or endorsed the script.
- Scripts are not finished videos. Do not create a play button, duration, view count, footage
  thumbnail or watch URL for them before the video exists. Use the actual recorded duration,
  assign a real narrator, and never clone a featured person's voice.

## Remove dummy data safely (section 28)

Back up the current database. Identify demo records and their relationships explicitly, and
archive them out of public views rather than deleting arbitrary rows. Clear demo videos,
images, counts and structured metadata. Do not redirect an invented news story to an
unrelated genuine article. Withdraw a publicly indexed false story with an appropriate notice
or removal status. (Demo mode: the seed was replaced and the store version bumped, so old demo
stories now return "not found".)

## Team boundaries (section 28)

This handover is for Ahmed's implementation. It does not merge Ahmed's, Huzaifa's or the
owner's repositories, accounts or databases; each can reuse the approved editorial source pack
independently. Research Studio is a private working tool: never present it publicly as if
visitors can access confidential research, keep its authenticated app separate, and transfer
only approved public content.

## Supplied material (handover provenance)

Fourteen PDF exports (nineteen pages) were reviewed: My posts, News (Technology, Politics,
Economy, Education, general), Categories, Editorial policy, Media, Dashboard, Videos, US
Elections Balance of Power, About and Contact. They were treated as demonstration material, and
no fake headline was promoted into a factual story. Earlier AI-assisted research profiles
(Gill, Imran Riaz Khan, Pirzada, Shakir) informed the corrections but are not used as primary
evidence. Companion files named in the handover (`WaningDay_Website_Copy.md`, `content.json`,
`README.txt`) were **not supplied** with the PDF. If they arrive, compare their records with
`src/lib/content/` and keep the stable IDs.

## Not changed (design kept as it was)

The handover's design direction (warm off-white, deep charcoal, muted gold or dusk accent)
was not applied: the existing colours and layout were kept on request. Routes also stay
the same. The suggested routes `/analysis`, `/watch`, `/topics`, `/profiles` and
`/us-elections` redirect to `/news`, `/videos`, `/categories`, `/admins` and `/elections`.
`/workspace` was not added, because the dashboard path depends on the signed-in role.
