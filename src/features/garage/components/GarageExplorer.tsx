"use client";

import Link from "next/link";
import { ArrowRight, MapPin, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { MotorcycleIcon } from "@/components/shared/MotorcycleIcon";
import { SmartImage } from "@/components/shared/SmartImage";
import { AppPromptZone } from "@/features/home/components/AppPrompt";
import { cn } from "@/lib/utils";
import { bikeCategories, type BikeCategory, type GarageBike } from "../garage-page";
import { CategoryIcon } from "./CategoryIcon";

const categoryLabel = Object.fromEntries(bikeCategories.map((c) => [c.id, c.label]));

/** Search + category filter bar and the "Explore Motorcycles" grid. */
export function GarageExplorer({ bikes }: { bikes: GarageBike[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<BikeCategory | "all">("all");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bikes.filter(
      (b) =>
        (category === "all" || b.category === category) &&
        (!q || `${b.name} ${b.brand} ${b.category}`.toLowerCase().includes(q)),
    );
  }, [bikes, query, category]);

  return (
    <>
      {/* Filter bar */}
      <div className="border-border flex flex-col gap-4 border-b py-5 lg:flex-row lg:items-center">
        <label className="border-border focus-within:border-secondary flex h-12 items-center gap-3 rounded-[10px] border bg-white px-4 transition-colors lg:w-[30%] lg:shrink-0">
          <Search className="text-ink size-5 shrink-0" aria-hidden />
          <span className="sr-only">Search bikes</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search bikes by name, brand or category"
            className="text-ink placeholder:text-body w-full bg-transparent text-sm outline-none"
          />
        </label>
        <span className="bg-border hidden h-7 w-px shrink-0 lg:block" aria-hidden />
        <div
          role="group"
          aria-label="Filter by category"
          className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-1 lg:justify-between lg:px-0"
        >
          {bikeCategories.map((c) => {
            const active = c.id === category;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(c.id)}
                className={cn(
                  "flex h-10 shrink-0 items-center gap-2 rounded-[8px] border px-4 text-sm font-semibold transition-colors",
                  active
                    ? "bg-secondary border-secondary text-white"
                    : "border-border text-ink hover:border-primary hover:text-primary bg-white",
                )}
              >
                {c.id !== "all" && <CategoryIcon category={c.id} className="size-5" />}
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      <section aria-labelledby="explore-title" className="pt-6">
        <div className="flex items-center justify-between gap-4">
          <h2 id="explore-title" className="flex items-center gap-4">
            <span className="bg-primary grid h-8 w-11 place-items-center rounded-[8px] text-white">
              <MotorcycleIcon className="size-6" />
            </span>
            <span className="font-display text-ink text-3xl leading-none font-bold uppercase md:text-[34px]">
              Explore Motorcycles
            </span>
          </h2>
          <AppPromptZone className="inline-flex shrink-0">
            <Link
              href="/garage?view=all"
              className="group text-secondary hover:text-primary inline-flex items-center gap-1.5 text-sm font-semibold"
            >
              View all bikes
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </AppPromptZone>
        </div>

        {visible.length > 0 ? (
          <AppPromptZone>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((bike) => (
                <BikeCard key={bike.id} bike={bike} />
              ))}
            </ul>
          </AppPromptZone>
        ) : (
          <p className="rounded-card border-border mt-5 border bg-white px-6 py-12 text-center text-sm">
            No bikes match your search. Try another name, brand or category.
          </p>
        )}
      </section>
    </>
  );
}

function BikeCard({ bike }: { bike: GarageBike }) {
  return (
    <li className="border-border hover:shadow-card-hover group relative flex flex-col overflow-hidden rounded-[10px] border bg-white transition duration-300 hover:-translate-y-0.5">
      <div className="relative aspect-[16/6.2]">
        <SmartImage
          src={bike.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col px-4 pt-3 pb-4">
        <h3 className="font-display text-ink text-[22px] leading-tight font-bold">{bike.name}</h3>
        <p className="text-body mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          <span className="flex items-center gap-1.5">
            <CategoryIcon category={bike.category} className="text-ink size-4" />
            {categoryLabel[bike.category]}
          </span>
          <span className="bg-border h-3.5 w-px" aria-hidden />
          <span className="flex items-center gap-1.5">
            <MapPin className="text-ink size-4" aria-hidden />
            Ideal Use: {bike.idealUse}
          </span>
        </p>
        <Link
          href={`/garage/${bike.id}`}
          className="text-primary mt-3.5 inline-flex items-center gap-1.5 text-sm font-semibold after:absolute after:inset-0"
        >
          View details
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden
          />
          <span className="sr-only">for {bike.name}</span>
        </Link>
      </div>
    </li>
  );
}
