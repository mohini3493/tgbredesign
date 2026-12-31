"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight, Route, Search, X } from "lucide-react";
import { SmartImage } from "@/components/shared/SmartImage";
import { nearbyClubs } from "../motorcycle-clubs-page";

/** Search card for "Who rides near me?": filters sample clubs by city or name. */
export function NearbyClubs() {
  const [query, setQuery] = useState("Bengaluru");
  const q = query.trim().toLowerCase();
  const matches = nearbyClubs
    .filter((c) => !q || c.city.toLowerCase().includes(q) || c.name.toLowerCase().includes(q))
    .slice(0, 2);

  return (
    <div className="rounded-[10px] border-2 border-[#d6e4f2] bg-white p-3 shadow-[0_6px_20px_rgba(17,20,24,0.06)]">
      <label className="focus-within:border-secondary flex h-9 items-center gap-3 rounded-[6px] border-2 border-[#c9d0d8] bg-[#f7f8fa] px-3">
        <Search className="text-ink size-5 shrink-0" aria-hidden />
        <span className="sr-only">Search clubs by city</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by city"
          className="text-ink w-full bg-transparent text-lg outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button type="button" onClick={() => setQuery("")} aria-label="Clear search">
            <X className="text-ink size-5" />
          </button>
        )}
      </label>
      <ul className="mt-3 space-y-3" aria-live="polite">
        {matches.map((c) => (
          <li key={c.name}>
            <Link
              href="/clubs"
              className="group grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] overflow-hidden rounded-[8px] border-2 border-[#e1e6ec] bg-white transition-shadow hover:shadow-md"
            >
              <span className="relative aspect-[220/84]">
                <SmartImage
                  src={c.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 230px, 45vw"
                  className="object-cover"
                />
              </span>
              <span className="flex items-center gap-2 px-2.5 sm:px-3">
                <span className="flex-1">
                  <span className="font-display text-ink block text-xl leading-tight font-bold sm:text-2xl">
                    {c.name}
                  </span>
                  <span className="text-ink flex items-center gap-1.5 text-sm sm:gap-2 sm:text-base">
                    <Route className="size-4" aria-hidden /> {c.style}
                  </span>
                </span>
                <ChevronRight
                  className="text-ink size-5 shrink-0 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </span>
            </Link>
          </li>
        ))}
        {matches.length === 0 && (
          <li className="text-body py-8 text-center text-sm">
            No sample clubs here yet.{" "}
            <Link href="/clubs" className="text-secondary font-semibold underline">
              Browse all clubs
            </Link>
          </li>
        )}
      </ul>
    </div>
  );
}
