"use client";

import Link from "next/link";
import { ArrowRight, CalendarDays, MapPinned, Search, UserRound, UsersRound } from "lucide-react";
import { useMemo, useState } from "react";
import { SmartImage } from "@/components/shared/SmartImage";
import { cn } from "@/lib/utils";
import { citiesImages, regions, type Region, type RidingCity } from "../../cities-index";

/** Search + region filter and the "Our Riding Cities" grid. */
export function CitiesExplorer({ cities }: { cities: RidingCity[] }) {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<Region | "all">("all");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cities.filter(
      (c) => (region === "all" || c.region === region) && (!q || c.name.toLowerCase().includes(q)),
    );
  }, [cities, query, region]);

  return (
    <>
      <div className="flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:gap-6">
        <label className="border-border focus-within:border-secondary flex h-12 items-center gap-3 rounded-[10px] border bg-white px-4 shadow-[0_2px_8px_rgba(17,20,24,0.04)] transition-colors lg:w-[44%] lg:shrink-0">
          <Search className="text-ink size-5 shrink-0" aria-hidden />
          <span className="sr-only">Search a city</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a city (e.g. Bengaluru, Delhi, Pune...)"
            className="text-ink placeholder:text-body w-full bg-transparent text-sm outline-none"
          />
        </label>
        <div
          role="group"
          aria-label="Filter by region"
          className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-1 lg:justify-between lg:px-0"
        >
          {regions.map((r) => {
            const active = r.id === region;
            return (
              <button
                key={r.id}
                type="button"
                aria-pressed={active}
                onClick={() => setRegion(r.id)}
                className={cn(
                  "h-9 shrink-0 rounded-full border px-5 text-sm font-medium transition-colors",
                  active
                    ? "border-primary bg-primary-tint text-primary font-semibold"
                    : "text-ink hover:border-primary hover:text-primary border-transparent bg-[#eef0f3]",
                )}
              >
                {r.label}
              </button>
            );
          })}
        </div>
      </div>

      <section aria-labelledby="riding-cities-title">
        <div className="flex items-center justify-between gap-4">
          <h2 id="riding-cities-title" className="flex items-center gap-3">
            <span className="bg-primary h-1 w-7 rounded-full" aria-hidden />
            <span className="font-display text-ink text-3xl font-bold">Our Riding Cities</span>
          </h2>
          <a
            href="#cities-map"
            className="text-primary hover:text-primary-hover inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4"
          >
            <MapPinned className="size-5" aria-hidden /> View on Map
          </a>
        </div>

        <ul className="mt-5 grid gap-x-3 gap-y-4 sm:grid-cols-2 lg:grid-cols-4" aria-live="polite">
          {visible.map((c) => (
            <CityCard key={c.slug} city={c} />
          ))}
          {visible.length === 0 && (
            <li className="rounded-card border-border col-span-full border bg-white px-6 py-10 text-center text-sm">
              No cities match. Try another name or region, or request your city below.
            </li>
          )}
          <li>
            <Link
              href="/cities#request-city"
              className="group bg-deep relative isolate flex h-full min-h-[170px] flex-col justify-end overflow-hidden rounded-[8px] p-4"
            >
              <SmartImage
                src={citiesImages.moreCities}
                alt=""
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0)_35%,rgba(0,0,0,0.7)_100%)]" />
              <span className="font-display text-2xl leading-tight font-bold text-white">
                More Cities
              </span>
              <span className="text-base text-white">and growing...</span>
              <ArrowBubble className="absolute right-4 bottom-6" />
            </Link>
          </li>
          <li id="cities-map" className="scroll-mt-24 sm:col-span-2">
            <div className="grid h-full items-center gap-4 rounded-[8px] bg-[#f1f3f6] p-3 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <div className="relative aspect-[199/167]">
                <SmartImage
                  src={citiesImages.indiaMap}
                  alt="Map of India with TGB cities pinned"
                  fill
                  sizes="(min-width: 1024px) 20vw, 50vw"
                  className="object-contain mix-blend-multiply"
                />
              </div>
              <div className="pr-3">
                <span className="bg-primary block h-1 w-7 rounded-full" aria-hidden />
                <h3 className="font-display text-ink mt-3 text-2xl leading-tight font-bold">
                  A Growing
                  <br />
                  Nationwide Community
                </h3>
                <p className="text-ink mt-2 text-sm leading-snug">
                  From metros to riding hotspots, TGB is expanding city by city, bringing riders
                  together on and off the road.
                </p>
              </div>
            </div>
          </li>
        </ul>
      </section>
    </>
  );
}

function ArrowBubble({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "text-ink grid size-7 place-items-center rounded-full bg-white transition-transform group-hover:translate-x-0.5",
        className,
      )}
      aria-hidden
    >
      <ArrowRight className="size-4" />
    </span>
  );
}

function CityCard({ city }: { city: RidingCity }) {
  const stats = [
    { icon: UsersRound, value: city.clubs, label: "Clubs" },
    { icon: CalendarDays, value: city.rides, label: "Rides" },
    { icon: UserRound, value: city.riders, label: "Riders" },
  ];
  return (
    <li className="group border-border hover:shadow-card relative overflow-hidden rounded-[8px] border bg-white transition-shadow">
      <div className="bg-deep relative aspect-[232/148] overflow-hidden">
        <SmartImage
          src={city.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.55)_100%)]" />
        <h3 className="font-display absolute bottom-2.5 left-4 text-[30px] leading-none font-bold text-white drop-shadow">
          <Link href={`/cities/${city.slug}`} className="after:absolute after:inset-0">
            {city.name}
          </Link>
        </h3>
        <ArrowBubble className="absolute right-3.5 bottom-3" />
      </div>
      <dl className="grid grid-cols-3 divide-x divide-[#e6e8ec] px-2 py-2.5">
        {stats.map(({ icon: Icon, value, label }) => (
          <div key={label} className="flex items-center justify-center gap-2">
            <Icon className="text-ink size-5 shrink-0" strokeWidth={1.7} aria-hidden />
            <div className="flex flex-col-reverse leading-tight">
              <dt className="text-ink text-[11px]">{label}</dt>
              <dd className="text-ink text-sm font-bold">{value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </li>
  );
}
