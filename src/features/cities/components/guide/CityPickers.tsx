"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, MapPin } from "lucide-react";
import { useId, useRef, type FormEvent } from "react";
import { guideCities } from "../../city-guide";

/** "Search another city" box in the hero. Matches a city by name, else opens the cities list. */
export function CitySearch() {
  const router = useRouter();
  const listId = useId();

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = String(new FormData(e.currentTarget).get("city") ?? "")
      .trim()
      .toLowerCase();
    if (!q) return;
    const match = guideCities.find(
      (c) => c.name.toLowerCase().startsWith(q) || c.slug.startsWith(q),
    );
    router.push(match ? `/cities/${match.slug}` : "/cities");
  };

  return (
    <form role="search" onSubmit={onSubmit} className="mt-4 w-full max-w-[340px]">
      <label className="focus-within:ring-primary flex h-10 items-center gap-3 rounded-[6px] bg-white px-4 focus-within:ring-2">
        <MapPin className="text-ink size-4 shrink-0" aria-hidden />
        <span className="sr-only">Search another city</span>
        <input
          name="city"
          list={listId}
          autoComplete="off"
          placeholder="Search another city"
          className="text-ink placeholder:text-ink w-full bg-transparent text-sm outline-none"
        />
      </label>
      <datalist id={listId}>
        {guideCities.map((c) => (
          <option key={c.slug} value={c.name} />
        ))}
      </datalist>
    </form>
  );
}

/** Orange city dropdown at the start of the city bar. */
export function CitySwitcher({ current }: { current: string }) {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details ref={ref} className="group relative shrink-0">
      <summary className="bg-primary hover:bg-primary-hover font-display flex h-10 cursor-pointer list-none items-center gap-6 rounded-[6px] px-4 text-xl font-bold text-white transition-colors [&::-webkit-details-marker]:hidden">
        {current}
        <ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <ul className="border-border shadow-card absolute top-full left-0 z-20 mt-1.5 w-48 rounded-[8px] border bg-white py-1.5">
        {guideCities.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/cities/${c.slug}`}
              onClick={() => ref.current?.removeAttribute("open")}
              aria-current={c.name === current ? "page" : undefined}
              className="font-display text-ink hover:bg-page hover:text-primary aria-[current=page]:text-primary block px-4 py-1.5 text-lg font-semibold"
            >
              {c.name}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
