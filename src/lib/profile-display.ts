import type { PublicProfile } from "@/lib/content/profiles";

/** Two-letter initials for a profile avatar, ignoring a leading "Dr". */
export function profileInitials(name: string): string {
  return name
    .replace(/^Dr\s+/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/** Where a research profile lives on the Profiles page. */
export function profileHref(profile: PublicProfile): string {
  return `/admins#${profile.slug}`;
}
