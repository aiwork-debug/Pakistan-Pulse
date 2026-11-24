"use client";

import { clsx } from "clsx";
import { Search } from "lucide-react";
import { useId, useState } from "react";
import { ProfileCard } from "@/components/feed/profile-card";
import type { PublicProfile } from "@/lib/content/profiles";
import { buttonSecondary, inputBase } from "@/lib/ui";

type ProfilesDirectoryProps = {
  profiles: PublicProfile[];
};

const ALL = "all";

/**
 * Profiles grid with a search box (matches name, role and summary) and a dropdown listing
 * every profile. Choosing a name in the dropdown shows only that profile; "All profiles"
 * shows everyone again. Both work together, and filtering happens in the browser.
 */
export function ProfilesDirectory({ profiles }: ProfilesDirectoryProps) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(ALL);
  const searchId = useId();
  const selectId = useId();

  const needle = query.trim().toLowerCase();
  const results = profiles.filter((profile) => {
    if (selected !== ALL && profile.slug !== selected) return false;
    if (!needle) return true;
    return [profile.name, profile.role, profile.summary].some((field) => field.toLowerCase().includes(needle));
  });
  const filtered = needle !== "" || selected !== ALL;

  const clear = () => {
    setQuery("");
    setSelected(ALL);
  };

  return (
    <div className="flex flex-col gap-8">
      <div
        role="search"
        aria-label="Find a profile"
        className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-4 sm:flex-row sm:items-end sm:p-5"
      >
        <div className="flex flex-1 flex-col gap-1.5">
          <label htmlFor={searchId} className="text-sm font-semibold text-ink">
            Search profiles
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
            />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Name, role or keyword"
              autoComplete="off"
              className={clsx(inputBase, "h-11 border-border pl-9")}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5 sm:w-72">
          <label htmlFor={selectId} className="text-sm font-semibold text-ink">
            Choose a profile
          </label>
          <select
            id={selectId}
            value={selected}
            onChange={(event) => setSelected(event.target.value)}
            className={clsx(inputBase, "h-11 cursor-pointer border-border")}
          >
            <option value={ALL}>All profiles ({profiles.length})</option>
            {profiles.map((profile) => (
              <option key={profile.id} value={profile.slug}>
                {profile.name}
              </option>
            ))}
          </select>
        </div>

        {filtered ? (
          <button type="button" onClick={clear} className={clsx(buttonSecondary, "sm:w-auto")}>
            Clear
          </button>
        ) : null}
      </div>

      <p aria-live="polite" className="text-sm text-muted">
        Showing {results.length} of {profiles.length} profiles
      </p>

      {results.length > 0 ? (
        <ul className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((profile) => (
            <li key={profile.id} className="flex">
              <ProfileCard profile={profile} className="w-full" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border bg-surface px-6 py-12 text-center">
          <Search aria-hidden="true" className="size-6 text-primary" />
          <h3 className="font-serif text-xl font-semibold text-ink">No profiles match your search</h3>
          <p className="max-w-md text-sm leading-6 text-muted">Try a different name or keyword.</p>
          <button type="button" onClick={clear} className={clsx(buttonSecondary, "mt-2")}>
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
